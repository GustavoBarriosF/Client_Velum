// pages/terminos-y-condiciones.js
import * as React from "react";
import { Box, Container, Divider, Typography } from "@mui/material";

export default function TermsAndConditionsPage() {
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
            TÉRMINOS Y CONDICIONES GENERALES
          </Typography>

          <Typography
            variant="h5"
            component="h2"
            gutterBottom
            sx={{ fontWeight: 600, color: "#07ff72", mb: 4 }}
          >
            VELTRIX FUNDING
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "rgba(255,255,255,0.7)", mb: 1 }}
          >
            <strong>Última actualización:</strong> 24 de Mayo 2026
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "rgba(255,255,255,0.7)", mb: 1 }}
          >
            <strong>Vigencia:</strong> A partir de su publicación
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "rgba(255,255,255,0.7)", mb: 4 }}
          >
            <strong>Versión:</strong> 6.1
          </Typography>

          <Divider sx={{ mb: 4, borderColor: "rgba(255,255,255,0.12)" }} />

          {/* 1. Aceptación y Consentimiento */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 1 }}
            >
              1. ACEPTACIÓN Y CONSENTIMIENTO
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              El acceso, registro y participación en cualquier programa de
              evaluación (&quot;Challenge&quot;) ofrecido por Veltrix Funding
              constituye aceptación expresa, integral e irrevocable de estos
              Términos y Condiciones.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              La ejecución de cualquier operación comercial o permanencia activa
              en la plataforma constituye evidencia de aceptación vinculante. Si
              el Usuario no acepta estos términos, debe abstenerse de utilizar
              los servicios.
            </Typography>
          </Box>

          {/* 2. Definiciones */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              2. DEFINICIONES
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>La Empresa:</strong> Veltrix Funding, proveedor de
              servicios de evaluación de trading.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>Usuario/Participante/Trader:</strong> Persona natural
              mayor de edad que participa en los Challenges.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>Challenge/Desafío:</strong> Programa estructurado de
              evaluación operativa en tres modalidades: (1) Una Fase, (2) Dos
              Fases, o (3) Fondeo Directo.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>Fase de Evaluación:</strong> Período donde el Usuario debe
              cumplir objetivos específicos antes de acceder a Cuenta Fondeada.
              No aplica en Fondeo Directo.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>Fase Fondeada/Cuenta Fondeada:</strong> Etapa posterior a
              superar evaluaciones donde el Usuario opera bajo condiciones
              establecidas para generar retiros.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>Fondeo Directo:</strong> Modalidad sin fases de evaluación
              con acceso inmediato a Cuenta Fondeada tras pago completo, sujeto
              a reglas más restrictivas.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>Mercados:</strong> Categorías operativas disponibles:
              Sintéticos, Forex y Full Símbolos.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>Día de Operativa:</strong> Día calendario con al menos una
              operación completa (apertura y cierre) que cumple todas las reglas
              operativas.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>Operación Válida:</strong> Operación que cumple todos los
              requisitos de duración mínima, límites de órdenes y restricciones
              aplicables.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              <strong>Período de Retiro:</strong> Intervalo entre último retiro
              procesado (o inicio de Fase Fondeada) y solicitud de nuevo retiro.
            </Typography>
          </Box>

          {/* 3. Elegibilidad y Registro */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              3. ELEGIBILIDAD Y REGISTRO
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              3.1 Requisitos de Participación
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Podrán participar únicamente:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Personas naturales mayores de 18 años.
• Personas no ciudadanas ni residentes de Estados Unidos de América.
• Individuos que proporcionen información veraz, completa y verificable.
• Usuarios que completen satisfactoriamente procesos KYC y AML.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              3.2 Verificación de Identidad
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              La Empresa se reserva el derecho de:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Solicitar documentación adicional en cualquier momento.
• Suspender o cancelar cuentas por falsedad, suplantación o inconsistencias.
• Rechazar o terminar participación sin justificación previa.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 2 }}
            >
              3.3 Límites de Cuentas y Prohibiciones
            </Typography>

            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              3.3.1 Límite de Capital Activo
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Cada Usuario podrá mantener máximo USD $200,000 combinados en
              cuentas activas, independiente de tipo de Challenge o fase.
            </Typography>

            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              3.3.2 Prohibición Absoluta de Operar Cuentas de Terceros
            </Typography>
            <Box
              sx={{
                bgcolor: "rgba(255, 87, 87, 0.05)",
                border: "1px solid rgba(255, 87, 87, 0.2)",
                borderRadius: 2,
                p: 2,
                mb: 2,
              }}
            >
              <Typography
                variant="body1"
                sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
              >
                Queda ESTRICTAMENTE PROHIBIDO:
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  whiteSpace: "pre-line",
                }}
              >
                {`• Abrir, activar u operar cuentas a nombre de terceros.
• Permitir que terceros operen cuentas a su nombre.
• Compartir, ceder o transferir credenciales de acceso.
• Utilizar información de identidad de terceros.
• Operar simultáneamente cuentas propias y de terceros desde mismo dispositivo o ubicación.`}
              </Typography>
            </Box>

            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              3.3.3 Sistema de Monitoreo Automatizado
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              La Empresa utiliza tecnología avanzada que registra
              automáticamente:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 1,
                whiteSpace: "pre-line",
              }}
            >
              {`• Identificador Único de Dispositivo (Device ID)
• Dirección IP de acceso
• Georreferenciación (coordenadas GPS)
• Patrones de uso y comportamiento`}
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              El sistema detecta automáticamente cuando múltiples cuentas son
              operadas desde mismo dispositivo, IP o ubicación.
            </Typography>

            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              3.3.4 Consecuencias de Violación
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              La violación resultará INMEDIATAMENTE en:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Reprobación instantánea de TODOS los Challenges del Usuario.
• Cancelación definitiva de todas las cuentas vinculadas.
• Pérdida total de progreso, ganancias y retiros pendientes.
• Inhabilitación permanente para futuros Challenges.
• Retención definitiva de todos los pagos, sin reembolso.
• Posibles acciones legales.`}
            </Typography>

            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              3.3.5 Situaciones Permitidas
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Dispositivos compartidos en mismo hogar requieren:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Contacto previo con Departamento de Cumplimiento.
• Documentación que acredite relación familiar o convivencia.
• Autorización escrita expresa.
• Cada persona opera exclusivamente su propia cuenta.

Cambio de dispositivo personal requiere notificación a Soporte Técnico.`}
            </Typography>

            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              3.3.6 Responsabilidad del Usuario
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              El Usuario es responsable de:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre-line",
              }}
            >
              {`• Mantener confidencialidad de credenciales.
• Todas las actividades bajo su cuenta.
• Cooperar con investigaciones (plazo máximo 48 horas).

Desconocimiento de restricciones no exime de consecuencias.`}
            </Typography>
          </Box>

          {/* 4. Estructura de Pagos */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              4. ESTRUCTURA DE PAGOS Y TARIFAS
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              4.1 Challenges de Una (1) Fase
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Pago Inicial (30%): Para activar Fase de Evaluación. No reembolsable.
• Pago Complementario (70%): Al cumplir objetivos de evaluación, dentro de 5 días hábiles posteriores a notificación. Obligatorio para acceder a Cuenta Fondeada.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              4.2 Challenges de Dos (2) Fases
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Pago único del 100% al momento de contratación.
• Otorga acceso completo a ambas fases y Cuenta Fondeada.
• No reembolsable.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              4.3 Challenges de Fondeo Directo
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Pago único del 100% al momento de contratación.
• Otorga acceso inmediato a Cuenta Fondeada sin fases de evaluación.
• Usuario puede operar inmediatamente tras completar KYC/AML.
• No reembolsable.
• No existen Reglas de Consistencia. Las Reglas Operativas Generales (Sección 8.1) aplican desde el primer día.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              4.4 Definitivo y No Reembolsable
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              Todos los pagos son definitivos y no reembolsables, excepto casos
              específicos en Garantía Veltrix Funding (Sección 5) o donde
              legislación aplicable lo requiera.
            </Typography>
          </Box>

          {/* 5. Garantía Veltrix Funding */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              5. GARANTÍA VELTRIX FUNDING
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              5.1 Alcance
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Si Usuario con rentabilidad consistente debe ser terminado por
              políticas internas de riesgo y tiene retiro pendiente, Veltrix
              Funding otorgará:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Reembolso 100% del valor pagado inicialmente.
• Bonificación adicional equivalente a 100% del valor pagado.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              5.2 Condiciones
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Aplica únicamente:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre-line",
              }}
            >
              {`• A criterio exclusivo del Departamento de Riesgos y Cumplimiento.
• Con evidencia documentada de rentabilidad sostenida.
• Cuando terminación sea atribuible a políticas internas.

Las decisiones son finales e inapelables.`}
            </Typography>
          </Box>

          {/* 6. Políticas de Retiro */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              6. POLÍTICAS DE RETIRO EN FASE FONDEADA
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              6.1 Solicitud de Retiros
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Los Usuarios pueden solicitar retiros en cualquier momento. La
              Empresa procesará retiros aprobados dentro de 5 días hábiles,
              sujeto a cumplimiento de requisitos.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              6.2 Requisitos para Solicitar Retiros
            </Typography>
            <Box
              sx={{
                bgcolor: "rgba(7, 255, 114, 0.05)",
                border: "1px solid rgba(7, 255, 114, 0.2)",
                borderRadius: 2,
                p: 2,
                mb: 3,
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 1,
                }}
              >
                a) Días mínimos de trading activo:
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`   • Challenges con Fase de Evaluación (1 o 2 Fases): Mínimo 30 días de operaciones activas.
   • Challenges de Fondeo Directo: Mínimo 30 días de operaciones activas.`}
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
              >
                b) Profit mínimo generado:
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`   • Profit mínimo del 1% del balance inicial de la cuenta.
   • Aplica para TODOS los tipos de Challenge.`}
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
              >
                c) Otros requisitos:
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`   • Solicitud con 24 horas de anticipación.
   • Cumplimiento de reglas operativas y de gestión de riesgo.
   • Verificación KYC/AML completa.
   • Cumplimiento de todas las Reglas Operativas Generales (Sección 8.1).`}
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "rgba(255,255,255,0.85)", fontWeight: 600 }}
              >
                Nota Aclaratoria: Los 30 días mínimos para solicitar retiro son
                INDEPENDIENTES de los días mínimos de la Fase de Evaluación
                (Sección 8.1.1). En Fase Fondeada, cada período de retiro
                requiere sus propios 30 días de operativa activa.
              </Typography>
            </Box>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              6.3 Límites de Retiro
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>6.3.1 Monto Mínimo:</strong> 1% del balance inicial de la
              cuenta.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>6.3.2 Límite Máximo Mensual:</strong>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Challenges con Fase de Evaluación: 10% del valor nominal del Challenge.
• Challenges de Fondeo Directo: 8% del valor nominal del Challenge.`}
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>6.3.3 Acumulación Mensual:</strong>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Límite se restablece primer día de cada mes.
• Remanente no utilizado NO se acumula.
• Usuario puede realizar múltiples solicitudes sin exceder límite mensual.`}
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              <strong>6.3.4 Porcentaje de Distribución:</strong>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Usuario recibe 80% de ganancias.
• Empresa retiene 20% como comisión.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              6.4 Procesamiento
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 3 }}
            >
              Retiros procesados mediante métodos establecidos. Empresa no
              responde por demoras de terceros procesadores o instituciones
              financieras.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 700, color: "#07ff72", mb: 1 }}
            >
              6.5 REGLAS DE CONSISTENCIA
            </Typography>
            <Box
              sx={{
                bgcolor: "rgba(7, 255, 114, 0.05)",
                border: "1px solid rgba(7, 255, 114, 0.2)",
                borderRadius: 2,
                p: 2,
                mb: 2,
              }}
            >
              <Typography
                variant="body1"
                sx={{ color: "rgba(255,255,255,0.85)" }}
              >
                No existen Reglas de Consistencia para ningún tipo de Challenge.
                La elegibilidad de retiros se determina exclusivamente por el
                cumplimiento de los requisitos establecidos en la Sección 6.2 y
                las Reglas Operativas Generales de la Sección 8.1.
              </Typography>
            </Box>
          </Box>

          {/* 7. Plazos y Períodos de Inactividad */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              7. PLAZOS Y PERÍODOS DE INACTIVIDAD
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              7.1 Duración de Challenges
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Challenges tienen un plazo máximo de 40 días calendario para
              cumplir los objetivos y solicitar retiro. Si el Usuario no realiza
              el retiro dentro de los 40 días desde el inicio de la Fase
              Fondeada (o desde el último retiro procesado), el Challenge será
              declarado VENCIDO y cancelado automáticamente sin reembolso.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              7.2 Período Máximo de Inactividad
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Challenges de Una (1) Fase: 15 días calendario consecutivos sin actividad = invalidación automática.
• Challenges de Dos (2) Fases: 15 días calendario consecutivos sin actividad = invalidación automática.
• Challenges de Fondeo Directo: 15 días calendario consecutivos sin actividad = invalidación automática.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              7.3 Consecuencias de Invalidación
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Una vez invalidado:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Usuario pierde todo acceso.
• Sin derecho a reembolso.
• Progreso eliminado permanentemente.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              7.4 Notificaciones de Inactividad
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              Empresa puede enviar recordatorios pero no está obligada.
              Responsabilidad de mantener cuenta activa recae en Usuario.
            </Typography>
          </Box>

          {/* 8. Reglas Operativas */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              8. REGLAS OPERATIVAS GENERALES Y POR MERCADO
            </Typography>

            <Box
              sx={{
                bgcolor: "rgba(255, 87, 87, 0.05)",
                border: "2px solid rgba(255, 87, 87, 0.3)",
                borderRadius: 2,
                p: 3,
                mb: 3,
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{ color: "#ff5757", fontWeight: 700, mb: 1 }}
              >
                8.1 REGLAS OPERATIVAS GENERALES
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#ff5757", fontWeight: 600, mb: 2 }}
              >
                Aplican a TODOS los Challenges. Incumplimiento resulta en
                REPROBACIÓN INMEDIATA sin reembolso.
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
              >
                8.1.1 Días Mínimos de Operativa
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`Usuario DEBE completar los Días mínimo de Operativa estipulados en cada fase de evaluación antes de alcanzar objetivo de ganancia.
• Días NO necesitan ser consecutivos. Cada día debe incluir al menos una Operación Válida.
• PROHIBIDO alcanzar objetivo antes de los días mínimos de operativa. Resultado: REPROBACIÓN AUTOMÁTICA.`}
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
              >
                8.1.2 Duración Mínima de Operaciones
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`• Toda operación DEBE permanecer abierta mínimo 2 minutos desde apertura hasta cierre.
• Scalping permitido respetando límite de 2 minutos.
• PROHIBIDO cerrar operación antes de 2 minutos completos.
• Criterio de reprobación: Cualquier operación cerrada antes de 2 minutos completos = REPROBACIÓN INMEDIATA sin advertencias.`}
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
              >
                8.1.3 Cantidad Máxima de Órdenes Simultáneas por Símbolo
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`• Usuario NO DEBE mantener más de 3 órdenes del mismo símbolo simultáneamente, independiente de dirección.
• PROHIBIDO abrir cuarta (4ª) orden del mismo símbolo con tres activas.
• Violación: REPROBACIÓN INMEDIATA Y AUTOMÁTICA sin advertencias.`}
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
              >
                8.1.4 Prohibición de Operativa Durante Noticias Económicas (Solo
                Forex)
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`• Aplica EXCLUSIVAMENTE a mercado FOREX.
• Usuario NO DEBE ejecutar operaciones durante publicación de noticias de alto impacto.
• Ventana prohibida: 5 minutos ANTES hasta 5 minutos DESPUÉS de noticia (total 10 minutos).
• Excepción: Posiciones abiertas MÁS DE 5 minutos ANTES pueden mantenerse sin violación.
• Violación: REPROBACIÓN INMEDIATA Y AUTOMÁTICA sin advertencias.
• Noticias de alto impacto incluyen: decisiones tasas de interés, NFP, CPI, PIB, política monetaria, discursos bancos centrales.
• Responsabilidad exclusiva del Usuario consultar calendario económico. Desconocimiento NO exime de cumplimiento.`}
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
              >
                8.1.5 Prohibición de Grid Trading y Martingala
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`ESTRICTAMENTE PROHIBIDO utilizar estrategias de:
• Grid Trading: Abrir posiciones en intervalos fijos de precio.
• Martingala: Doblar o incrementar proporcionalmente el tamaño de posición después de pérdidas consecutivas.
• Violación: REPROBACIÓN INMEDIATA sin advertencias.`}
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
              >
                8.1.6 Prohibición de Hedging y Correlación
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`ESTRICTAMENTE PROHIBIDO:
• Operar pares correlacionados simultáneamente (ej: EUR/USD + GBP/USD, EUR/USD + USD/CHF).
• Hedging: posiciones opuestas del mismo par o instrumento.
• Estrategias de arbitraje de correlación.
• Uso de correlación inversa para neutralizar riesgo.
• Violación: REPROBACIÓN INMEDIATA sin advertencias.`}
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
              >
                8.1.7 Prohibición de Copy Trading y Señales Automatizadas
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`PROHIBIDO:
• Uso exclusivo y constante de servicios de copy trading.
• Ejecución automatizada de señales de terceros sin análisis propio.
• Delegación total de decisiones operativas a sistemas externos.
• Uso ocasional de señales como complemento de análisis propio está permitido, pero no puede ser base exclusiva de operativa.
• Violación: REPROBACIÓN a criterio del Departamento de Cumplimiento tras análisis de patrones.`}
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
              >
                8.1.8 Prohibición de Trading de Alta Frecuencia (HFT)
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  whiteSpace: "pre-line",
                }}
              >
                {`PROHIBIDO:
• Estrategias de alta frecuencia con más de 50 operaciones diarias.
• Scalping agresivo de tick-by-tick.
• Estrategias de latencia o arbitraje de velocidad.
• Violación: REPROBACIÓN a criterio del Departamento de Cumplimiento.`}
              </Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
              >
                8.1.9 Validación de Días de Operativa y Actividad Genuina
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  whiteSpace: "pre-line",
                }}
              >
                {`Para que un día sea considerado como Día de Operativa válido, la actividad del Usuario deberá reflejar una intención real de participación en el mercado y no limitarse al cumplimiento mínimo formal de apertura y cierre de una operación.

La Empresa se reserva el derecho de invalidar días de operativa cuando identifique patrones que indiquen comportamiento no genuino, incluyendo pero no limitado a:

• Ejecución de una única operación diaria de forma sistemática con el único propósito de cumplir el requisito mínimo.
• Operaciones de volumen irrelevante o inconsistente en relación con el comportamiento general de la cuenta.
• Apertura y cierre de operaciones sin desarrollo lógico de mercado o sin exposición real al riesgo.
• Patrones repetitivos destinados a simular actividad operativa sin intención de trading efectivo.

En tales casos:

• El día no será contabilizado como Día de Operativa válido.
• La Empresa podrá requerir días adicionales para cumplir el mínimo exigido.
• En casos reiterativos o evidentes, podrá considerarse como violación de las reglas operativas, resultando en la reprobación del Challenge.

La determinación de actividad genuina será realizada a criterio exclusivo del Departamento de Riesgo y Cumplimiento, con base en análisis de comportamiento, patrones operativos y consistencia de ejecución.`}
              </Typography>
            </Box>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              8.2 Parámetros Comunes a Todos los Mercados
            </Typography>
            <Box
              sx={{
                bgcolor: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 2,
                p: 2,
                mb: 3,
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  whiteSpace: "pre-line",
                }}
              >
                {`Parámetro                        Valor
Días Mínimos por Fase            30 días
Duración Mínima Operaciones      2 minutos
Máximo Órdenes por Símbolo       3 órdenes
Máximo Pago por Retiro           10% valor nominal
División Ganancias               80% Usuario / 20% Empresa
Reembolso Tarifa                 No aplica*

*Excepto Garantía Veltrix Funding.`}
              </Typography>
            </Box>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              8.3 Reglas Específicas por Mercado
            </Typography>

            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              A) SINTÉTICOS
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`Challenges de 1 Fase:
• Drawdown Máximo: 5% | Pérdida Diaria Máxima: 5% | Pérdida Total Máxima: 10%
• Objetivo de Ganancia: 10% | Apalancamiento: 1:50

Challenges de 2 Fases:
Fase 1: Drawdown 5% | Pérdida Diaria 5% | Pérdida Total 10% | Objetivo 10%
Fase 2: Drawdown 5% | Pérdida Diaria 5% | Pérdida Total 6% | Objetivo 5%
Cuenta Fondeada: Drawdown 5% | Pérdida Diaria 5% | Pérdida Total 10% | Apalancamiento: 1:50`}
            </Typography>

            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              B) FOREX
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`Challenges de 1 Fase:
• Drawdown Máximo: 5% | Pérdida Diaria Máxima: 5% | Pérdida Total Máxima: 10%
• Objetivo de Ganancia: 12% | Apalancamiento: 1:100
• Aplica Prohibición Operativa Durante Noticias (Sección 8.1.4)

Challenges de 2 Fases:
Fase 1: Drawdown 5% | Pérdida Diaria 5% | Pérdida Total 10% | Objetivo 10%
Fase 2: Drawdown 5% | Pérdida Diaria 5% | Pérdida Total 6% | Objetivo 5%
Cuenta Fondeada: Drawdown 5% | Pérdida Diaria 5% | Pérdida Total 10% | Apalancamiento: 1:100
• Aplica Prohibición Operativa Durante Noticias (Sección 8.1.4)`}
            </Typography>

            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, color: "#ffffff", mb: 1 }}
            >
              C) FULL SÍMBOLOS
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 3,
                whiteSpace: "pre-line",
              }}
            >
              {`Disponible solo para cuentas $10K, $25K, $50K y $100K.

Challenges de 1 Fase:
• Drawdown Máximo: 5% | Pérdida Diaria Máxima: 5% | Pérdida Total Máxima: 10%
• Objetivo de Ganancia: 10% | Apalancamiento: 1:50

Challenges de 2 Fases:
Fase 1: Drawdown 5% | Pérdida Diaria 5% | Pérdida Total 10% | Objetivo 10%
Fase 2: Drawdown 3% | Pérdida Diaria 3% | Pérdida Total 5% | Objetivo 5%
Cuenta Fondeada: Drawdown 5% | Pérdida Diaria 5% | Pérdida Total 10% | Apalancamiento: 1:50`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              8.4 Reglas Específicas para Fondeo Directo
            </Typography>
            <Box
              sx={{
                bgcolor: "rgba(255, 165, 0, 0.05)",
                border: "1px solid rgba(255, 165, 0, 0.2)",
                borderRadius: 2,
                p: 2,
                mb: 3,
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffa500", mb: 1 }}
              >
                8.4.1 Aplicabilidad
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
              >
                Disponible únicamente para Sintéticos y Forex. NO disponible
                para Full Símbolos. Sin fases de evaluación. Acceso inmediato a
                Cuenta Fondeada tras pago completo, con reglas más restrictivas.
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffa500", mb: 1 }}
              >
                8.4.2 Características Generales
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`• Sin fases de evaluación - Acceso inmediato
• Sin objetivo de ganancia para "pasar"
• Reglas operativas más estrictas desde día uno
• Las Reglas Operativas Generales (Sección 8.1) aplican desde el primer día
• Días mínimos: 30 días para solicitar retiros
• Profit mínimo: 1% antes del primer retiro
• Duración mínima operaciones: 2 minutos
• Máximo órdenes simultáneas: 3 por símbolo
• Aplican TODAS las reglas de Sección 8.1`}
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffa500", mb: 1 }}
              >
                8.4.3 Fondeo Directo - SINTÉTICOS
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`• Pérdida Diaria Máxima: 3%
• Drawdown Máximo: 3%
• Pérdida Total Máxima: 6%
• Máximo Operaciones por Símbolo: 3 órdenes
• Días Mínimos para Retiro: 30 días
• Duración Mínima por Operación: 2 minutos
• Profit Mínimo para Retiro: 1%
• Apalancamiento: 1:50
• Límite retiro mensual: 8% valor nominal
• Prohibiciones hedging/correlación Sección 8.1.6`}
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffa500", mb: 1 }}
              >
                8.4.4 Fondeo Directo - FOREX
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {`• Pérdida Diaria Máxima: 3%
• Drawdown Máximo: 3%
• Pérdida Total Máxima: 6%
• Máximo Operaciones por Símbolo: 3 órdenes
• Días Mínimos para Retiro: 30 días
• Duración Mínima por Operación: 2 minutos
• Profit Mínimo para Retiro: 1%
• Apalancamiento: 1:100
• Límite retiro mensual: 8% valor nominal
• Aplica Prohibición Operativa Durante Noticias (Sección 8.1.4) CON RIGOR TOTAL
• Prohibiciones hedging/correlación Sección 8.1.6`}
              </Typography>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#ffa500", mb: 1 }}
              >
                8.4.5 Comparativa: Fondeo Directo vs Tradicional
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  whiteSpace: "pre-line",
                  fontFamily: "monospace",
                  fontSize: "0.75rem",
                }}
              >
                {`Parámetro                  Tradicional      Fondeo Directo
Fases evaluación           1 o 2            Ninguna
Pérdida Diaria             5%               3%
Drawdown                   5%               3%
Pérdida Total              10%              6%
Días mínimos retiro        30 días + 1%     30 días + 1%
Límite retiro mensual      10%              8%
Reglas Consistencia        No aplica        No aplica
Costo inicial              30% o 100%       100%
Inactividad máxima         15 días          15 días
Prohibición noticias (Fx)  Aplica           Aplica igual`}
              </Typography>
            </Box>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              8.5 Interpretación de Reglas
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre-line",
              }}
            >
              {`• Drawdown: Máxima disminución permitida desde punto más alto de cuenta (equity).
• Pérdida Diaria: Máxima pérdida permitida en un día, calculada desde balance inicial del día.
• Pérdida Total: Pérdida acumulada máxima permitida desde balance inicial de fase.
• Objetivo: Porcentaje de ganancia requerido para superar fase, sujeto a 30 días mínimos.
• Incumplimiento de cualquier límite o regla = descalificación inmediata sin reembolso.`}
            </Typography>
          </Box>

          {/* 9. Conductas Prohibidas */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              9. CONDUCTAS PROHIBIDAS
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              9.1 Prohibiciones Absolutas
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              ESTRICTAMENTE PROHIBIDO:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`a) Comportamientos aleatorios o estrategias tipo "juego de azar".
b) Explotar vulnerabilidades del sistema, errores de precios, latencia o fallas técnicas.
c) Transferir, vender, ceder o compartir control de cuenta a terceros.
d) Realizar hedging entre múltiples cuentas propias o de terceros.
e) Utilizar estrategias prohibidas comunicadas por la Empresa.
f) Difundir información falsa, difamatoria o perjudicial sobre Veltrix Funding.
g) Acceder sin autorización a sistemas o información confidencial.
h) Manipular datos, resultados o métricas de cuenta.
i) Violar Reglas Operativas Generales (Sección 8.1).
j) Operar cuentas de terceros o permitir operación de cuenta propia por terceros (Sección 3.3).
k) Manipular métricas de consistencia mediante estrategias artificiales para evadir Reglas de Consistencia.
l) Uso de Expert Advisors (EAs) o robots de trading sin autorización expresa de Empresa.
m) Coordinación de operaciones entre múltiples cuentas para manipular métricas.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              9.2 Consecuencias
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Violación faculta a Empresa para:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre-line",
              }}
            >
              {`• Cancelar inmediatamente cualquier Challenge activo.
• Negar cualquier retiro pendiente.
• Retener todos los pagos sin reembolso.
• Tomar acciones legales.`}
            </Typography>
          </Box>

          {/* 10. Verificación de Identidad y Prevención de Lavado */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              10. VERIFICACIÓN DE IDENTIDAD Y PREVENCIÓN DE LAVADO
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              10.1 Obligación KYC
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Usuario debe completar obligatoriamente procesos KYC antes de:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Activar cualquier Challenge.
• Solicitar primer retiro en Fase Fondeada.
• Cualquier momento que Empresa requiera.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              10.2 Prevención de Lavado (AML)
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Empresa mantiene políticas estrictas de prevención de lavado de
              activos y financiamiento del terrorismo. Usuario acepta:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Proporcionar información veraz sobre origen de fondos.
• Cooperar con investigaciones o auditorías.
• Empresa puede reportar actividades sospechosas a autoridades.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              10.3 Consecuencias de Incumplimiento
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Omisión, negativa, inconsistencia o información falsa autoriza a
              Empresa para:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre-line",
              }}
            >
              {`• Suspender inmediatamente todas las cuentas.
• Retener fondos o retiros hasta completar verificación.
• Terminar relación contractual sin reembolso.`}
            </Typography>
          </Box>

          {/* 11. Naturaleza del Servicio */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              11. NATURALEZA DEL SERVICIO
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              11.1 Carácter Demostrativo
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Usuario reconoce y acepta que:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Veltrix Funding NO administra fondos reales de terceros.
• NO gestiona inversiones reales ni actúa como broker.
• NO ofrece servicios de asesoría financiera.
• Cuentas en todas las fases son exclusivamente cuentas demo.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              11.2 Propósito Evaluativo
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Único propósito de Challenges es evaluar capacidades operativas,
              gestión de riesgo y consistencia en entorno simulado.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              11.3 Naturaleza de Pagos
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Pagos realizados por Usuario corresponden a:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre-line",
              }}
            >
              {`• Servicios de evaluación y análisis de desempeño.
• Acceso a plataformas tecnológicas de demostración.
• Soporte técnico y administrativo.
• Remuneración por desempeño exitoso en ambiente simulado.

Pagos en Fase Fondeada no constituyen ganancias de trading real sino compensaciones por servicios de evaluación completados.`}
            </Typography>
          </Box>

          {/* 12. Limitación de Responsabilidad */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              12. LIMITACIÓN DE RESPONSABILIDAD
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              12.1 Exclusión de Garantías
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Empresa provee servicios &quot;tal como están&quot; (as is) sin
              garantías expresas o implícitas, incluyendo:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Disponibilidad ininterrumpida de plataformas.
• Ausencia de errores técnicos.
• Resultados específicos de trading.
• Generación de ingresos o ganancias.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              12.2 Limitación de Daños
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Empresa NO será responsable por:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Daños directos, indirectos, incidentales, especiales, consecuenciales o punitivos.
• Pérdida de ganancias, datos u oportunidades.
• Interrupciones por terceros, fuerza mayor o caso fortuito.
• Decisiones comerciales del Usuario.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              12.3 Riesgos del Trading
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Usuario reconoce que trading, incluso simulado, implica riesgos
              significativos:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre-line",
              }}
            >
              {`• Desempeño pasado no garantiza resultados futuros.
• Condiciones simuladas pueden diferir de reales.
• Sin garantía de éxito o generación de ingresos.`}
            </Typography>
          </Box>

          {/* 13. Propiedad Intelectual */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              13. PROPIEDAD INTELECTUAL
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              13.1 Derechos Reservados
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Todos los derechos sobre plataformas, software, contenidos,
              marcas, logos y materiales son propiedad exclusiva de Veltrix
              Funding o licenciantes.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              13.2 Licencia Limitada
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Usuario recibe licencia limitada, no exclusiva, intransferible y
              revocable para utilizar plataformas conforme a estos Términos.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              13.3 Restricciones
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Usuario NO podrá:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre-line",
              }}
            >
              {`• Copiar, modificar, distribuir o crear obras derivadas.
• Realizar ingeniería inversa.
• Remover avisos de derechos o marcas.
• Utilizar plataformas para productos competitivos.`}
            </Typography>
          </Box>

          {/* 14. Modificaciones de Términos */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              14. MODIFICACIONES DE TÉRMINOS
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              14.1 Derecho de Modificación
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Veltrix Funding se reserva derecho de actualizar estos Términos en
              cualquier momento sin notificación previa individual.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              14.2 Vigencia de Modificaciones
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`Modificaciones entran en vigor tras publicación en sitio web oficial.
Versión vigente: https://veltrixfunding.com
Uso continuado después de modificación constituye aceptación expresa.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              14.3 Responsabilidad del Usuario
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 3 }}
            >
              Responsabilidad exclusiva del Usuario revisar periódicamente
              Términos para conocer cambios.
            </Typography>

            <Box
              sx={{
                bgcolor: "rgba(255, 165, 0, 0.05)",
                border: "1px solid rgba(255, 165, 0, 0.3)",
                borderRadius: 2,
                p: 2,
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 700, color: "#ffa500", mb: 1 }}
              >
                DISPOSICIÓN TRANSITORIA:
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.85)" }}
              >
                Retiros solicitados antes de publicación de esta versión serán
                procesados bajo términos vigentes al momento de solicitud.
                Retiros NO solicitados se evaluarán bajo esta nueva versión de
                Términos y Condiciones.
              </Typography>
            </Box>
          </Box>

          {/* 15. Terminación */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              15. TERMINACIÓN
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              15.1 Terminación por Usuario
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Usuario puede terminar participación cesando uso de servicios. Sin
              derecho a reembolso.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              15.2 Terminación por Empresa
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Empresa puede terminar relación inmediatamente sin previo aviso
              por:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Violación de estos Términos.
• Conducta fraudulenta o deshonesta.
• Incumplimiento KYC/AML.
• Riesgo para seguridad de sistemas.
• A discreción absoluta por cualquier razón.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              15.3 Efectos de Terminación
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Tras terminación:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre-line",
              }}
            >
              {`• Usuario pierde todo acceso a plataformas y cuentas.
• Retiro pendiente puede ser retenido o cancelado.
• Obligaciones de confidencialidad y propiedad intelectual permanecen vigentes.`}
            </Typography>
          </Box>

          {/* 16. Resolución de Disputas */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              16. RESOLUCIÓN DE DISPUTAS
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              16.1 Negociación de Buena Fe
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Controversias, conflictos o reclamaciones se intentarán resolver
              mediante negociación directa de buena fe.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              16.2 Arbitraje
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Si negociación no resulta exitosa en 30 días, controversia se
              resolverá mediante arbitraje vinculante conforme a reglas de
              arbitraje internacional aplicables.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              16.3 Jurisdicción
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              Para asuntos no sujetos a arbitraje, partes se someten a
              jurisdicción exclusiva de tribunales competentes en jurisdicción
              de registro de Veltrix Funding.
            </Typography>
          </Box>

          {/* 17. Disposiciones Generales */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              17. DISPOSICIONES GENERALES
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              17.1 Acuerdo Completo
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Estos Términos constituyen acuerdo completo entre Usuario y
              Veltrix Funding, reemplazando acuerdos previos.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              17.2 Divisibilidad
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Si disposición es declarada inválida, demás disposiciones
              permanecen en vigor.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              17.3 Renuncia
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Omisión de ejercer derecho no constituye renuncia a dicho derecho.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              17.4 Cesión
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Usuario no puede ceder derechos u obligaciones sin consentimiento
              escrito de Empresa. Empresa puede ceder libremente.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              17.5 Notificaciones
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1 }}
            >
              Comunicaciones oficiales a:
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`VELTRIX FUNDING
Email: soporte@veltrixfunding.com

Notificaciones se consideran entregadas al enviarse a correo electrónico proporcionado en registro.`}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              17.6 Idioma
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              En caso de traducción, versión en español prevalece.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#07ff72", mb: 1 }}
            >
              17.7 Supervivencia
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)" }}
            >
              Disposiciones que deben sobrevivir terminación (propiedad
              intelectual, limitación de responsabilidad, confidencialidad,
              resolución de disputas) continúan vigentes.
            </Typography>
          </Box>

          {/* 18. Contacto */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff", mb: 2 }}
            >
              18. CONTACTO Y SOPORTE
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#07ff72", fontWeight: 600, mb: 1 }}
            >
              Email: soporte@veltrixfunding.com
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#07ff72", fontWeight: 600, mb: 1 }}
            >
              Sitio Web: https://veltrixfunding.com
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.7)", mb: 1 }}
            >
              Horario: Lunes a Domingo, 24 horas
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
              Tiempo de respuesta: 6-12 horas
            </Typography>
          </Box>

          <Divider
            sx={{ mt: 4, mb: 3, borderColor: "rgba(255,255,255,0.12)" }}
          />

          {/* Declaración de Aceptación */}
          <Box
            sx={{
              bgcolor: "rgba(7, 255, 114, 0.05)",
              border: "1px solid rgba(7, 255, 114, 0.2)",
              borderRadius: 2,
              p: 3,
              mb: 2,
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 700, color: "#07ff72", mb: 2 }}
            >
              DECLARACIÓN DE ACEPTACIÓN
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 2 }}
            >
              Al registrarse, activar cuenta o ejecutar operaciones en Veltrix
              Funding, Usuario declara:
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`✓ Ha leído íntegramente estos Términos y Condiciones
✓ Los comprende completamente
✓ Acepta quedar obligado por todas sus disposiciones
✓ Tiene capacidad legal para contratar
✓ Proporciona información veraz y verificable
✓ Comprende riesgos asociados al trading
✓ Acepta naturaleza demostrativa de cuentas`}
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1, fontWeight: 600 }}
            >
              Conoce y acepta Reglas Operativas Generales (Sección 8.1):
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Días mínimos antes de alcanzar objetivo (8.1.1)
• 2 minutos mínimos por operación (8.1.2)
• Máximo 3 órdenes simultáneas por símbolo (8.1.3)
• Prohibición operativa durante noticias de alto impacto - Solo Forex (8.1.4)
• Prohibición de Grid Trading y Martingala (8.1.5)
• Prohibición de Hedging y Correlación (8.1.6)
• Prohibición de Copy Trading exclusivo (8.1.7)
• Prohibición de Trading de Alta Frecuencia (8.1.8)`}
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1, fontWeight: 600 }}
            >
              Conoce Sistema de Monitoreo (Sección 3.3.3):
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Sistema registra Device ID, IP y georreferenciación
• Prohibido operar cuentas de terceros
• Violación = reprobación inmediata sin reembolso`}
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1, fontWeight: 600 }}
            >
              Conoce que no existen Reglas de Consistencia (Sección 6.5):
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• No existen reglas de consistencia para ningún tipo de Challenge`}
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1, fontWeight: 600 }}
            >
              Si contrata Fondeo Directo (Sección 8.4):
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(255,255,255,0.85)",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {`• Acceso inmediato sin evaluación
• Reglas más restrictivas (3% vs 5%)
• Reglas Operativas Generales (Sección 8.1) aplican desde el primer día
• Profit mínimo 1% antes de primer retiro
• Solo Sintéticos y Forex`}
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.85)", mb: 1, fontWeight: 600 }}
            >
              Comprende:
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre-line",
              }}
            >
              {`• Incumplimiento de reglas operativas = reprobación inmediata sin reembolso
• Retiros solicitados antes de publicación de esta versión bajo términos anteriores
• Retiros NO solicitados bajo nuevos términos`}
            </Typography>
          </Box>

          <Typography
            variant="caption"
            sx={{ color: "rgba(255,255,255,0.5)", display: "block", mt: 2 }}
          >
            VELTRIX FUNDING - Programa de Evaluación de Traders
          </Typography>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
            Última actualización: 24 de Mayo de 2026 | Versión: 6.1
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: "rgba(255,255,255,0.5)",
              display: "block",
              mt: 1,
              fontStyle: "italic",
            }}
          >
            Documento preparado con asesoría en derecho internacional para
            aplicabilidad global. Válido en todas las jurisdicciones donde opera
            Veltrix Funding.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
