// pages/politica-de-cookies.js
import * as React from "react";
import { Box, Container, Divider, Typography } from "@mui/material";

export default function CookiesPolicyPage() {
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
            Política de Cookies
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
              {`La presente Política de Cookies tiene como finalidad informar, de manera clara y 
transparente, sobre el uso de cookies y tecnologías similares en los sitios web, 
aplicaciones y demás plataformas digitales gestionadas por Veltrix Funding (en adelante, 
“Veltrix Funding”, la “Empresa” o “nosotros”).

Al acceder o utilizar nuestras plataformas, el usuario (en adelante, el “Usuario” o los 
“Usuarios”) acepta el uso de cookies en los términos descritos en esta Política, sin 
perjuicio de las opciones de configuración que pueda adoptar conforme a lo indicado 
a continuación y a la normativa aplicable.`}
            </Typography>
          </Box>

          {/* 2. ¿Qué son las cookies? */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              2. ¿Qué son las cookies?
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              {`Las cookies son pequeños archivos de datos que se descargan y almacenan en el 
dispositivo del Usuario (ordenador, smartphone, tablet u otro) cuando visita un sitio web 
o utiliza una aplicación. Estos archivos permiten, entre otras cosas, recordar cierta 
información sobre la navegación, reconocer al Usuario en visitas posteriores y mejorar 
la experiencia y funcionalidad del servicio.`}
            </Typography>
          </Box>

          {/* 3. Tipos de cookies que utilizamos */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              3. Tipos de cookies utilizadas en la plataforma
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`En la plataforma de Veltrix Funding pueden utilizarse las siguientes categorías de 
cookies:

3.1 Cookies técnicas o estrictamente necesarias
Son aquellas cookies imprescindibles para el funcionamiento básico de la plataforma y 
para permitir la navegación y el uso de sus funcionalidades esenciales (por ejemplo, el 
inicio de sesión, la gestión de sesiones de usuario, la seguridad de las transacciones y la 
accesibilidad). Estas cookies no requieren el consentimiento del Usuario, dado que su 
uso se basa en el interés legítimo de la Empresa en prestar un servicio seguro y operativo.

3.2 Cookies de preferencias o personalización
Permiten recordar información para que el Usuario acceda al servicio con ciertas 
características predefinidas, como el idioma, la zona horaria, el tipo de navegador o la 
configuración visual de la plataforma. La desactivación de estas cookies puede afectar 
a la comodidad de uso, pero no impide el acceso al servicio.

3.3 Cookies de análisis o medición
Son cookies que permiten cuantificar el número de usuarios y llevar a cabo la medición 
y análisis estadístico de la utilización que los Usuarios hacen de la plataforma, con el 
fin de incorporar mejoras en la oferta de productos y servicios. Estas cookies pueden 
ser propias o de terceros y, en algunos casos, requerirán el consentimiento del Usuario 
según la normativa aplicable.

3.4 Cookies de marketing o publicidad comportamental
Permiten la gestión de espacios publicitarios, así como la creación de perfiles de 
navegación del Usuario para mostrar publicidad relevante y ajustada a sus intereses. 
Veltrix Funding, por política interna de prudencia, limitará el uso de este tipo de cookies 
a los casos estrictamente necesarios y de conformidad con la legislación vigente. En 
todo caso, su utilización requerirá el consentimiento previo del Usuario, cuando sea 
exigible legalmente.`}
            </Typography>
          </Box>

          {/* 4. Cookies propias y de terceros */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              4. Cookies propias y cookies de terceros
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`Según la entidad que gestione las cookies, estas pueden ser:

• Cookies propias:
  Son aquellas que se envían al dispositivo del Usuario desde dominios gestionados 
  directamente por Veltrix Funding, o que prestan servicios solicitados por el propio 
  Usuario.

• Cookies de terceros:
  Son aquellas que se envían al dispositivo del Usuario desde un dominio o equipo 
  no gestionado por Veltrix Funding, sino por otra entidad que trata los datos 
  obtenidos a través de las cookies. Por ejemplo, proveedores de analítica web, 
  pasarelas de pago, servicios de seguridad, herramientas de marketing o redes 
  sociales.

El uso de cookies de terceros está sujeto, además, a las políticas de privacidad y cookies 
de dichos proveedores, que recomendamos revisar detenidamente.`}
            </Typography>
          </Box>

          {/* 5. Finalidad detallada de las cookies */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              5. Finalidades del uso de cookies en Veltrix Funding
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`Las cookies utilizadas en nuestra plataforma persiguen, principalmente, las 
siguientes finalidades:

• Garantizar el funcionamiento seguro y eficaz del sistema de registro y acceso a la 
  cuenta del Usuario.
• Mantener la sesión iniciada y facilitar la navegación entre distintas secciones de la 
  plataforma sin necesidad de autenticaciones constantes.
• Recordar ciertas preferencias de configuración del Usuario (idioma, formato horario, 
  interfaz, etc.).
• Obtener información estadística sobre el uso de la plataforma (páginas más 
  visitadas, tiempo de permanencia, flujos de navegación) para mejorar el servicio.
• Detectar posibles anomalías de seguridad, intentos de acceso irregular o actividad 
  potencialmente fraudulenta.
• En su caso, mostrar información o comunicaciones adaptadas al perfil de uso, 
  siempre en cumplimiento de la normativa aplicable y, cuando proceda, previa 
  obtención del consentimiento del Usuario.`}
            </Typography>
          </Box>

          {/* 6. Base jurídica para el uso de cookies */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              6. Base jurídica para el uso de cookies
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`La instalación y uso de cookies técnicas o estrictamente necesarias se basa en el 
interés legítimo de Veltrix Funding en garantizar el correcto funcionamiento de la 
plataforma y prestar los servicios solicitados por el Usuario.

En cambio, la utilización de cookies de análisis, preferencia o marketing, cuando estas 
no sean imprescindibles para la prestación del servicio, podrá requerir el consentimiento 
previo del Usuario, el cual se recabará mediante los mecanismos habilitados a tal efecto 
(banners de cookies, configuradores de preferencias, etc.), en la medida en que lo 
exija la normativa de protección de datos y privacidad electrónica aplicable en la 
jurisdicción correspondiente.`}
            </Typography>
          </Box>

          {/* 7. Gestión y desactivación de cookies por parte del usuario */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              7. Gestión, configuración y desactivación de cookies
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`El Usuario puede gestionar, en cualquier momento, sus preferencias de cookies a 
través de:

• Las configuraciones específicas habilitadas en la propia plataforma de Veltrix 
  Funding (si existe panel de preferencias de cookies).
• Las opciones de configuración del navegador que utilice, donde podrá aceptar, 
  bloquear o eliminar cookies, así como definir reglas para determinados sitios.

A título informativo, a continuación se indican enlaces a las páginas de ayuda de los 
navegadores más comunes (la disponibilidad y el contenido de estos enlaces dependen 
de los propios proveedores de navegador):

• Google Chrome
• Mozilla Firefox
• Microsoft Edge
• Safari (Apple)
• Opera

La desactivación o eliminación de determinadas cookies puede afectar al correcto 
funcionamiento de partes de la plataforma, así como limitar ciertas funcionalidades o 
características disponibles para el Usuario.`}
            </Typography>
          </Box>

          {/* 8. Cookies y datos personales */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              8. Relación entre cookies y datos personales
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              {`Algunas cookies pueden implicar el tratamiento de datos personales (por ejemplo, 
direcciones IP, identificadores en línea, identificadores de sesión o información de 
comportamiento de navegación). En aquellos casos en que la información obtenida 
mediante cookies pueda calificarse como dato personal, su tratamiento se regirá por la 
Política de Privacidad de Veltrix Funding, además de por la presente Política de Cookies.`}
            </Typography>
          </Box>

          {/* 9. Cookies de terceros y transferencias internacionales */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              9. Cookies de terceros y posibles transferencias internacionales
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}
            >
              {`El uso de cookies de terceros (por ejemplo, servicios de analítica, seguridad, 
pagos o marketing) puede conllevar que determinados datos sean tratados fuera del 
país de residencia del Usuario o de la ubicación de los servidores principales de 
Veltrix Funding.

En tales supuestos, Veltrix Funding procurará que dichos terceros ofrezcan garantías 
adecuadas de protección de datos, tales como:

• La adhesión a marcos internacionales de privacidad, cuando resulten aplicables.
• La suscripción de cláusulas contractuales tipo u otros instrumentos reconocidos por 
  la normativa internacional en materia de protección de datos.
• La implementación de medidas técnicas y organizativas complementarias para 
  proteger la información.

No obstante, se recomienda al Usuario revisar también las políticas de cookies y 
privacidad de dichos terceros para conocer en detalle cómo gestionan la información 
obtenida a través de sus cookies.`}
            </Typography>
          </Box>

          {/* 10. Actualización de la política de cookies */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              10. Actualización de la presente Política de Cookies
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              {`Veltrix Funding podrá modificar o actualizar la presente Política de Cookies en 
cualquier momento, cuando resulte necesario para adaptarla a cambios tecnológicos, 
operativos, normativos o a nuevas funcionalidades ofrecidas en la plataforma. La versión 
vigente será siempre la que se encuentre publicada en nuestros sitios oficiales.

Se recomienda al Usuario revisar periódicamente esta Política de Cookies para estar 
informado sobre cómo y para qué se utilizan las cookies mientras navega o utiliza 
nuestros servicios.`}
            </Typography>
          </Box>

          {/* 11. Contacto */}
          <Box sx={{ mb: 2 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              11. Contacto
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              {`Si el Usuario tiene dudas, comentarios o solicitudes relacionadas con esta Política 
de Cookies o con el uso de tecnologías de seguimiento en la plataforma de Veltrix 
Funding, podrá contactar con nosotros a través del siguiente correo electrónico:`}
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
            La continuación en el uso de la plataforma de Veltrix Funding tras
            la visualización del aviso de cookies implica el conocimiento y
            aceptación de la presente Política de Cookies, sin perjuicio de las
            opciones de configuración que el Usuario pueda adoptar.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
