"use client";

import { useState, useRef } from "react";
import { showToast } from "@/lib/toast";
import Link from "next/link";
import ReCAPTCHA from "react-google-recaptcha";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    recaptcha: null,
  });

  const recaptchaRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.recaptcha) {
      showToast(
        "Por favor confirma que no eres un robot.",
        "error",
        "ReCAPTCHA requerido"
      );
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      let data = null;
      try {
        data = await res.json();
      } catch (_) {
        // si no es JSON, lo dejamos null
      }

      if (!res.ok) {
        console.error("Error API /api/contact:", data);
        showToast(
          data?.message || "Hubo un problema al enviar tu mensaje.",
          "error",
          "Error"
        );
        return;
      }

      showToast(
        data?.message ||
          "¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.",
        "success",
        "¡Éxito!"
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        recaptcha: null,
      });

      if (recaptchaRef.current) {
        recaptchaRef.current.reset();
      }
    } catch (error) {
      console.error("Error inesperado en handleSubmit:", error);
      showToast(
        "Hubo un problema al enviar tu mensaje. Inténtalo nuevamente.",
        "error",
        "Error"
      );
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRecaptchaChange = (token) => {
    setFormData((prev) => ({
      ...prev,
      recaptcha: token,
    }));
  };

  return (
    <section id="contacto" className="contact">
      <div className="container">
        <div className="contact-content">
          <div className="contact-info">
            <h2>Contáctanos</h2>
            <p>
              ¿Tienes preguntas? Nuestro equipo está aquí para ayudarte 24/7.
            </p>
            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 8L10.89 13.26C11.54 13.67 12.46 13.67 13.11 13.26L21 8M5 19H19C20.1 19 21 18.1 21 17V7C21 5.9 20.1 5 19 5H5C3.9 5 3 5.9 3 7V17C3 18.1 3.9 19 5 19Z"
                      stroke="#07ff72"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h4>Email</h4>
                  <Link href="mailto:soporte@veltrixfunding.com">
                    <p>soporte@veltrixfunding.com</p>
                  </Link>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 13.1971 3.23374 14.3397 3.65806 15.3845L3.14394 18.5526C3.06278 19.0482 3.45177 19.4372 3.94741 19.3561L7.11549 18.8419C8.16034 19.2663 9.30285 19.5 10.5 19.5"
                      stroke="#07ff72"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <Link href="https://t.me/SoporteVeltrixFunding">
                    <h4>Chat Telegram</h4>
                    <p>Disponible 24/7</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nombre Completo</label>
              <input
                type="text"
                name="name"
                placeholder="Tu nombre"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Si quieres volver a usar teléfono, descomenta esto */}
            {/* <div className="form-group">
              <label>Teléfono</label>
              <input
                type="tel"
                name="phone"
                placeholder="+507 0000-0000"
                value={formData.phone}
                onChange={handleChange}
              />
            </div> */}

            <div className="form-group">
              <label>Mensaje</label>
              <textarea
                name="message"
                rows="4"
                placeholder="Cuéntanos cómo podemos ayudarte..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            {/* reCAPTCHA */}
            <div className="form-group" style={{ marginBottom: "1rem" }}>
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                onChange={handleRecaptchaChange}
                theme="dark"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
