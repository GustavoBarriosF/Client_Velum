import nodemailer from "nodemailer";

export const runtime = "nodejs"; // imprescindible para Nodemailer en app router

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, phone, message, recaptcha } = body || {};

    console.log("BODY EN CONTACT API:", body);

    // 1) Validar datos obligatorios
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({
          ok: false,
          step: "validate-body",
          message: "Faltan datos obligatorios",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // 2) Validar reCAPTCHA de forma suave (no rompemos si hay problema de config)
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    if (!recaptcha) {
      console.warn(
        "No se recibió token de reCAPTCHA, continuo pero lo registro"
      );
      // Si quieres ser estricto, aquí podrías devolver 400.
    } else if (!secretKey) {
      console.warn(
        "FALTA RECAPTCHA_SECRET_KEY en variables de entorno, se omite validación de reCAPTCHA"
      );
    } else {
      try {
        const verifyRes = await fetch(
          "https://www.google.com/recaptcha/api/siteverify",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
              secret: secretKey,
              response: recaptcha,
            }),
          }
        );

        const recaptchaData = await verifyRes.json();
        console.log("RECAPTCHA RESPONSE:", recaptchaData);

        if (!recaptchaData.success) {
          console.error("reCAPTCHA inválido:", recaptchaData);
          return new Response(
            JSON.stringify({
              ok: false,
              step: "recaptcha-invalid",
              message: "Validación de reCAPTCHA fallida",
            }),
            { status: 400, headers: { "Content-Type": "application/json" } }
          );
        }
      } catch (err) {
        console.error("ERROR LLAMANDO A GOOGLE RECAPTCHA:", err);
        // No bloqueamos el envío en este caso, solo registramos
      }
    }

    // 3) Configuración SMTP
    console.log("SMTP_HOST:", process.env.SMTP_HOST);
    console.log("SMTP_PORT:", process.env.SMTP_PORT);
    console.log("SMTP_USER:", process.env.SMTP_USER);
    console.log("SMTP_FROM:", process.env.SMTP_FROM);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST, // mail.veltrixfunding.com
      port: Number(process.env.SMTP_PORT), // 465
      secure: true, // SSL/TLS
      auth: {
        user: process.env.SMTP_USER, // no-reply@veltrixfunding.com
        pass: process.env.SMTP_PASS,
      },
      // Si el certificado del hosting es "raro", descomenta:
      // tls: {
      //   rejectUnauthorized: false,
      // },
    });

    // 4) Enviar correo
    try {
      await transporter.sendMail({
        from: `"Veltrix Funding – Web" <${
          process.env.SMTP_FROM || process.env.SMTP_USER
        }>`,
        to: "soporte@veltrixfunding.com",
        subject: "Nuevo mensaje de contacto - Veltrix Funding",
        replyTo: email,
        text: `
Nombre: ${name}
Email: ${email}
Teléfono: ${phone || "No proporcionado"}

Mensaje:
${message}
        `.trim(),
        html: `
          <h2>Nuevo mensaje desde el formulario de contacto</h2>
          <p><strong>Nombre:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Teléfono:</strong> ${phone || "No proporcionado"}</p>
          <p><strong>Mensaje:</strong></p>
          <p>${message.replace(/\n/g, "<br />")}</p>
          <hr/>
          <p>Este correo fue enviado automáticamente desde la web de Veltrix Funding.</p>
        `,
      });
    } catch (err) {
      console.error("ERROR ENVIANDO SMTP:", err);
      return new Response(
        JSON.stringify({
          ok: false,
          step: "smtp-send",
          message: "Error al enviar el correo por SMTP",
          error: String(err?.message || err),
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // 5) Éxito
    return new Response(
      JSON.stringify({
        ok: true,
        step: "done",
        message: "Correo enviado correctamente",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("ERROR GENERAL EN /api/contact:", error);
    return new Response(
      JSON.stringify({
        ok: false,
        step: "catch-all",
        message: "Error interno al enviar el correo",
        error: String(error?.message || error),
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
