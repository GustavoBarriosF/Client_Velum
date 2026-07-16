import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  ButtonGroup,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  getProfitByDayData,
  getProfitByMonthData,
  getProfitByWeekData,
} from "@/utils/helpFunction";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faCalendarDay, faCalendarWeek, faChartArea } from "@fortawesome/free-solid-svg-icons";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

// Styled Components con nueva paleta de colores
const ChartCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "16px",
  height: "100%",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 4px 16px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
  `,
  position: "relative",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5b 50%, 
      #07ff72 100%)`,
    borderRadius: "16px 16px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const CardHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 2, 1, 2),
  borderBottom: "1px solid rgba(7, 255, 114, 0.1)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: theme.spacing(2),
}));

const CardTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.25rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",
}));

const TimeFrameButtons = styled(ButtonGroup)(({ theme }) => ({
  "& .MuiButton-root": {
    color: "#ffffff",
    borderColor: "rgba(7, 255, 114, 0.3)",
    backgroundColor: "transparent",
    fontWeight: 500,
    fontSize: "0.875rem",
    textTransform: "none",
    padding: theme.spacing(0.5, 1.5),
    minWidth: "auto",
    transition: "all 0.3s ease",

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.1)",
      borderColor: "rgba(7, 255, 114, 0.5)",
      color: "#07ff72",
    },

    "&.active": {
      backgroundColor: "rgba(7, 255, 114, 0.2)",
      color: "#07ff72",
      borderColor: "#07ff72",
      fontWeight: 600,
      boxShadow: "0 2px 8px rgba(7, 255, 114, 0.2)",
    },
  },
}));

const ChartContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  height: "400px",
  position: "relative",

  "& .apexcharts-canvas": {
    background: "transparent !important",
  },

  "& .apexcharts-grid": {
    borderColor: "rgba(7, 255, 114, 0.1) !important",
  },

  "& .apexcharts-text": {
    fill: "#ffffff !important",
  },

  "& .apexcharts-tooltip": {
    backgroundColor: "rgba(18, 32, 52, 0.95) !important",
    border: "1px solid rgba(7, 255, 114, 0.3) !important",
    color: "#ffffff !important",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.3) !important",
  },

  "& .apexcharts-tooltip-title": {
    backgroundColor: "rgba(7, 255, 114, 0.1) !important",
    borderBottom: "1px solid rgba(7, 255, 114, 0.3) !important",
    color: "#07ff72 !important",
  },
}));

const EmptyState = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "300px",
  color: "#ffffff",
  opacity: 0.7,
  gap: theme.spacing(2),
}));

const ProfitChart = ({ orders }) => {
  const [timeFrame, setTimeFrame] = useState("Día");
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState([]);

  const timeFrameButtons = [
    { key: "Día", label: "Día", icon: faCalendarDay },
    { key: "Semana", label: "Semana", icon: faCalendarWeek },
    { key: "Mes", label: "Mes", icon: faCalendar },
  ];

  const getChartOptions = () => ({
    chart: {
      id: "profit-chart",
      type: "area",
      background: "transparent",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    theme: {
      mode: "dark",
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 3,
      colors: ["#07ff72"],
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 90, 100],
        colorStops: [
          {
            offset: 0,
            color: "#07ff72",
            opacity: 0.4,
          },
          {
            offset: 100,
            color: "#05cc5b",
            opacity: 0.1,
          },
        ],
      },
    },
    grid: {
      borderColor: "rgba(7, 255, 114, 0.1)",
      strokeDashArray: 3,
    },
    xaxis: {
      categories,
      labels: {
        style: {
          colors: "#ffffff",
          fontSize: "12px",
        },
      },
      axisBorder: {
        color: "rgba(7, 255, 114, 0.2)",
      },
      axisTicks: {
        color: "rgba(7, 255, 114, 0.2)",
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#ffffff",
          fontSize: "12px",
        },
        formatter: (value) => {
          return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          }).format(value);
        },
      },
    },
    tooltip: {
      theme: "dark",
      style: {
        fontSize: "12px",
        fontFamily: "inherit",
      },
      y: {
        formatter: (value) => {
          return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
          }).format(value);
        },
      },
    },
    markers: {
      size: 4,
      colors: ["#07ff72"],
      strokeWidth: 2,
      strokeColors: "#122034",
      hover: {
        size: 6,
        sizeOffset: 2,
      },
    },
  });

  const series = [
    {
      name: "Profit",
      data,
      color: "#07ff72",
    },
  ];

  useEffect(() => {
    const closedOrders = orders.filter((orden) => orden.status === "close");
    const result = getProfitByDayData(closedOrders);
    if (result) {
      setCategories(result.labels || []);
      setData(result.dataBalance || []);
    }
  }, [orders]);

  const handleTimeFrameChange = (newTimeFrame) => {
    setTimeFrame(newTimeFrame);
    const closedOrders = orders.filter((orden) => orden.status === "close");

    let result;
    switch (newTimeFrame) {
      case "Día":
        result = getProfitByDayData(closedOrders);
        break;
      case "Semana":
        result = getProfitByWeekData(closedOrders);
        break;
      case "Mes":
        result = getProfitByMonthData(closedOrders);
        break;
      default:
        result = getProfitByDayData(closedOrders);
    }

    if (result) {
      setCategories(result.labels || []);
      setData(result.dataBalance || []);
    }
  };

  const hasData = data && data.length > 0;

  return (
    <ChartCard>
      <CardHeader>
        <CardTitle variant="h6">
          <FontAwesomeIcon icon={faChartArea} />
          Profit por {timeFrame}
        </CardTitle>

        <TimeFrameButtons variant="outlined" size="small">
          {timeFrameButtons.map((button) => (
            <Button
              key={button.key}
              className={timeFrame === button.key ? "active" : ""}
              onClick={() => handleTimeFrameChange(button.key)}
              startIcon={
                <FontAwesomeIcon
                  icon={button.icon}
                  style={{ fontSize: "12px" }}
                />
              }
            >
              {button.label}
            </Button>
          ))}
        </TimeFrameButtons>
      </CardHeader>

      <CardContent
        sx={{ padding: "0 !important", height: "calc(100% - 80px)" }}
      >
        {hasData ? (
          <ChartContainer>
            <Chart
              options={getChartOptions()}
              series={series}
              type="area"
              height="130%"
            />
          </ChartContainer>
        ) : (
          <EmptyState>
            <FontAwesomeIcon
              icon={faChartArea}
              style={{ fontSize: "48px", color: "#07ff72", opacity: 0.5 }}
            />
            <Typography variant="h6" sx={{ color: "#ffffff", opacity: 0.7 }}>
              Sin datos de profit
            </Typography>
            <Typography variant="body2" sx={{ color: "#ffffff", opacity: 0.5 }}>
              Los datos aparecerán cuando tengas operaciones cerradas
            </Typography>
          </EmptyState>
        )}
      </CardContent>
    </ChartCard>
  );
};

export default ProfitChart;
