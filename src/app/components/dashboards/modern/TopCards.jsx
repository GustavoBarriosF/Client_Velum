"use client";
import Image from "next/image";
import { Box, CardContent, Grid, Typography, Skeleton } from "@mui/material";
import { styled } from "@mui/material/styles";
import { formatter } from "@/utils/formatDate";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartArea, faFileInvoiceDollar, faThumbsUp, faUsers } from "@fortawesome/free-solid-svg-icons";

// Styled Components Premium con tamaños reducidos - TEMA Veltrix Funding
const MetricCard = styled(Box)(({ theme, variant = "primary" }) => {
  const variantColors = {
    primary: {
      background: `linear-gradient(135deg, 
        rgba(18, 32, 52, 0.9) 0%, 
        rgba(7, 255, 114, 0.08) 50%,
        rgba(18, 32, 52, 0.95) 100%)`,
      border: "1px solid rgba(7, 255, 114, 0.3)",
      iconBg: "linear-gradient(135deg, #07ff72 0%, #04cc5a 100%)",
    },
    success: {
      background: `linear-gradient(135deg, 
        rgba(18, 32, 52, 0.9) 0%, 
        rgba(46, 125, 50, 0.08) 50%,
        rgba(18, 32, 52, 0.95) 100%)`,
      border: "1px solid rgba(76, 175, 80, 0.3)",
      iconBg: "linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)",
    },
    warning: {
      background: `linear-gradient(135deg, 
        rgba(18, 32, 52, 0.9) 0%, 
        rgba(237, 108, 2, 0.08) 50%,
        rgba(18, 32, 52, 0.95) 100%)`,
      border: "1px solid rgba(255, 152, 0, 0.3)",
      iconBg: "linear-gradient(135deg, #ff9800 0%, #ed6c02 100%)",
    },
    info: {
      background: `linear-gradient(135deg, 
        rgba(18, 32, 52, 0.9) 0%, 
        rgba(2, 136, 209, 0.08) 50%,
        rgba(18, 32, 52, 0.95) 100%)`,
      border: "1px solid rgba(3, 169, 244, 0.3)",
      iconBg: "linear-gradient(135deg, #03a9f4 0%, #0288d1 100%)",
    },
    secondary: {
      background: `linear-gradient(135deg, 
        rgba(18, 32, 52, 0.9) 0%, 
        rgba(156, 39, 176, 0.08) 50%,
        rgba(18, 32, 52, 0.95) 100%)`,
      border: "1px solid rgba(186, 104, 200, 0.3)",
      iconBg: "linear-gradient(135deg, #ba68c8 0%, #9c27b0 100%)",
    },
  };

  const colors = variantColors[variant];

  return {
    background: colors.background,
    backdropFilter: "blur(20px)",
    border: colors.border,
    borderRadius: "14px",
    padding: theme.spacing(0),
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: `
      0 6px 24px rgba(0, 0, 0, 0.3),
      0 3px 12px rgba(7, 255, 114, 0.08),
      inset 0 1px 0 rgba(7, 255, 114, 0.1)
    `,
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "2px",
      background: colors.iconBg,
      opacity: 0.7,
      borderRadius: "14px 14px 0 0",
    },
    "&:hover": {
      transform: "translateY(-6px) scale(1.02)",
      borderColor: colors.border.replace("0.3", "0.5"),
      boxShadow: `
        0 15px 30px rgba(0, 0, 0, 0.4),
        0 8px 15px rgba(7, 255, 114, 0.15),
        inset 0 1px 0 rgba(7, 255, 114, 0.15)
      `,
      "&::before": {
        opacity: 1,
        height: "3px",
      },
      "& .metric-icon": {
        transform: "scale(1.08) rotate(5deg)",
      },
      "& .metric-number": {
        background: `linear-gradient(135deg, #07ff72, #04cc5a)`,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      },
    },
    "&:active": {
      transform: "translateY(-3px) scale(1.01)",
    },
  };
});

const IconContainer = styled(Box)(({ variant = "primary" }) => {
  const variantColors = {
    primary: "linear-gradient(135deg, #07ff72 0%, #04cc5a 100%)",
    success: "linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)",
    warning: "linear-gradient(135deg, #ff9800 0%, #ed6c02 100%)",
    info: "linear-gradient(135deg, #03a9f4 0%, #0288d1 100%)",
    secondary: "linear-gradient(135deg, #ba68c8 0%, #9c27b0 100%)",
  };

  return {
    width: "60px",
    height: "60px",
    borderRadius: "15px",
    background: variantColors[variant],
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 14px",
    position: "relative",
    transition: "all 0.4s ease",
    boxShadow: `
      0 6px 20px rgba(7, 255, 114, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.3)
    `,
    "&::after": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: "15px",
      background: "rgba(255, 255, 255, 0.1)",
      opacity: 0,
      transition: "opacity 0.3s ease",
    },
    "&:hover::after": {
      opacity: 1,
    },
  };
});

const MetricTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.875rem",
  marginBottom: theme.spacing(0.75),
  opacity: 0.9,
  transition: "all 0.3s ease",
}));

const MetricNumber = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1.875rem",
  lineHeight: 1.2,
  transition: "all 0.4s ease",
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
  },
}));

const SkeletonCard = styled(Box)(({ theme }) => ({
  background: `linear-gradient(90deg, 
    rgba(18, 32, 52, 0.8) 25%, 
    rgba(7, 255, 114, 0.1) 50%, 
    rgba(18, 32, 52, 0.8) 75%)`,
  backgroundSize: "200% 100%",
  animation: "shimmer 1.5s infinite",
  borderRadius: "14px",
  height: "150px",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  position: "relative",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, 
      transparent 0%, 
      rgba(7, 255, 114, 0.6) 50%, 
      transparent 100%)`,
    borderRadius: "14px 14px 0 0",
  },

  "@keyframes shimmer": {
    "0%": { backgroundPosition: "-200% 0" },
    "100%": { backgroundPosition: "200% 0" },
  },
}));

const SkeletonContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2.5),
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(1.5),
}));

const SkeletonIcon = styled(Box)(({ theme }) => ({
  width: "60px",
  height: "60px",
  borderRadius: "15px",
  background: `linear-gradient(90deg, 
    rgba(7, 255, 114, 0.1) 25%, 
    rgba(7, 255, 114, 0.2) 50%, 
    rgba(7, 255, 114, 0.1) 75%)`,
  backgroundSize: "200% 100%",
  animation: "shimmer 1.5s infinite 0.2s",
}));

const SkeletonText = styled(Box)(({ theme, width = "80%" }) => ({
  height: "14px",
  width: width,
  borderRadius: "7px",
  background: `linear-gradient(90deg, 
    rgba(7, 255, 114, 0.1) 25%, 
    rgba(7, 255, 114, 0.2) 50%, 
    rgba(7, 255, 114, 0.1) 75%)`,
  backgroundSize: "200% 100%",
  animation: "shimmer 1.5s infinite 0.4s",
}));

const SkeletonNumber = styled(Box)(({ theme }) => ({
  height: "26px",
  width: "55%",
  borderRadius: "7px",
  background: `linear-gradient(90deg, 
    rgba(7, 255, 114, 0.1) 25%, 
    rgba(7, 255, 114, 0.2) 50%, 
    rgba(7, 255, 114, 0.1) 75%)`,
  backgroundSize: "200% 100%",
  animation: "shimmer 1.5s infinite 0.6s",
}));

const AnimatedCounter = ({ value, duration = 1500 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!value) return;

    let startTimestamp = null;
    const target =
      typeof value === "string"
        ? parseFloat(value.replace(/[^0-9.-]+/g, ""))
        : value;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration]);

  if (typeof value === "string" && value.includes("$")) {
    return formatter.format(count);
  }
  return count;
};

const TopCards = ({ data, loading = false }) => {
  const metricsConfig = [
    {
      id: "desafios",
      title: "Desafíos",
      value: data?.totales || 0,
      icon: faFileInvoiceDollar,
      variant: "primary",
      alt: "Logo Desafios",
    },
    {
      id: "trading",
      title: "Retiros trading",
      value: formatter.format(0),
      icon: faChartArea,
      variant: "warning",
      alt: "Logo Cursando",
    },
    {
      id: "afiliados",
      title: "Retiros Afiliados",
      value: formatter.format(0),
      icon: faThumbsUp,
      variant: "success",
      alt: "Logo Fondeadas",
    },
    {
      id: "referidos",
      title: "Referidos",
      value: 0,
      icon: faUsers,
      variant: "info",
      alt: "Logo Retiros",
    },
  ];

  if (loading) {
    return (
      <Grid container spacing={2.5} mt={0.5}>
        {[1, 2, 3, 4, 5].map((index) => (
          <Grid item xs={12} sm={12} md={12} lg={6} key={index}>
            <SkeletonCard>
              <SkeletonContent>
                <SkeletonIcon />
                <SkeletonText width="70%" />
                <SkeletonNumber />
              </SkeletonContent>
            </SkeletonCard>
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Grid container spacing={2.5} mt={0.5}>
      {metricsConfig.map((metric, index) => (
        <Grid item xs={12} sm={12} md={12} lg={6} key={metric.id}>
          <MetricCard
            variant={metric.variant}
            sx={{
              animationDelay: `${index * 80}ms`,
              animation: "fadeInUp 0.5s ease forwards",
              opacity: 0,
              "@keyframes fadeInUp": {
                "0%": {
                  opacity: 0,
                  transform: "translateY(25px)",
                },
                "100%": {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
            }}
          >
            <CardContent sx={{ padding: 2.5 }}>
              <IconContainer variant={metric.variant} className="metric-icon">
                <FontAwesomeIcon icon={metric.icon} size="2x" color="white" />
              </IconContainer>
              <MetricTitle variant="subtitle1">{metric.title}</MetricTitle>
              <MetricNumber variant="h4" className="metric-number">
                <AnimatedCounter value={metric.value} />
              </MetricNumber>
            </CardContent>
          </MetricCard>
        </Grid>
      ))}
    </Grid>
  );
};

export default TopCards;
