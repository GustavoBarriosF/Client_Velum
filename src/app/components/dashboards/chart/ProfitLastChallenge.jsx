"use client";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
import { useTheme } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { Box, Typography, Skeleton, Chip, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import ParentCard from "@/app/components/shared/ParentCard";

// Styled Components Premium con paleta Veltrix Funding
const ChartContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  borderRadius: "14px",
  background: "rgba(18, 32, 52, 0.7)",
  backdropFilter: "blur(25px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  overflow: "hidden",
  transition: "all 0.4s ease",
  boxShadow: `
    0 8px 32px rgba(7, 255, 114, 0.1),
    0 3px 16px rgba(4, 204, 90, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.8)
  `,
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #04cc5a 25%,
      #07ff72 50%, 
      #04cc5a 75%,
      #07ff72 100%)`,
    opacity: 0.8,
  },
  "&:hover": {
    transform: "translateY(-3px)",
    boxShadow: `
      0 15px 45px rgba(7, 255, 114, 0.15),
      0 6px 22px rgba(4, 204, 90, 0.08),
      inset 0 1px 0 rgba(255, 255, 255, 0.9)
    `,
    "&::before": {
      opacity: 1,
      background: `linear-gradient(90deg, 
        #07ff72 0%, 
        #04cc5a 25%,
        #07ff72 50%, 
        #04cc5a 75%,
        #07ff72 100%)`,
      height: "4px",
    },
  },
}));

const ChartHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2.5, 2.5, 0.75, 2.5),
  borderBottom: "1px solid rgba(7, 255, 114, 0.1)",
  background: "rgba(7, 255, 114, 0.03)",
}));

const ChartTitle = styled(Typography)(({ theme }) => ({
  background: "rgba(255, 255, 255, 0.8)",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.15rem",
  marginBottom: theme.spacing(0.75),
  textAlign: "center",
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(0.75),
}));

const SkeletonChart = styled(Box)(({ theme }) => ({
  background: `linear-gradient(90deg, 
    rgba(7, 255, 114, 0.08) 25%, 
    rgba(7, 255, 114, 0.15) 50%, 
    rgba(7, 255, 114, 0.08) 75%)`,
  backgroundSize: "200% 100%",
  animation: "shimmer 1.5s infinite",
  borderRadius: "10px",
  width: "100%",
  height: "250px",
  margin: "16px 0",
  "@keyframes shimmer": {
    "0%": { backgroundPosition: "-200% 0" },
    "100%": { backgroundPosition: "200% 0" },
  },
}));

const StatsContainer = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
  gap: theme.spacing(1.5),
  padding: theme.spacing(1.5, 2.5, 2.5, 2.5),
  background: "rgba(7, 255, 114, 0.02)",
}));

const StatCard = styled(Box)(({ theme, variant = "default" }) => {
  const variantStyles = {
    profit: {
      background:
        "linear-gradient(135deg, rgba(46, 125, 50, 0.1), rgba(76, 175, 80, 0.05))",
      border: "1px solid rgba(76, 175, 80, 0.2)",
      iconColor: "#4caf50",
    },
    loss: {
      background:
        "linear-gradient(135deg, rgba(211, 47, 47, 0.1), rgba(244, 67, 54, 0.05))",
      border: "1px solid rgba(244, 67, 54, 0.2)",
      iconColor: "#f44336",
    },
    neutral: {
      background:
        "linear-gradient(135deg, rgba(7, 255, 114, 0.1), rgba(4, 204, 90, 0.05))",
      border: "1px solid rgba(7, 255, 114, 0.2)",
      iconColor: "#07ff72",
    },
    default: {
      background:
        "linear-gradient(135deg, rgba(7, 255, 114, 0.08), rgba(4, 204, 90, 0.04))",
      border: "1px solid rgba(7, 255, 114, 0.15)",
      iconColor: "#07ff72",
    },
  };

  const styles = variantStyles[variant];

  return {
    background: styles.background,
    border: styles.border,
    borderRadius: "10px",
    padding: theme.spacing(1.5),
    textAlign: "center",
    transition: "all 0.3s ease",
    position: "relative",
    overflow: "hidden",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "1.5px",
      background: `linear-gradient(90deg, transparent, ${styles.iconColor}, transparent)`,
      opacity: 0,
      transition: "opacity 0.3s ease",
    },
    "&:hover": {
      transform: "translateY(-1.5px) scale(1.02)",
      boxShadow: `0 6px 20px ${styles.iconColor}15`,
      "&::before": {
        opacity: 1,
      },
    },
  };
});

const StatValue = styled(Typography)(({ theme, variant = "default" }) => {
  const colors = {
    profit: "linear-gradient(135deg, #4caf50, #2e7d32)",
    loss: "linear-gradient(135deg, #f44336, #d32f2f)",
    neutral: "linear-gradient(135deg, #07ff72, #04cc5a)",
    default: "linear-gradient(135deg, #07ff72, #04cc5a)",
  };

  return {
    fontSize: "1.25rem",
    fontWeight: 700,
    background: colors[variant],
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "3px",
  };
});

const StatLabel = styled(Typography)(({ theme }) => ({
  fontSize: "0.75rem",
  fontWeight: 600,
  color: "#ffffff",
  opacity: 0.7,
}));

const ProfitIndicator = styled(Chip)(({ theme, profit }) => ({
  background:
    profit >= 0
      ? `linear-gradient(135deg, #4caf50, #2e7d32)`
      : `linear-gradient(135deg, #f44336, #d32f2f)`,
  color: "white",
  fontWeight: 600,
  fontSize: "0.7rem",
  height: "24px",
  borderRadius: "12px",
  "& .MuiChip-label": {
    padding: "0 8px",
  },
  boxShadow:
    profit >= 0
      ? "0 3px 10px rgba(76, 175, 80, 0.3)"
      : "0 3px 10px rgba(244, 67, 54, 0.3)",
}));

export default function ProfitLastChallenge({ data, loading = false }) {
  const [dataGraph, setDataGraph] = useState({ categories: [], values: [] });
  const [profitStats, setProfitStats] = useState({
    totalProfit: 0,
    maxProfit: 0,
    minProfit: 0,
    avgProfit: 0,
    profitableDays: 0,
    totalDays: 0,
  });

  const separateLabelsAndValues = () => {
    const categories = [];
    const values = [];
    let totalProfit = 0;
    let maxProfit = -Infinity;
    let minProfit = Infinity;
    let profitableDays = 0;

    data?.forEach((item) => {
      const formattedDate = new Date(item.date).toLocaleDateString("es-ES", {
        month: "short",
        day: "numeric",
      });
      categories.push(formattedDate);
      const profit = parseFloat(item.totalProfit.toFixed(2));
      values.push(profit);
      totalProfit += profit;
      maxProfit = Math.max(maxProfit, profit);
      minProfit = Math.min(minProfit, profit);
      if (profit > 0) profitableDays++;
    });

    const avgProfit = data?.length > 0 ? totalProfit / data.length : 0;
    setProfitStats({
      totalProfit,
      maxProfit: maxProfit === -Infinity ? 0 : maxProfit,
      minProfit: minProfit === Infinity ? 0 : minProfit,
      avgProfit,
      profitableDays,
      totalDays: data?.length || 0,
    });

    return { categories, values };
  };

  useEffect(() => {
    if (data && data.length > 0) {
      setDataGraph(separateLabelsAndValues());
    }
  }, [data]);

  const optionsLineChart = {
    chart: {
      height: 280,
      type: "area",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#122034",
      toolbar: {
        show: true,
        tools: {
          download: true,
          selection: true,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: true,
          reset: true,
        },
      },
      animations: {
        enabled: true,
        easing: "easeinout",
        speed: 600,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 2.5,
      colors: ["#07ff72"],
    },
    xaxis: {
      type: "category",
      categories: dataGraph.categories,
      labels: {
        style: {
          colors: "#122034",
          fontSize: "11px",
          fontWeight: 500,
        },
        rotate: -45,
      },
      axisBorder: {
        show: true,
        color: "rgba(7, 255, 114, 0.3)",
      },
      axisTicks: {
        show: true,
        color: "rgba(7, 255, 114, 0.3)",
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#122034",
          fontSize: "11px",
          fontWeight: 500,
        },
        formatter: function (val) {
          return "$" + val.toFixed(2);
        },
      },
      axisBorder: {
        show: true,
        color: "rgba(7, 255, 114, 0.3)",
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        shadeIntensity: 0.7,
        gradientToColors: ["rgba(7, 255, 114, 0.1)"],
        inverseColors: false,
        opacityFrom: 0.7,
        opacityTo: 0.1,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: "#07ff72",
            opacity: 0.7,
          },
          {
            offset: 50,
            color: "#04cc5a",
            opacity: 0.4,
          },
          {
            offset: 100,
            color: "rgba(7, 255, 114, 0.1)",
            opacity: 0.1,
          },
        ],
      },
    },
    markers: {
      size: 5,
      colors: ["#07ff72"],
      strokeColors: "#fff",
      strokeWidth: 2,
      strokeOpacity: 0.9,
      fillOpacity: 1,
      hover: {
        size: 7,
        sizeOffset: 1.5,
      },
      discrete: dataGraph.values.map((value, index) => ({
        seriesIndex: 0,
        dataPointIndex: index,
        fillColor: value >= 0 ? "#4caf50" : "#f44336",
        strokeColor: "#fff",
        size: 6,
      })),
    },
    tooltip: {
      enabled: true,
      theme: "light",
      style: {
        fontSize: "12px",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      },
      x: {
        format: "dd MMM yyyy",
      },
      y: {
        formatter: function (val) {
          return "$" + val.toFixed(2);
        },
      },
      custom: function ({ series, seriesIndex, dataPointIndex, w }) {
        const value = series[seriesIndex][dataPointIndex];
        const date = w.globals.labels[dataPointIndex];
        const isProfit = value >= 0;

        return `
          <div style="padding: 12px; background: linear-gradient(135deg, ${
            isProfit ? "#4caf50" : "#f44336"
          }, ${
          isProfit ? "#2e7d32" : "#d32f2f"
        }); color: white; border-radius: 10px; font-weight: 600; min-width: 140px;">
            <div style="font-size: 12px; opacity: 0.9; margin-bottom: 5px;">${date}</div>
            <div style="font-size: 16px; font-weight: 700;">$${value.toFixed(
              2
            )}</div>
            <div style="font-size: 10px; opacity: 0.8; margin-top: 3px;">${
              isProfit ? "📈 Ganancia" : "📉 Pérdida"
            }</div>
          </div>
        `;
      },
    },
    grid: {
      show: true,
      borderColor: "rgba(7, 255, 114, 0.1)",
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    colors: ["#07ff72"],
  };

  const seriesLineChart = [
    {
      name: "Profit/Loss",
      data: dataGraph.values,
    },
  ];

  // Estado vacío cuando no hay datos
  const EmptyState = () => (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "280px",
        color: "#ffffff",
      }}
    >
      <Image
        src="/images/logos/VELTRIXIcono 500x500.png"
        alt="Veltrix Funding Logo"
        width={80}
        height={80}
        style={{ marginBottom: "16px", opacity: 0.7 }}
      />
      <Typography variant="body1" sx={{ color: "#ffffff", opacity: 0.8 }}>
        No hay datos
      </Typography>
    </Box>
  );

  if (loading) {
    return (
      <ChartContainer>
        <ChartHeader>
          <ChartTitle>Estadísticas de tu último desafío</ChartTitle>
        </ChartHeader>
        <Box p={2.5}>
          <SkeletonChart />
          <Grid container spacing={1.5}>
            {[1, 2, 3, 4].map((i) => (
              <Grid item xs={6} md={3} key={i}>
                <Skeleton
                  variant="rectangular"
                  height={70}
                  sx={{ borderRadius: 1.5 }}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </ChartContainer>
    );
  }

  if (!data || data.length === 0) {
    return (
      <ChartContainer>
        <ChartHeader>
          <ChartTitle>Estadísticas de tu último desafío</ChartTitle>
        </ChartHeader>
        <EmptyState />
      </ChartContainer>
    );
  }

  const successRate =
    profitStats.totalDays > 0
      ? (profitStats.profitableDays / profitStats.totalDays) * 100
      : 0;

  return (
    <ChartContainer>
      <ChartHeader>
        <ChartTitle>
          Estadísticas de tu último desafío
          <ProfitIndicator
            label={
              profitStats.totalProfit >= 0
                ? `+$${profitStats.totalProfit.toFixed(2)}`
                : `-$${Math.abs(profitStats.totalProfit).toFixed(2)}`
            }
            profit={profitStats.totalProfit}
            size="small"
          />
        </ChartTitle>
      </ChartHeader>

      <Box p={2.5}>
        <Chart
          options={optionsLineChart}
          series={seriesLineChart}
          type="area"
          height="200px"
          width="100%"
        />
      </Box>

      <StatsContainer>
        <StatCard variant={profitStats.totalProfit >= 0 ? "profit" : "loss"}>
          <StatValue variant={profitStats.totalProfit >= 0 ? "profit" : "loss"}>
            ${Math.abs(profitStats.totalProfit).toFixed(2)}
          </StatValue>
          <StatLabel>Profit Total</StatLabel>
        </StatCard>

        <StatCard variant={profitStats.maxProfit >= 0 ? "profit" : "loss"}>
          <StatValue variant={profitStats.maxProfit >= 0 ? "profit" : "loss"}>
            ${profitStats.maxProfit.toFixed(2)}
          </StatValue>
          <StatLabel>Mejor Día</StatLabel>
        </StatCard>

        <StatCard variant={profitStats.avgProfit >= 0 ? "profit" : "loss"}>
          <StatValue variant={profitStats.avgProfit >= 0 ? "profit" : "loss"}>
            ${profitStats.avgProfit.toFixed(2)}
          </StatValue>
          <StatLabel>Promedio Diario</StatLabel>
        </StatCard>

        <StatCard variant="neutral">
          <StatValue variant="neutral">{successRate.toFixed(1)}%</StatValue>
          <StatLabel>Tasa de Éxito</StatLabel>
        </StatCard>
      </StatsContainer>
    </ChartContainer>
  );
}
