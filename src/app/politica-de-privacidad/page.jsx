// pages/politica-de-privacidad.js
import * as React from "react";
import { Box, Container, Divider, Typography } from "@mui/material";

export default function PrivacyPolicyPage() {
  return (
    <Box sx={{ bgcolor: "#0b0f19", minHeight: "100vh", py: 6 }}>
      <Container maxWidth="md">
        <Box
          sx={{
            bgcolor: "#111827",
            borderRadius: 3,
            px: { xs: 3, md: 6 },
            py: { xs: 4, md: 6 },
            boxShadow: 3,
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{ fontWeight: 700, color: "#ffffff" }}
          >
            Política de Privacidad
          </Typography>

          <Typography
            variant="h5"
            component="h2"
            gutterBottom
            sx={{ fontWeight: 600, color: "#07ff72", mb: 4 }}
          >
            Veltrix Funding
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "rgba(255,255,255,0.7)", mb: 4 }}
          >
            Última actualización: {new Date().getFullYear()}
          </Typography>

          <Divider sx={{ mb: 4, borderColor: "rgba(255,255,255,0.12)" }} />

          {/* 1. Introducción */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              1. Introducción
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              {`La presente Política de Privacidad tiene por objeto informar a los usuarios 
(en adelante, el “Usuario” o los “Usuarios”) sobre la forma en que Veltrix Funding 
(en adelante, “Veltrix Funding”, la “Empresa” o “nosotros”) recopila, utiliza, 
almacena, comparte y protege los datos personales que se generan como consecuencia 
del acceso y uso de nuestra plataforma, sitios web, aplicaciones y servicios 
relacionados con los programas de evaluación de trading (“Challenges”) y cuentas 
Fondeadas.

Al registrarse, acceder o utilizar nuestros servicios, el Usuario declara haber leído 
y comprendido esta Política de Privacidad y consiente el tratamiento de sus datos 
personales conforme a los términos aquí establecidos, sin perjuicio de los derechos 
que le correspondan según la normativa aplicable en materia de protección de datos.`}
            </Typography>
          </Box>

          {/* 2. Responsable del tratamiento */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              2. Responsable del tratamiento de los datos
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`El responsable de la recopilación y tratamiento de los datos personales es:

Veltrix Funding
Correo de contacto: soporte@veltrixfunding.com

Para cualquier consulta relacionada con la presente Política de Privacidad o el ejercicio 
de sus derechos, el Usuario podrá comunicarse a través del correo indicado.`}
            </Typography>
          </Box>

          {/* 3. Datos personales que recopilamos */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              3. Datos personales que recopilamos
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`Veltrix Funding podrá recopilar y tratar diferentes categorías de datos personales, 
entre ellas:

3.1 Datos de identificación y contacto
• Nombre y apellidos
• País de residencia
• Documento de identidad o pasaporte (cuando se requiera para procesos KYC)
• Fecha de nacimiento
• Dirección de correo electrónico
• Teléfono de contacto, cuando sea proporcionado

3.2 Datos de la cuenta y uso de la plataforma
• Nombre de usuario, credenciales de acceso (en formato cifrado)
• Historial de Challenges contratados y cuentas Fondeadas
• Resultados de evaluación, métricas de riesgo y desempeño de trading
• Registros de actividad (fechas de acceso, cambios de configuración, etc.)

3.3 Datos financieros y de pago
• Información parcial de medios de pago (procesada principalmente a través de 
  proveedores de pago externos)
• Información sobre retiros, wallet o cuenta de destino, montos y fechas de pago

3.4 Datos técnicos y de navegación
• Dirección IP de conexión
• Tipo de dispositivo y navegador
• Sistema operativo
• Zona horaria e idioma
• Cookies y tecnologías similares (ver sección correspondiente)

3.5 Datos de verificación e identificación (KYC / AML)
• Copias de documentos oficiales de identidad
• Pruebas de domicilio (facturas de servicios, extractos u otros documentos similares)
• Otra información que pueda ser requerida por normativa de prevención de lavado de 
  activos o por políticas de cumplimiento internas.`}
            </Typography>
          </Box>

          {/* 4. Finalidades del tratamiento */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              4. Finalidades del tratamiento de los datos
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`Veltrix Funding utilizará los datos personales del Usuario para las siguientes 
finalidades principales:

4.1 Prestación del servicio
• Gestionar el registro del Usuario y la creación de su cuenta.
• Permitir la contratación y administración de Challenges y cuentas Fondeadas.
• Registrar y evaluar la actividad de trading del Usuario.
• Procesar pagos, reembolsos y retiros, cuando corresponda.

4.2 Cumplimiento de obligaciones legales
• Verificar la identidad del Usuario en cumplimiento de normativas KYC/AML.
• Atender requerimientos de autoridades competentes, cuando exista obligación legal.
• Prevenir el fraude, el uso indebido de la plataforma y actividades ilícitas.

4.3 Seguridad y mejora del servicio
• Monitorizar el uso de la plataforma para garantizar su integridad y seguridad.
• Analizar métricas de rendimiento, comportamiento de los usuarios y fallos técnicos.
• Mejorar la experiencia de usuario, funcionalidades y calidad del servicio.

4.4 Comunicaciones
• Enviar notificaciones relacionadas con el servicio (confirmaciones, alertas de riesgo, 
  cambios en Términos y Condiciones o en esta Política de Privacidad).
• Remitir comunicaciones informativas o comerciales relacionadas con productos y 
  servicios de Veltrix Funding, siempre que el Usuario no se haya opuesto a ello.`}
            </Typography>
          </Box>

          {/* 5. Base jurídica / legitimación */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              5. Legitimación para el tratamiento de los datos
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`El tratamiento de los datos personales del Usuario por parte de Veltrix Funding se 
sustenta en las siguientes bases jurídicas, según el caso:

• Ejecución de un contrato:
  Cuando el tratamiento sea necesario para la prestación de los servicios de la 
  plataforma, la contratación de Challenges, la gestión de cuentas Fondeadas y la 
  atención de solicitudes del Usuario.

• Cumplimiento de obligaciones legales:
  En particular, aquellas derivadas de normativas en materia de prevención de 
  lavado de activos, financiación del terrorismo, fraude u otras obligaciones 
  regulatorias aplicables.

• Interés legítimo:
  Para la mejora de la plataforma, la seguridad de los sistemas, la prevención de 
  abusos o usos ilícitos, y la gestión adecuada de riesgos operativos y reputacionales.

• Consentimiento:
  Para el envío de comunicaciones comerciales o el uso de ciertas cookies no 
  estrictamente necesarias, cuando así lo requiera la normativa y siempre que el 
  Usuario otorgue su consentimiento de forma libre, específica, informada e inequívoca.`}
            </Typography>
          </Box>

          {/* 6. Conservación de los datos */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              6. Plazo de conservación de los datos
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              {`Veltrix Funding conservará los datos personales del Usuario durante el tiempo 
estrictamente necesario para cumplir con las finalidades para las que fueron 
recabados y, posteriormente, durante los plazos de prescripción legales que resulten 
aplicables. Una vez cumplidos dichos plazos, los datos serán suprimidos, anonimizados 
o bloqueados de forma segura, salvo que sea necesario mantenerlos por una obligación 
legal adicional.`}
            </Typography>
          </Box>

          {/* 7. Cesión de datos y terceros receptores */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              7. Comunicación de datos a terceros
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`Veltrix Funding podrá compartir determinados datos personales con terceros, 
siempre de forma limitada, necesaria y bajo garantías adecuadas de confidencialidad:

7.1 Proveedores de servicios
Podremos recurrir a terceros proveedores que actúen como encargados del tratamiento 
para prestar servicios tales como:
• Procesamiento de pagos y pasarelas de cobro.
• Servicios de verificación de identidad y KYC/AML.
• Servicios de hosting, infraestructura, comunicaciones, analítica y soporte técnico.
Estos proveedores tratarán los datos únicamente siguiendo instrucciones de Veltrix 
Funding y no podrán utilizarlos para fines propios.

7.2 Obligaciones legales y autoridades
Podremos divulgar datos personales cuando sea requerido por autoridades 
administrativas, regulatorias o judiciales competentes, siempre que exista una base legal 
válida o una orden vinculante que así lo disponga.

7.3 Transferencias internacionales
En caso de que los datos deban ser transferidos a países que no cuenten con un nivel de 
protección equiparable, Veltrix Funding adoptará las medidas técnicas, contractuales y 
organizativas necesarias para garantizar un nivel adecuado de protección, conforme a la 
normativa aplicable.`}
            </Typography>
          </Box>

          {/* 8. Seguridad de la información */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              8. Seguridad de la información
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              {`Veltrix Funding implementa medidas técnicas y organizativas razonables para 
proteger los datos personales del Usuario frente a accesos no autorizados, pérdida, 
alteración, divulgación o destrucción indebida. No obstante, el Usuario reconoce que 
ningún sistema es completamente seguro y que pueden existir riesgos inherentes al uso 
de sistemas de comunicación electrónicos y plataformas en línea.`}
            </Typography>
          </Box>

          {/* 9. Cookies y tecnologías similares */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              9. Cookies y tecnologías similares
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`Nuestra plataforma puede utilizar cookies y tecnologías similares para:

• Permitir el funcionamiento básico del sitio (cookies técnicas).
• Recordar las preferencias del Usuario (idioma, zona horaria, etc.).
• Analizar el tráfico, uso de la plataforma y rendimiento del sistema.
• Mejorar la experiencia de navegación y, en su caso, mostrar contenido relevante.

En aquellos casos en que la normativa lo exija, se solicitará al Usuario su 
consentimiento previo para la instalación de determinadas cookies no esenciales. El 
Usuario podrá configurar su navegador para rechazar o eliminar cookies, si bien ello 
podría afectar al correcto funcionamiento de algunas funcionalidades del servicio.`}
            </Typography>
          </Box>

          {/* 10. Derechos de los usuarios */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              10. Derechos de los Usuarios en materia de protección de datos
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`De acuerdo con la normativa aplicable, el Usuario podrá ejercer, entre otros, los 
siguientes derechos respecto de sus datos personales:

• Derecho de acceso:
  Obtener confirmación acerca de si Veltrix Funding está tratando o no datos 
  personales que le conciernen y, en su caso, acceder a dichos datos.

• Derecho de rectificación:
  Solicitar la corrección de datos inexactos o incompletos.

• Derecho de supresión:
  Pedir la eliminación de sus datos cuando, entre otros motivos, los datos ya no 
  sean necesarios para las finalidades para las que fueron recogidos, sin perjuicio 
  de las obligaciones legales de conservación.

• Derecho de oposición:
  Oponerse, en determinadas circunstancias, al tratamiento de sus datos personales, 
  especialmente en relación con el envío de comunicaciones comerciales.

• Derecho de limitación del tratamiento:
  Solicitar que el tratamiento de sus datos quede limitado cuando concurran ciertas 
  condiciones (impugnación de exactitud, tratamiento ilícito, etc.).

• Derecho a la portabilidad:
  Recibir sus datos personales en un formato estructurado, de uso común y lectura 
  mecánica, y transmitirlos a otro responsable, cuando sea técnicamente posible.

Para ejercer cualquiera de estos derechos, el Usuario podrá dirigirse a 
soporte@veltrixfunding.com, indicando claramente su identidad, el derecho que desea 
ejercer y los detalles necesarios para tramitar su solicitud. Veltrix Funding podrá 
requerir información adicional para verificar la identidad del solicitante.`}
            </Typography>
          </Box>

          {/* 11. Menores de edad */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              11. Tratamiento de datos de menores de edad
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              {`Los servicios de Veltrix Funding están dirigidos exclusivamente a personas mayores 
de 18 años. No recabamos de forma intencionada datos de menores de edad. Si, 
contraviniendo esta Política, un menor proporcionara sus datos, procederemos a su 
eliminación tan pronto como tengamos conocimiento de ello.`}
            </Typography>
          </Box>

          {/* 12. Cambios en la política */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              12. Modificaciones de la presente Política de Privacidad
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              {`Veltrix Funding podrá actualizar o modificar esta Política de Privacidad en cualquier 
momento, para adaptarla a cambios legislativos, criterios regulatorios o mejoras en la 
prestación del servicio. La versión vigente será siempre la que se encuentre publicada en 
la plataforma. El uso continuado de nuestros servicios tras la publicación de una nueva 
versión implicará la aceptación de dichos cambios.`}
            </Typography>
          </Box>

          {/* 13. Contacto */}
          <Box sx={{ mb: 2 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              13. Contacto y consultas sobre privacidad
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              {`Si el Usuario tiene dudas, comentarios o solicitudes relacionadas con esta Política 
de Privacidad o con el tratamiento de sus datos personales, podrá contactar con 
Veltrix Funding a través del siguiente correo electrónico:`}
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#07ff72", fontWeight: 600, mt: 1 }}
            >
              soporte@veltrixfunding.com
            </Typography>
          </Box>

          <Divider
            sx={{ mt: 4, mb: 2, borderColor: "rgba(255,255,255,0.12)" }}
          />

          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.6)" }}>
            El uso de la plataforma de Veltrix Funding implica el conocimiento y
            aceptación de la presente Política de Privacidad. Se recomienda al
            Usuario revisarla periódicamente para estar informado sobre posibles
            actualizaciones.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
