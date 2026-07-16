import React, { useMemo } from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  LinearProgress,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { calculateRulesMetrics } from "@/utils/helpFunction";
import { formatter } from "@/utils/formatDate";
import dynamic from "next/dynamic";
import { faArrowTrendDown, faCalendarCheck, faChartPie, faCheckCircle, faLightbulb, faScaleBalanced, faShield, faTimesCircle } from "@fortawesome/free-solid-svg-icons";

// Importar ReactApexChart dinámicamente solo en el cliente para evitar errores de SSR
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

// Styled Components
const InsightsContainer = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(3),
  marginBottom: theme.spacing(3),
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.25rem",
  marginBottom: theme.spacing(2),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",
}));

const InsightCard = styled(Card)(({ theme, variant = "default" }) => {
  const variants = {
    default: {
      bg: `linear-gradient(145deg,
        rgba(18, 32, 52, 0.95) 0%,
        rgba(7, 255, 114, 0.05) 100%)`,
      border: "rgba(7, 255, 114, 0.25)",
    },
    success: {
      bg: `linear-gradient(145deg,
        rgba(18, 32, 52, 0.95) 0%,
        rgba(7, 255, 114, 0.08) 100%)`,
      border: "rgba(7, 255, 114, 0.3)",
    },
    warning: {
      bg: `linear-gradient(145deg,
        rgba(18, 32, 52, 0.95) 0%,
        rgba(255, 193, 7, 0.08) 100%)`,
      border: "rgba(255, 193, 7, 0.3)",
    },
    error: {
      bg: `linear-gradient(145deg,
        rgba(18, 32, 52, 0.95) 0%,
        rgba(244, 67, 54, 0.08) 100%)`,
      border: "rgba(244, 67, 54, 0.3)",
    },
    healthy: {
      bg: `linear-gradient(145deg,
        rgba(18, 32, 52, 0.95) 0%,
        rgba(7, 255, 114, 0.08) 100%)`,
      border: "rgba(7, 255, 114, 0.3)",
    },
    caution: {
      bg: `linear-gradient(145deg,
        rgba(18, 32, 52, 0.95) 0%,
        rgba(255, 193, 7, 0.08) 100%)`,
      border: "rgba(255, 193, 7, 0.3)",
    },
  };

  const colors = variants[variant] || variants.default;

  return {
    background: colors.bg,
    backdropFilter: "blur(20px)",
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    height: "100%",
    position: "relative",
    overflow: "hidden",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: `
      0 4px 20px rgba(0, 0, 0, 0.15),
      0 2px 8px rgba(0, 0, 0, 0.1)
    `,

    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: `
        0 8px 32px rgba(0, 0, 0, 0.2),
        0 4px 16px rgba(7, 255, 114, 0.15)
      `,
    },
  };
});

const ProgressBar = styled(LinearProgress)(({ theme, status = "default" }) => {
  const statusColors = {
    positive: "#07ff72",
    negative: "#f44336",
    warning: "#ffc107",
    default: "#07ff72",
  };

  return {
    height: "12px",
    borderRadius: "6px",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    "& .MuiLinearProgress-bar": {
      background: `linear-gradient(90deg, ${statusColors[status]}, ${statusColors[status]}dd)`,
      borderRadius: "6px",
      boxShadow: `0 0 10px ${statusColors[status]}40`,
    },
  };
});

const StatusBadge = styled(Box)(({ theme, status = "compliant" }) => {
  const statusConfig = {
    compliant: {
      bg: "rgba(7, 255, 114, 0.15)",
      color: "#07ff72",
      text: "Cumple",
      icon: faCheckCircle,
    },
    violation: {
      bg: "rgba(244, 67, 54, 0.15)",
      color: "#f44336",
      text: "No Cumple",
      icon: faTimesCircle,
    },
  };

  const config = statusConfig[status];

  return {
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing(1),
    padding: theme.spacing(0.75, 1.5),
    borderRadius: "20px",
    background: config.bg,
    border: `1px solid ${config.color}40`,
    color: config.color,
    fontSize: "0.875rem",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  };
});

const InfoText = styled(Typography)(({ theme }) => ({
  color: "rgba(255, 255, 255, 0.7)",
  fontSize: "0.875rem",
  lineHeight: 1.6,
  marginTop: theme.spacing(1),
}));

const StatValue = styled(Typography)(({ theme, variant = "default" }) => {
  const variants = {
    default: "#ffffff",
    positive: "#07ff72",
    negative: "#f44336",
    warning: "#ffc107",
  };

  return {
    color: variants[variant],
    fontWeight: 700,
    fontSize: "1.75rem",
    lineHeight: 1.2,
    transition: "all 0.4s ease",
  };
});

const RulesInsights = ({
  closedOrders,
  dataAccount,
  accountDetails,
  metrics: metricsProp,
}) => {
  // Validar que existan los datos necesarios
  if (!dataAccount || !closedOrders) {
    return null;
  }

  // Usar métricas pasadas como prop (evita doble cálculo) o calcular internamente
  const metricsCalculated = useMemo(() => {
    if (metricsProp) return metricsProp;
    return calculateRulesMetrics(closedOrders, dataAccount, accountDetails);
  }, [closedOrders, dataAccount, accountDetails, metricsProp]);

  const metrics = metricsCalculated;

  // Configuración para gráfica de diversificación (Donut)
  const diversificationChartOptions = {
    chart: {
      type: "donut",
      fontFamily: "inherit",
      background: "transparent",
    },
    labels: metrics.symbolDiversification.map((d) => d.category),
    colors: ["#07ff72", "#05cc5b", "#ffc107", "#ba68c8", "#f44336"],
    legend: {
      show: true,
      position: "bottom",
      labels: {
        colors: "#ffffff",
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => `${Number(val ?? 0).toFixed(0)}%`,
      style: {
        colors: ["#122034"],
        fontSize: "12px",
        fontWeight: "bold",
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: true,
            name: {
              show: true,
              color: "#ffffff",
            },
            value: {
              show: true,
              color: "#07ff72",
              fontSize: "24px",
              fontWeight: "bold",
            },
            total: {
              show: true,
              label: "Total",
              color: "#ffffff",
              formatter: () =>
                `${closedOrders.filter((o) => o.orderType !== "Balance").length}`,
            },
          },
        },
      },
    },
    tooltip: {
      enabled: true,
      theme: "dark",
      y: {
        formatter: (val) => `${Number(val ?? 0).toFixed(0)}%`,
      },
    },
  };

  const diversificationSeries = metrics.symbolDiversification.map((d) =>
    parseFloat(d.percentage),
  );

  // Configuración para gráfica de distribución temporal (Polar)
  const timeDistributionChartOptions = {
    chart: {
      type: "polarArea",
      fontFamily: "inherit",
      background: "transparent",
    },
    labels: ["Noche (0-8h)", "Mañana (8-16h)", "Tarde (16-24h)"],
    colors: ["#ba68c8", "#07ff72", "#ffc107"],
    legend: {
      show: true,
      position: "bottom",
      labels: {
        colors: "#ffffff",
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => `${Number(val ?? 0).toFixed(0)}%`,
      style: {
        colors: ["#122034"],
        fontSize: "12px",
        fontWeight: "bold",
      },
      dropShadow: {
        enabled: true,
        top: 1,
        left: 1,
        blur: 2,
        color: "#ffffff",
        opacity: 0.5,
      },
    },
    plotOptions: {
      polarArea: {
        rings: {
          strokeWidth: 1,
          strokeColor: "rgba(255, 255, 255, 0.2)",
        },
        spokes: {
          strokeWidth: 1,
          connectorColors: "rgba(255, 255, 255, 0.2)",
        },
      },
    },
    yaxis: {
      show: false,
    },
    tooltip: {
      enabled: true,
      theme: "dark",
      y: {
        formatter: (val) => `${Number(val ?? 0).toFixed(0)}%`,
      },
    },
    fill: {
      opacity: 0.8,
    },
  };

  const timeDistributionSeries = [
    parseFloat(metrics.tradingPatterns.timeDistribution.night || 0),
    parseFloat(metrics.tradingPatterns.timeDistribution.morning || 0),
    parseFloat(metrics.tradingPatterns.timeDistribution.evening || 0),
  ];

  return (
    <InsightsContainer>
      {/* Título Principal - Solo para fases 1 y 2 */}
      {/* {dataAccount.phase !== 3 && (
        <SectionTitle variant="h6">
          <FontAwesomeIcon icon={faLightbulbOn} style={{ color: "#07ff72" }} />
          Análisis de Cumplimiento de Reglas
        </SectionTitle>
      )} */}

      {/* Sección de Métricas Generales - Para phase 3 */}
      {/* {dataAccount.phase === 3 && (
        <SectionTitle variant="h6">
          <FontAwesomeIcon icon={faShieldCheck} style={{ color: "#07ff72" }} />
          Métricas Generales de Operativa
        </SectionTitle>
      )} */}

      <Grid container spacing={3}>
        {/* PROGRESO DEL OBJETIVO - Solo para fases 1 y 2 */}
        {/* {dataAccount.phase !== 3 && (
          <Grid item xs={12} md={6}>
            <InsightCard
              variant={
                metrics.objectiveProgress.accomplished
                  ? "success"
                  : metrics.objectiveProgress.isPositive
                  ? "default"
                  : "error"
              }
            >
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={2}>
                  <FontAwesomeIcon
                    icon={faBullseye}
                    style={{ color: "#07ff72", fontSize: "20px" }}
                  />
                  <Typography variant="h6" color="#ffffff" fontWeight={600}>
                    Progreso del Objetivo
                  </Typography>
                </Box>

                <Box mb={2}>
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography variant="body2" color="rgba(255, 255, 255, 0.7)">
                      Profit Actual
                    </Typography>
                    <StatValue
                      variant={metrics.objectiveProgress.isPositive ? "positive" : "negative"}
                    >
                      {formatter.format(metrics.objectiveProgress.currentProfit)}
                    </StatValue>
                  </Box>

                  <Box display="flex" justifyContent="space-between" mb={2}>
                    <Typography variant="body2" color="rgba(255, 255, 255, 0.7)">
                      Objetivo Requerido
                    </Typography>
                    <Typography variant="body1" color="#ffffff" fontWeight={600}>
                      {formatter.format(metrics.objectiveProgress.targetProfit)}
                    </Typography>
                  </Box>

                  <ProgressBar
                    variant="determinate"
                    value={Math.min(metrics.objectiveProgress.percentage, 100)}
                    status={metrics.objectiveProgress.isPositive ? "positive" : "negative"}
                  />

                  <Box display="flex" justifyContent="space-between" mt={1}>
                    <Typography variant="caption" color="rgba(255, 255, 255, 0.5)">
                      0%
                    </Typography>
                    <Typography
                      variant="caption"
                      fontWeight={700}
                      color={
                        metrics.objectiveProgress.isPositive ? "#07ff72" : "#f44336"
                      }
                    >
                      {metrics.objectiveProgress.percentage.toFixed(1)}%
                    </Typography>
                    <Typography variant="caption" color="rgba(255, 255, 255, 0.5)">
                      100%
                    </Typography>
                  </Box>
                </Box>

                {metrics.objectiveProgress.accomplished && (
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: "8px",
                      background: "rgba(7, 255, 114, 0.1)",
                      border: "1px solid rgba(7, 255, 114, 0.3)",
                      textAlign: "center",
                    }}
                  >
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      style={{ color: "#07ff72", fontSize: "24px", marginBottom: "8px" }}
                    />
                    <Typography variant="body2" color="#07ff72" fontWeight={600}>
                      ¡Objetivo Alcanzado!
                    </Typography>
                  </Box>
                )}

                <InfoText>
                  Barra de progreso que indica tu avance hacia el objetivo de profit de
                  la fase {dataAccount.phase}.
                </InfoText>
              </CardContent>
            </InsightCard>
          </Grid>
        )} */}

        {/* ÓRDENES SIMULTÁNEAS MÁXIMAS */}
        {/* <Grid item xs={12} md={6} lg={dataAccount.phase === 3 ? 4 : 6}>
          <InsightCard variant={metrics.maxSimultaneousOrders.compliant ? "success" : "error"}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <FontAwesomeIcon
                  icon={faLayerGroup}
                  style={{ color: "#07ff72", fontSize: "20px" }}
                />
                <Typography variant="h6" color="#ffffff" fontWeight={600}>
                  Órdenes Simultáneas
                </Typography>
              </Box>

              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Box>
                  <Typography variant="body2" color="rgba(255, 255, 255, 0.6)" mb={0.5}>
                    Máximo Detectado
                  </Typography>
                  <StatValue variant="default">
                    {metrics.maxSimultaneousOrders.currentMax}
                  </StatValue>
                </Box>

                <Box textAlign="right">
                  <Typography variant="body2" color="rgba(255, 255, 255, 0.6)" mb={0.5}>
                    Límite Permitido
                  </Typography>
                  <Typography variant="h4" color="#07ff72" fontWeight={700}>
                    {metrics.maxSimultaneousOrders.maxAllowed}
                  </Typography>
                </Box>
              </Box>

              <Box display="flex" justifyContent="center" mb={1}>
                <StatusBadge
                  status={metrics.maxSimultaneousOrders.compliant ? "compliant" : "violation"}
                >
                  <FontAwesomeIcon
                    icon={
                      metrics.maxSimultaneousOrders.compliant ? faCheckCircle : faTimesCircle
                    }
                  />
                  {metrics.maxSimultaneousOrders.compliant ? "Cumple" : "No Cumple"}
                </StatusBadge>
              </Box>

              <InfoText>
                Verifica que no excedas el número máximo de órdenes abiertas al mismo
                tiempo.
              </InfoText>
            </CardContent>
          </InsightCard>
        </Grid> */}

        {/* DURACIÓN MÍNIMA DE ÓRDENES */}
        {/* <Grid item xs={12} md={6} lg={dataAccount.phase === 3 ? 4 : 6}>
          <InsightCard variant={metrics.minimumOrderDuration.compliant ? "success" : "error"}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <FontAwesomeIcon
                  icon={faStopwatch}
                  style={{ color: "#07ff72", fontSize: "20px" }}
                />
                <Typography variant="h6" color="#ffffff" fontWeight={600}>
                  Duración de Órdenes
                </Typography>
              </Box>

              <Box mb={2}>
                <Typography variant="body2" color="rgba(255, 255, 255, 0.6)" mb={1}>
                  Órdenes Revisadas
                </Typography>
                <StatValue variant="default">
                  {metrics.minimumOrderDuration.ordersChecked}
                </StatValue>
              </Box>

              {!metrics.minimumOrderDuration.compliant && (
                <Box
                  mb={2}
                  p={1.5}
                  borderRadius="8px"
                  bgcolor="rgba(244, 67, 54, 0.1)"
                  border="1px solid rgba(244, 67, 54, 0.3)"
                >
                  <Typography variant="body2" color="#f44336" fontWeight={600}>
                    {metrics.minimumOrderDuration.violationCount} orden(es) con duración
                    menor a {metrics.minimumOrderDuration.minimumMinutes} minutos
                    (máximo permitido: 2)
                  </Typography>
                </Box>
              )}

              <Box display="flex" justifyContent="center" mb={1}>
                <StatusBadge
                  status={
                    metrics.minimumOrderDuration.compliant ? "compliant" : "violation"
                  }
                >
                  <FontAwesomeIcon
                    icon={
                      metrics.minimumOrderDuration.compliant
                        ? faCheckCircle
                        : faTimesCircle
                    }
                  />
                  {metrics.minimumOrderDuration.compliant ? "Cumple" : "No Cumple"}
                </StatusBadge>
              </Box>

              <InfoText>
                Máximo 2 órdenes pueden cerrarse antes de{" "}
                {metrics.minimumOrderDuration.minimumMinutes} minutos. Más de 2
                órdenes cortas resulta en incumplimiento.
              </InfoText>
            </CardContent>
          </InsightCard>
        </Grid> */}

        {/* DÍAS DE OPERATIVA */}
        {/* <Grid item xs={12} md={6} lg={dataAccount.phase === 3 ? 4 : 6}>
          <InsightCard variant={metrics.tradingDaysProgress.compliant ? "success" : "warning"}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <FontAwesomeIcon
                  icon={faCalendarDays}
                  style={{ color: "#07ff72", fontSize: "20px" }}
                />
                <Typography variant="h6" color="#ffffff" fontWeight={600}>
                  Días de Operativa
                </Typography>
              </Box>

              <Box mb={2}>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="rgba(255, 255, 255, 0.7)">
                    Días Operados
                  </Typography>
                  <StatValue variant="positive">
                    {metrics.tradingDaysProgress.currentDays}
                  </StatValue>
                </Box>

                <Box display="flex" justifyContent="space-between" mb={2}>
                  <Typography variant="body2" color="rgba(255, 255, 255, 0.7)">
                    Días Requeridos
                  </Typography>
                  <Typography variant="body1" color="#ffffff" fontWeight={600}>
                    {metrics.tradingDaysProgress.requiredDays}
                  </Typography>
                </Box>

                <ProgressBar
                  variant="determinate"
                  value={Math.min(metrics.tradingDaysProgress.percentage, 100)}
                  status={metrics.tradingDaysProgress.compliant ? "positive" : "warning"}
                />

                <Box display="flex" justifyContent="space-between" mt={1}>
                  <Typography variant="caption" color="rgba(255, 255, 255, 0.5)">
                    0%
                  </Typography>
                  <Typography
                    variant="caption"
                    fontWeight={700}
                    color={metrics.tradingDaysProgress.compliant ? "#07ff72" : "#ffc107"}
                  >
                    {metrics.tradingDaysProgress.percentage.toFixed(1)}%
                  </Typography>
                  <Typography variant="caption" color="rgba(255, 255, 255, 0.5)">
                    100%
                  </Typography>
                </Box>
              </Box>

              <Box display="flex" justifyContent="center" mb={1}>
                <StatusBadge
                  status={metrics.tradingDaysProgress.compliant ? "compliant" : "violation"}
                >
                  <FontAwesomeIcon
                    icon={
                      metrics.tradingDaysProgress.compliant ? faCheckCircle : faTimesCircle
                    }
                  />
                  {metrics.tradingDaysProgress.compliant ? "Cumple" : "En Progreso"}
                </StatusBadge>
              </Box>

              <InfoText>
                {metrics.tradingDaysProgress.compliant
                  ? "Has completado el mínimo de días de operativa requeridos."
                  : `Te faltan ${
                      metrics.tradingDaysProgress.requiredDays -
                      metrics.tradingDaysProgress.currentDays
                    } días para cumplir el requisito mínimo.`}
              </InfoText>
            </CardContent>
          </InsightCard>
        </Grid> */}

        {/* INDICADOR DE SALUD DE REGLAS */}
        {/* <Grid item xs={12} md={6} lg={4}>
          <InsightCard variant={metrics.riskIndicators.overallHealth}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <FontAwesomeIcon
                  icon={faShieldCheck}
                  style={{ color: "#07ff72", fontSize: "20px" }}
                />
                <Typography variant="h6" color="#ffffff" fontWeight={600}>
                  Salud de Reglas
                </Typography>
              </Box>

              <Box display="flex" flexDirection="column" gap={2}>
                <Box>
                  <Typography
                    variant="caption"
                    color="rgba(255, 255, 255, 0.6)"
                    display="block"
                    mb={0.5}
                  >
                    Estado General
                  </Typography>
                  <Typography
                    variant="h5"
                    fontWeight={700}
                    color={
                      metrics.riskIndicators.overallHealth === "healthy"
                        ? "#07ff72"
                        : metrics.riskIndicators.overallHealth === "caution"
                        ? "#ffc107"
                        : "#f44336"
                    }
                  >
                    {metrics.riskIndicators.overallHealth === "healthy" && "Saludable"}
                    {metrics.riskIndicators.overallHealth === "caution" && "Precaución"}
                    {metrics.riskIndicators.overallHealth === "warning" && "Alerta"}
                  </Typography>
                </Box>

                <Box>
                  <Typography
                    variant="caption"
                    color="rgba(255, 255, 255, 0.6)"
                    display="block"
                    mb={0.5}
                  >
                    Pérdida Diaria
                  </Typography>
                  <Typography
                    variant="body1"
                    fontWeight={600}
                    color={
                      metrics.riskIndicators.dailyLossHealth === "healthy"
                        ? "#07ff72"
                        : metrics.riskIndicators.dailyLossHealth === "caution"
                        ? "#ffc107"
                        : "#f44336"
                    }
                  >
                    {metrics.riskIndicators.dailyLossHealth === "healthy" && "OK"}
                    {metrics.riskIndicators.dailyLossHealth === "caution" && "Atención"}
                    {metrics.riskIndicators.dailyLossHealth === "warning" && "Crítico"}
                  </Typography>
                </Box>

                <Box>
                  <Typography
                    variant="caption"
                    color="rgba(255, 255, 255, 0.6)"
                    display="block"
                    mb={0.5}
                  >
                    DrawDown
                  </Typography>
                  <Typography
                    variant="body1"
                    fontWeight={600}
                    color={
                      metrics.riskIndicators.drawdownHealth === "healthy"
                        ? "#07ff72"
                        : metrics.riskIndicators.drawdownHealth === "caution"
                        ? "#ffc107"
                        : "#f44336"
                    }
                  >
                    {metrics.riskIndicators.drawdownHealth === "healthy" && "OK"}
                    {metrics.riskIndicators.drawdownHealth === "caution" && "Atención"}
                    {metrics.riskIndicators.drawdownHealth === "warning" && "Crítico"}
                  </Typography>
                </Box>
              </Box>

              <InfoText>
                Indicador general del cumplimiento de reglas críticas de pérdida.
              </InfoText>
            </CardContent>
          </InsightCard>
        </Grid> */}

        {/* DIVERSIFICACIÓN DE SÍMBOLOS */}
        {/* <Grid item xs={12} md={6} lg={4}>
          <InsightCard>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <FontAwesomeIcon
                  icon={faChartPie}
                  style={{ color: "#07ff72", fontSize: "20px" }}
                />
                <Typography variant="h6" color="#ffffff" fontWeight={600}>
                  Diversificación
                </Typography>
              </Box>

              {metrics.symbolDiversification.length > 0 ? (
                <Box height={220}>
                  <ReactApexChart
                    options={diversificationChartOptions}
                    series={diversificationSeries}
                    type="donut"
                    height={220}
                  />
                </Box>
              ) : (
                <Typography color="rgba(255, 255, 255, 0.5)" textAlign="center">
                  No hay datos suficientes
                </Typography>
              )}

              <InfoText>
                Distribución de operaciones por categoría de símbolos.
              </InfoText>
            </CardContent>
          </InsightCard>
        </Grid> */}

        {/* PATRONES TEMPORALES */}
        {/* <Grid item xs={12} md={12} lg={4}>
          <InsightCard>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <FontAwesomeIcon
                  icon={faClock}
                  style={{ color: "#07ff72", fontSize: "20px" }}
                />
                <Typography variant="h6" color="#ffffff" fontWeight={600}>
                  Patrones Temporales
                </Typography>
              </Box>

              <Box height={220}>
                <ReactApexChart
                  options={timeDistributionChartOptions}
                  series={timeDistributionSeries}
                  type="polarArea"
                  height={220}
                />
              </Box>

              <InfoText>
                Distribución de operaciones a lo largo del día.
              </InfoText>
            </CardContent>
          </InsightCard>
        </Grid> */}

        {/* REGLAS DE CONSISTENCIA - Solo para phase 3 */}
        {dataAccount.phase === 3 && metrics.consistencyRules && (
          <>
            {/* Título de sección para Reglas de Consistencia */}
            <Grid item xs={12}>
              <SectionTitle variant="h6" sx={{ mt: 2 }}>
                <FontAwesomeIcon
                  icon={faLightbulb}
                  style={{ color: "#07ff72" }}
                />
                Reglas de Consistencia
              </SectionTitle>
            </Grid>

            {/* CONSISTENCIA DE LOTAJE */}
            <Grid item xs={12} md={6} lg={6}>
              <InsightCard
                variant={
                  metrics.consistencyRules.lotSizeConsistency.status ===
                  "violation"
                    ? "error"
                    : metrics.consistencyRules.lotSizeConsistency.status ===
                        "warning"
                      ? "warning"
                      : "success"
                }
              >
                <CardContent>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <FontAwesomeIcon
                      icon={faScaleBalanced}
                      style={{ color: "#07ff72", fontSize: "20px" }}
                    />
                    <Typography variant="h6" color="#ffffff" fontWeight={600}>
                      Consistencia de Lotaje
                    </Typography>
                  </Box>

                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    gap={2}
                    mb={2}
                  >
                    {/* Gauge visual circular */}
                    <Box
                      sx={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                        background:
                          metrics.consistencyRules.lotSizeConsistency.status ===
                          "violation"
                            ? "conic-gradient(#f44336 0deg 360deg, rgba(255, 255, 255, 0.1) 360deg)"
                            : metrics.consistencyRules.lotSizeConsistency
                                  .status === "warning"
                              ? "conic-gradient(#ffc107 0deg 270deg, rgba(255, 255, 255, 0.1) 270deg)"
                              : "conic-gradient(#07ff72 0deg 360deg, rgba(255, 255, 255, 0.1) 360deg)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          width: "90px",
                          height: "90px",
                          borderRadius: "50%",
                          background: "#122034",
                        },
                      }}
                    >
                      <Typography
                        variant="h5"
                        fontWeight={700}
                        color={
                          metrics.consistencyRules.lotSizeConsistency.status ===
                          "violation"
                            ? "#f44336"
                            : metrics.consistencyRules.lotSizeConsistency
                                  .status === "warning"
                              ? "#ffc107"
                              : "#07ff72"
                        }
                        zIndex={1}
                      >
                        {metrics.consistencyRules.lotSizeConsistency.status ===
                        "violation"
                          ? "Violación"
                          : metrics.consistencyRules.lotSizeConsistency
                                .status === "warning"
                            ? "Cerca"
                            : "OK"}
                      </Typography>
                    </Box>

                    <Box textAlign="center">
                      <Typography
                        variant="body2"
                        color="rgba(255, 255, 255, 0.6)"
                        mb={0.5}
                      >
                        Símbolos Evaluados
                      </Typography>
                      <Typography variant="h4" color="#07ff72" fontWeight={700}>
                        {
                          metrics.consistencyRules.lotSizeConsistency
                            .symbolsEvaluated
                        }
                      </Typography>
                    </Box>
                  </Box>

                  <Box display="flex" justifyContent="center" mb={1}>
                    <StatusBadge
                      status={
                        metrics.consistencyRules.lotSizeConsistency.compliant
                          ? "compliant"
                          : "violation"
                      }
                    >
                      <FontAwesomeIcon
                        icon={
                          metrics.consistencyRules.lotSizeConsistency.compliant
                            ? faCheckCircle
                            : faTimesCircle
                        }
                      />
                      {metrics.consistencyRules.lotSizeConsistency.compliant
                        ? "Cumple"
                        : "No Cumple"}
                    </StatusBadge>
                  </Box>

                  <InfoText>
                    Mantén un tamaño de posición consistente para cada símbolo.
                    El lotaje máximo no debe exceder 3x el promedio.
                  </InfoText>
                </CardContent>
              </InsightCard>
            </Grid>

            {/* DISTRIBUCIÓN DE GANANCIAS */}
            <Grid item xs={12} md={6} lg={6}>
              <InsightCard
                variant={
                  metrics.consistencyRules.profitDistribution.status ===
                  "violation"
                    ? "error"
                    : metrics.consistencyRules.profitDistribution.status ===
                        "warning"
                      ? "warning"
                      : "success"
                }
              >
                <CardContent>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <FontAwesomeIcon
                      icon={faChartPie}
                      style={{ color: "#07ff72", fontSize: "20px" }}
                    />
                    <Typography variant="h6" color="#ffffff" fontWeight={600}>
                      Distribución de Ganancias
                    </Typography>
                  </Box>

                  <Box display="flex" flexDirection="column" gap={2} mb={2}>
                    {/* Top 3 días */}
                    <Box>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        mb={0.5}
                      >
                        <Typography
                          variant="body2"
                          color="rgba(255, 255, 255, 0.7)"
                        >
                          Top 3 Días
                        </Typography>
                        <Typography
                          variant="body2"
                          fontWeight={700}
                          color={
                            metrics.consistencyRules.profitDistribution
                              .top3Percentage > 50
                              ? "#f44336"
                              : metrics.consistencyRules.profitDistribution
                                    .top3Percentage > 45
                                ? "#ffc107"
                                : "#07ff72"
                          }
                        >
                          {Number(
                            metrics?.consistencyRules?.profitDistribution
                              ?.top3Percentage ?? 0,
                          ).toFixed(1)}
                          %
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          width: "100%",
                          height: "8px",
                          background: "rgba(255, 255, 255, 0.1)",
                          borderRadius: "4px",
                          overflow: "hidden",
                          position: "relative",
                        }}
                      >
                        <Box
                          sx={{
                            width: `${Math.min(metrics.consistencyRules.profitDistribution.top3Percentage, 100)}%`,
                            height: "100%",
                            background:
                              metrics.consistencyRules.profitDistribution
                                .top3Percentage > 50
                                ? "#f44336"
                                : metrics.consistencyRules.profitDistribution
                                      .top3Percentage > 45
                                  ? "#ffc107"
                                  : "#07ff72",
                            transition: "width 0.5s ease",
                          }}
                        />
                        {/* Línea de límite al 50% */}
                        <Box
                          sx={{
                            position: "absolute",
                            left: "50%",
                            top: 0,
                            bottom: 0,
                            width: "2px",
                            background: "rgba(255, 255, 255, 0.4)",
                          }}
                        />
                      </Box>
                      <Typography
                        variant="caption"
                        color="rgba(255, 255, 255, 0.5)"
                        display="block"
                        mt={0.5}
                      >
                        Límite: 50%
                      </Typography>
                    </Box>

                    {/* Mejor día */}
                    <Box>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        mb={0.5}
                      >
                        <Typography
                          variant="body2"
                          color="rgba(255, 255, 255, 0.7)"
                        >
                          Mejor Día
                        </Typography>
                        <Typography
                          variant="body2"
                          fontWeight={700}
                          color={
                            metrics.consistencyRules.profitDistribution
                              .bestDayPercentage > 35
                              ? "#f44336"
                              : metrics.consistencyRules.profitDistribution
                                    .bestDayPercentage > 30
                                ? "#ffc107"
                                : "#07ff72"
                          }
                        >
                          {Number(
                            metrics?.consistencyRules?.profitDistribution
                              ?.bestDayPercentage ?? 0,
                          ).toFixed(1)}
                          %
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          width: "100%",
                          height: "8px",
                          background: "rgba(255, 255, 255, 0.1)",
                          borderRadius: "4px",
                          overflow: "hidden",
                          position: "relative",
                        }}
                      >
                        <Box
                          sx={{
                            width: `${Math.min(metrics.consistencyRules.profitDistribution.bestDayPercentage, 100)}%`,
                            height: "100%",
                            background:
                              metrics.consistencyRules.profitDistribution
                                .bestDayPercentage > 35
                                ? "#f44336"
                                : metrics.consistencyRules.profitDistribution
                                      .bestDayPercentage > 30
                                  ? "#ffc107"
                                  : "#07ff72",
                            transition: "width 0.5s ease",
                          }}
                        />
                        {/* Línea de límite al 35% */}
                        <Box
                          sx={{
                            position: "absolute",
                            left: "35%",
                            top: 0,
                            bottom: 0,
                            width: "2px",
                            background: "rgba(255, 255, 255, 0.4)",
                          }}
                        />
                      </Box>
                      <Typography
                        variant="caption"
                        color="rgba(255, 255, 255, 0.5)"
                        display="block"
                        mt={0.5}
                      >
                        Límite: 35%
                      </Typography>
                    </Box>
                  </Box>

                  <Box display="flex" justifyContent="center" mb={1}>
                    <StatusBadge
                      status={
                        metrics.consistencyRules.profitDistribution.compliant
                          ? "compliant"
                          : "violation"
                      }
                    >
                      <FontAwesomeIcon
                        icon={
                          metrics.consistencyRules.profitDistribution.compliant
                            ? faCheckCircle
                            : faTimesCircle
                        }
                      />
                      {metrics.consistencyRules.profitDistribution.compliant
                        ? "Cumple"
                        : "No Cumple"}
                    </StatusBadge>
                  </Box>

                  <InfoText>
                    Las ganancias deben estar distribuidas. El top 3 días no
                    debe superar el 50% y el mejor día no debe superar el 35%.
                  </InfoText>
                </CardContent>
              </InsightCard>
            </Grid>

            {/* RELACIÓN DRAWDOWN/PROFIT */}
            <Grid item xs={12} md={6} lg={4}>
              <InsightCard
                variant={
                  metrics.consistencyRules.drawdownProfitRatio.status ===
                  "violation"
                    ? "error"
                    : metrics.consistencyRules.drawdownProfitRatio.status ===
                        "warning"
                      ? "warning"
                      : "success"
                }
              >
                <CardContent>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <FontAwesomeIcon
                      icon={faArrowTrendDown}
                      style={{ color: "#07ff72", fontSize: "20px" }}
                    />
                    <Typography variant="h6" color="#ffffff" fontWeight={600}>
                      Eficiencia de Riesgo
                    </Typography>
                  </Box>

                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    gap={2}
                    mb={2}
                  >
                    {/* Medidor de ratio */}
                    <Box
                      sx={{
                        width: "140px",
                        height: "140px",
                        borderRadius: "50%",
                        background:
                          metrics.consistencyRules.drawdownProfitRatio
                            .status === "violation"
                            ? "conic-gradient(#f44336 0deg 360deg, rgba(255, 255, 255, 0.1) 360deg)"
                            : metrics.consistencyRules.drawdownProfitRatio
                                  .status === "warning"
                              ? `conic-gradient(#ffc107 0deg ${Math.min(metrics.consistencyRules.drawdownProfitRatio.ratio * 3.6, 360)}deg, rgba(255, 255, 255, 0.1) ${Math.min(metrics.consistencyRules.drawdownProfitRatio.ratio * 3.6, 360)}deg)`
                              : `conic-gradient(#07ff72 0deg ${Math.min(metrics.consistencyRules.drawdownProfitRatio.ratio * 3.6, 360)}deg, rgba(255, 255, 255, 0.1) ${Math.min(metrics.consistencyRules.drawdownProfitRatio.ratio * 3.6, 360)}deg)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          width: "110px",
                          height: "110px",
                          borderRadius: "50%",
                          background: "#122034",
                        },
                      }}
                    >
                      <Box textAlign="center" zIndex={1}>
                        <Typography
                          variant="h4"
                          fontWeight={700}
                          color={
                            metrics.consistencyRules.drawdownProfitRatio
                              .status === "violation"
                              ? "#f44336"
                              : metrics.consistencyRules.drawdownProfitRatio
                                    .status === "warning"
                                ? "#ffc107"
                                : "#07ff72"
                          }
                        >
                          {Number(
                            metrics?.consistencyRules?.drawdownProfitRatio
                              ?.ratio ?? 0,
                          ).toFixed(1)}
                          %
                        </Typography>
                        <Typography
                          variant="caption"
                          color="rgba(255, 255, 255, 0.6)"
                          display="block"
                        >
                          Ratio DD/Profit
                        </Typography>
                      </Box>
                    </Box>

                    <Box textAlign="center" width="100%">
                      <Typography
                        variant="caption"
                        color="rgba(255, 255, 255, 0.5)"
                        mb={0.5}
                      >
                        Límite Máximo
                      </Typography>
                      <Typography variant="h5" color="#ffc107" fontWeight={700}>
                        50%
                      </Typography>
                    </Box>
                  </Box>

                  <Box display="flex" justifyContent="center" mb={1}>
                    <StatusBadge
                      status={
                        metrics.consistencyRules.drawdownProfitRatio.compliant
                          ? "compliant"
                          : "violation"
                      }
                    >
                      <FontAwesomeIcon
                        icon={
                          metrics.consistencyRules.drawdownProfitRatio.compliant
                            ? faCheckCircle
                            : faTimesCircle
                        }
                      />
                      {metrics.consistencyRules.drawdownProfitRatio.compliant
                        ? "Cumple"
                        : "No Cumple"}
                    </StatusBadge>
                  </Box>

                  <InfoText>
                    Mide la eficiencia del riesgo asumido. El drawdown máximo no
                    debe superar el 50% de tus ganancias totales.
                  </InfoText>
                </CardContent>
              </InsightCard>
            </Grid>

            {/* CONSISTENCIA TEMPORAL */}
            <Grid item xs={12} md={6} lg={4}>
              <InsightCard
                variant={
                  metrics.consistencyRules.temporalConsistency.status ===
                  "violation"
                    ? "error"
                    : metrics.consistencyRules.temporalConsistency.status ===
                        "warning"
                      ? "warning"
                      : "success"
                }
              >
                <CardContent>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <FontAwesomeIcon
                      icon={faCalendarCheck}
                      style={{ color: "#07ff72", fontSize: "20px" }}
                    />
                    <Typography variant="h6" color="#ffffff" fontWeight={600}>
                      Consistencia Temporal
                    </Typography>
                  </Box>

                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    gap={2}
                    mb={2}
                  >
                    {/* Contador visual de días */}
                    <Box
                      sx={{
                        width: "160px",
                        height: "160px",
                        borderRadius: "50%",
                        background:
                          metrics.consistencyRules.temporalConsistency
                            .status === "violation"
                            ? "conic-gradient(#f44336 0deg 180deg, rgba(255, 255, 255, 0.1) 180deg)"
                            : metrics.consistencyRules.temporalConsistency
                                  .status === "warning"
                              ? `conic-gradient(#ffc107 0deg ${(metrics.consistencyRules.temporalConsistency.positiveDays / metrics.consistencyRules.temporalConsistency.totalDays) * 360}deg, rgba(255, 255, 255, 0.1) ${(metrics.consistencyRules.temporalConsistency.positiveDays / metrics.consistencyRules.temporalConsistency.totalDays) * 360}deg)`
                              : `conic-gradient(#07ff72 0deg ${(metrics.consistencyRules.temporalConsistency.positiveDays / metrics.consistencyRules.temporalConsistency.totalDays) * 360}deg, rgba(255, 255, 255, 0.1) ${(metrics.consistencyRules.temporalConsistency.positiveDays / metrics.consistencyRules.temporalConsistency.totalDays) * 360}deg)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          width: "130px",
                          height: "130px",
                          borderRadius: "50%",
                          background: "#122034",
                        },
                      }}
                    >
                      <Box textAlign="center" zIndex={1}>
                        <Typography
                          variant="h3"
                          fontWeight={700}
                          color={
                            metrics.consistencyRules.temporalConsistency
                              .status === "violation"
                              ? "#f44336"
                              : metrics.consistencyRules.temporalConsistency
                                    .status === "warning"
                                ? "#ffc107"
                                : "#07ff72"
                          }
                        >
                          {
                            metrics.consistencyRules.temporalConsistency
                              .positiveDays
                          }
                        </Typography>
                        <Typography
                          variant="caption"
                          color="rgba(255, 255, 255, 0.6)"
                          display="block"
                        >
                          Días Positivos
                        </Typography>
                      </Box>
                    </Box>

                    {/* Información de requisito */}
                    <Box
                      display="flex"
                      gap={3}
                      width="100%"
                      justifyContent="center"
                    >
                      <Box textAlign="center">
                        <Typography
                          variant="caption"
                          color="rgba(255, 255, 255, 0.5)"
                        >
                          Días Operados
                        </Typography>
                        <Typography
                          variant="h6"
                          color="#ffffff"
                          fontWeight={700}
                        >
                          {
                            metrics.consistencyRules.temporalConsistency
                              .totalDays
                          }
                        </Typography>
                      </Box>
                      <Box textAlign="center">
                        <Typography
                          variant="caption"
                          color="rgba(255, 255, 255, 0.5)"
                        >
                          Requeridos
                        </Typography>
                        <Typography
                          variant="h6"
                          color="#ffc107"
                          fontWeight={700}
                        >
                          {
                            metrics.consistencyRules.temporalConsistency
                              .requiredPositiveDays
                          }
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Box display="flex" justifyContent="center" mb={1}>
                    <StatusBadge
                      status={
                        metrics.consistencyRules.temporalConsistency.compliant
                          ? "compliant"
                          : "violation"
                      }
                    >
                      <FontAwesomeIcon
                        icon={
                          metrics.consistencyRules.temporalConsistency.compliant
                            ? faCheckCircle
                            : faTimesCircle
                        }
                      />
                      {metrics.consistencyRules.temporalConsistency.compliant
                        ? "Cumple"
                        : "No Cumple"}
                    </StatusBadge>
                  </Box>

                  <InfoText>
                    Debes tener capacidad de generar días positivos de forma
                    regular. Mínimo: MAX(5 días, 40% de días operados).
                  </InfoText>
                </CardContent>
              </InsightCard>
            </Grid>

            {/* GESTIÓN DE RIESGO */}
            <Grid item xs={12} md={6} lg={4}>
              <InsightCard
                variant={
                  metrics.consistencyRules.riskManagement.status === "violation"
                    ? "error"
                    : metrics.consistencyRules.riskManagement.status ===
                        "warning"
                      ? "warning"
                      : "success"
                }
              >
                <CardContent>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <FontAwesomeIcon
                      icon={faShield}
                      style={{ color: "#07ff72", fontSize: "20px" }}
                    />
                    <Typography variant="h6" color="#ffffff" fontWeight={600}>
                      Gestión de Riesgo
                    </Typography>
                  </Box>

                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    gap={2}
                    mb={2}
                  >
                    {/* Medidor de ratio de riesgo */}
                    <Box
                      sx={{
                        width: "150px",
                        height: "150px",
                        borderRadius: "50%",
                        background:
                          metrics.consistencyRules.riskManagement.status ===
                          "violation"
                            ? "conic-gradient(#f44336 0deg 360deg, rgba(255, 255, 255, 0.1) 360deg)"
                            : metrics.consistencyRules.riskManagement.status ===
                                "warning"
                              ? `conic-gradient(#ffc107 0deg ${Math.min((metrics.consistencyRules.riskManagement.ratio / 3) * 360, 360)}deg, rgba(255, 255, 255, 0.1) ${Math.min((metrics.consistencyRules.riskManagement.ratio / 3) * 360, 360)}deg)`
                              : `conic-gradient(#07ff72 0deg ${Math.min((metrics.consistencyRules.riskManagement.ratio / 3) * 360, 360)}deg, rgba(255, 255, 255, 0.1) ${Math.min((metrics.consistencyRules.riskManagement.ratio / 3) * 360, 360)}deg)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          width: "120px",
                          height: "120px",
                          borderRadius: "50%",
                          background: "#122034",
                        },
                      }}
                    >
                      <Box textAlign="center" zIndex={1}>
                        <Typography
                          variant="h3"
                          fontWeight={700}
                          color={
                            metrics.consistencyRules.riskManagement.status ===
                            "violation"
                              ? "#f44336"
                              : metrics.consistencyRules.riskManagement
                                    .status === "warning"
                                ? "#ffc107"
                                : "#07ff72"
                          }
                        >
                          {Number(
                            metrics?.consistencyRules?.riskManagement?.ratio ??
                              0,
                          ).toFixed(2)}
                          x
                        </Typography>
                        <Typography
                          variant="caption"
                          color="rgba(255, 255, 255, 0.6)"
                          display="block"
                        >
                          Ratio Riesgo
                        </Typography>
                      </Box>
                    </Box>

                    {/* Información detallada */}
                    <Box
                      display="flex"
                      flexDirection="column"
                      gap={1}
                      width="100%"
                    >
                      <Box display="flex" justifyContent="space-between">
                        <Typography
                          variant="caption"
                          color="rgba(255, 255, 255, 0.6)"
                        >
                          Riesgo Máximo
                        </Typography>
                        <Typography
                          variant="body2"
                          color="#f44336"
                          fontWeight={600}
                        >
                          {formatter.format(
                            metrics.consistencyRules.riskManagement.maxRisk,
                          )}
                        </Typography>
                      </Box>
                      <Box display="flex" justifyContent="space-between">
                        <Typography
                          variant="caption"
                          color="rgba(255, 255, 255, 0.6)"
                        >
                          Riesgo Promedio
                        </Typography>
                        <Typography
                          variant="body2"
                          color="#07ff72"
                          fontWeight={600}
                        >
                          {formatter.format(
                            metrics.consistencyRules.riskManagement.avgRisk,
                          )}
                        </Typography>
                      </Box>
                    </Box>

                    <Box textAlign="center" width="100%">
                      <Typography
                        variant="caption"
                        color="rgba(255, 255, 255, 0.5)"
                        mb={0.5}
                      >
                        Límite Máximo
                      </Typography>
                      <Typography variant="h5" color="#ffc107" fontWeight={700}>
                        3.0x
                      </Typography>
                    </Box>
                  </Box>

                  <Box display="flex" justifyContent="center" mb={1}>
                    <StatusBadge
                      status={
                        metrics.consistencyRules.riskManagement.compliant
                          ? "compliant"
                          : "violation"
                      }
                    >
                      <FontAwesomeIcon
                        icon={
                          metrics.consistencyRules.riskManagement.compliant
                            ? faCheckCircle
                            : faTimesCircle
                        }
                      />
                      {metrics.consistencyRules.riskManagement.compliant
                        ? "Cumple"
                        : "No Cumple"}
                    </StatusBadge>
                  </Box>

                  <InfoText>
                    Mantén riesgo consistente. La pérdida máxima individual no
                    debe exceder 3x el promedio de tus pérdidas.
                  </InfoText>
                </CardContent>
              </InsightCard>
            </Grid>
          </>
        )}
      </Grid>
    </InsightsContainer>
  );
};

export default RulesInsights;
