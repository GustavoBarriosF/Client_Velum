// pages/divulgacion-de-riesgos.js
import * as React from "react";
import { Box, Container, Divider, Typography } from "@mui/material";

export default function RiskDisclosurePage() {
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
          {/* Títulos principales */}
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{ fontWeight: 700, color: "#ffffff" }}
          >
            Divulgación de Riesgos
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
              {`La presente Divulgación de Riesgos tiene como propósito informar al Usuario sobre los riesgos inherentes asociados a los servicios ofrecidos por Veltrix Funding. Al registrarse, contratar un Challenge o participar en una cuenta Fondeada, el Usuario reconoce haber leído, entendido y aceptado plenamente los riesgos descritos en este documento.`}
            </Typography>
          </Box>

          {/* 2. Naturaleza del servicio */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#ffffff" }}>
              2. Naturaleza de los Servicios de Veltrix Funding
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mt: 1 }}
            >
              {`Veltrix Funding no presta servicios de inversión, no administra capital de terceros, no ofrece asesoría financiera y no opera como bróker. Los Challenges y las cuentas Fondeadas utilizan entornos de trading simulados. La compensación económica en fase Fondeada se basa exclusivamente en el rendimiento del Usuario dentro de parámetros contractuales de desempeño.`}
            </Typography>
          </Box>

          {/* 3. Riesgos de mercados financieros */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#ffffff" }}>
              3. Riesgos Asociados a los Mercados Financieros
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mt: 1,
                whiteSpace: "pre-line",
              }}
            >
              {`Aunque los Challenges se desarrollan sobre cuentas simuladas, reproducen condiciones similares a mercados financieros reales. El Usuario reconoce que estos mercados pueden presentar:

• Volatilidad extrema que puede generar pérdidas abruptas.
• Riesgos de ejecución (slippage, gaps, latencia, variaciones entre proveedores).
• Fallos técnicos o interrupciones de mercado.
• Eventos inesperados que afectan a la liquidez o disponibilidad de precios.`}
            </Typography>
          </Box>

          {/* 4. Riesgos operativos y de reglas */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#ffffff" }}>
              4. Riesgos por Incumplimiento de Reglas y Gestión Operativa
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mt: 1,
                whiteSpace: "pre-line",
              }}
            >
              {`El Usuario acepta que:

• Cualquier incumplimiento de reglas del Challenge o de la cuenta Fondeada 
  (pérdida diaria, pérdida total, días mínimos, límites operativos) puede resultar 
  en la terminación inmediata de la evaluación.
• Las decisiones de trading son exclusivamente responsabilidad del Usuario.
• Errores operativos (mal uso del apalancamiento, órdenes mal colocadas, 
  sobreexposición) pueden afectar negativamente su desempeño.
• Veltrix Funding no es responsable por pérdidas derivadas de decisiones o 
  conductas operativas del Usuario.`}
            </Typography>
          </Box>

          {/* 5. Riesgos tecnológicos */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#ffffff" }}>
              5. Riesgos Tecnológicos y de Proveedores
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mt: 1,
                whiteSpace: "pre-line",
              }}
            >
              {`Veltrix Funding utiliza infraestructura y servicios proporcionados por terceros como plataformas de trading, proveedores de datos, pasarelas de pago y herramientas de verificación. Por ello:

• Puede haber fallas de conexión, interrupciones, latencia o errores externos.
• Veltrix Funding no controla directamente precios, ejecución ni estabilidad de terceros.
• Diferencias técnicas pueden impactar métricas, resultados o evaluación del Usuario.

El Usuario acepta que la Empresa no será responsable por inconvenientes generados por proveedores externos o factores fuera de su control razonable.`}
            </Typography>
          </Box>

          {/* 6. Riesgo de terminación de acceso */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#ffffff" }}>
              6. Riesgo de Suspensión o Terminación de Acceso
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mt: 1 }}
            >
              {`Veltrix Funding puede suspender o cancelar el acceso del Usuario en caso de detectar actividades fraudulentas, incumplimiento de reglas, uso de señales o servicios automatizados no autorizados, inconsistencias de identidad o riesgos operativos que puedan afectar la integridad del sistema.`}
            </Typography>
          </Box>

          {/* 7. Riesgo regulatorio */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#ffffff" }}>
              7. Riesgo Regulatorio y Jurisdiccional
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mt: 1,
                whiteSpace: "pre-line",
              }}
            >
              {`El Usuario reconoce que:

• Veltrix Funding no proporciona productos financieros regulados.
• Los servicios pueden no estar permitidos en ciertas jurisdicciones.
• Es responsabilidad del Usuario verificar la legalidad del uso del servicio según las 
  leyes de su país de residencia.
• Las obligaciones fiscales derivadas de pagos obtenidos son responsabilidad exclusiva 
  del Usuario.`}
            </Typography>
          </Box>

          {/* 8. Riesgo financiero y limitación de responsabilidad */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#ffffff" }}>
              8. Riesgo Financiero y Limitación de Responsabilidad
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mt: 1,
                whiteSpace: "pre-line",
              }}
            >
              {`Veltrix Funding no garantiza:

• Beneficios económicos.
• Resultados operativos continuos.
• Ganancias en fase Fondeada.
• Rendimientos futuros.

La participación del Usuario es completamente voluntaria y bajo su responsabilidad. 
Veltrix Funding no será responsable por pérdidas operativas, daños indirectos, pérdida de 
oportunidades ni resultados derivados de sus decisiones de trading.`}
            </Typography>
          </Box>

          {/* 9. Aceptación expresa */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#ffffff" }}>
              9. Aceptación Expresa de Riesgos
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mt: 1 }}
            >
              {`Al utilizar la plataforma, el Usuario declara haber leído y comprendido íntegramente esta Divulgación de Riesgos y acepta, de manera informada, libre y voluntaria, todas las condiciones y riesgos asociados a su participación en Veltrix Funding.`}
            </Typography>
          </Box>

          {/* 10. Contacto */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#ffffff" }}>
              10. Contacto
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mt: 1 }}
            >
              {`Para consultas relacionadas con esta Divulgación de Riesgos, el Usuario puede comunicarse con Veltrix Funding a través del siguiente correo electrónico:`}
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#07ff72", fontWeight: 600, mt: 1 }}
            >
              soporte@veltrixfunding.com
            </Typography>
          </Box>

          {/* Footer nota */}
          <Divider
            sx={{ mt: 4, mb: 2, borderColor: "rgba(255,255,255,0.12)" }}
          />
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.6)" }}>
            El acceso y uso de los servicios de Veltrix Funding constituyen
            aceptación expresa de esta Divulgación de Riesgos.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
