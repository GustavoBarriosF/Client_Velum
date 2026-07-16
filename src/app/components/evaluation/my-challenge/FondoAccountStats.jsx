import React from "react";
import { Box, Grid, Typography, Card, CardContent } from "@mui/material";
import { styled } from "@mui/material/styles";
import { formatter } from "@/utils/formatDate";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBalanceScale, faChartLine, faCoins, faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const StatsContainer = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  marginBottom: theme.spacing(2),
}));

const StatCard = styled(Card)(({ theme, variant = "default" }) => {
  const variants = {
    default: {
      bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.95) 0%, 
        rgba(7, 255, 114, 0.05) 100%)`,
      border: "rgba(7, 255, 114, 0.25)",
      iconBg: "rgba(7, 255, 114, 0.15)",
      iconColor: "#07ff72",
    },
    positive: {
      bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.95) 0%, 
        rgba(7, 255, 114, 0.05) 100%)`,
      border: "rgba(7, 255, 114, 0.25)",
      iconBg: "rgba(7, 255, 114, 0.15)",
      iconColor: "#07ff72",
    },
    negative: {
      bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.95) 0%, 
        rgba(244, 67, 54, 0.05) 100%)`,
      border: "rgba(244, 67, 54, 0.25)",
      iconBg: "rgba(244, 67, 54, 0.15)",
      iconColor: "#f44336",
    },
    warning: {
      bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.95) 0%, 
        rgba(255, 193, 7, 0.05) 100%)`,
      border: "rgba(255, 193, 7, 0.25)",
      iconBg: "rgba(255, 193, 7, 0.15)",
      iconColor: "#ffc107",
    },
  };

  const colors = variants[variant];

  return {
    background: colors.bg,
    backdropFilter: "blur(20px)",
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: `
      0 4px 20px rgba(0, 0, 0, 0.15),
      0 2px 8px rgba(0, 0, 0, 0.1),
      inset 0 1px 0 rgba(7, 255, 114, 0.1)
    `,

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: `linear-gradient(90deg, ${colors.iconColor}, ${colors.iconColor}aa)`,
      borderRadius: "16px 16px 0 0",
      boxShadow: `0 0 10px ${colors.iconColor}66`,
    },

    "&:hover": {
      transform: "translateY(-4px) scale(1.02)",
      borderColor: colors.iconColor,
      boxShadow: `
        0 8px 32px rgba(0, 0, 0, 0.2),
        0 4px 16px ${colors.iconColor}30,
        inset 0 1px 0 rgba(7, 255, 114, 0.15)
      `,

      "& .stat-icon": {
        transform: "scale(1.1) rotate(5deg)",
        background: colors.iconColor,
        color:
          variant === "default" || variant === "positive"
            ? "#122034"
            : "#ffffff",
        boxShadow: `0 4px 16px ${colors.iconColor}50`,
      },

      "& .stat-value": {
        background: `linear-gradient(135deg, ${colors.iconColor}, ${colors.iconColor}cc)`,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        filter: `drop-shadow(0 0 8px ${colors.iconColor}40)`,
      },
    },
  };
});

const StatIconContainer = styled(Box)(({ theme, variant = "default" }) => {
  const variants = {
    default: { bg: "rgba(7, 255, 114, 0.15)", color: "#07ff72" },
    positive: { bg: "rgba(7, 255, 114, 0.15)", color: "#07ff72" },
    negative: { bg: "rgba(244, 67, 54, 0.15)", color: "#f44336" },
    warning: { bg: "rgba(255, 193, 7, 0.15)", color: "#ffc107" },
  };

  const colors = variants[variant];

  return {
    width: "60px",
    height: "60px",
    borderRadius: "16px",
    background: colors.bg,
    border: `2px solid ${colors.color}40`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing(2),
    position: "relative",
    transition: "all 0.4s ease",
    color: colors.color,
    boxShadow: `0 4px 12px ${colors.color}20`,

    "&::after": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: "16px",
      background: `linear-gradient(135deg, ${colors.color}20, transparent)`,
      opacity: 0,
      transition: "opacity 0.3s ease",
    },

    "&:hover::after": {
      opacity: 1,
    },
  };
});

const StatLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.875rem",
  marginBottom: theme.spacing(1),
  opacity: 0.9,
  textAlign: "center",
  lineHeight: 1.2,
  textTransform: "uppercase",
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
    fontSize: "1.1rem",
    lineHeight: 1.2,
    transition: "all 0.4s ease",
    textAlign: "center",
    [theme.breakpoints.down("sm")]: {
      fontSize: "1.25rem",
    },
  };
});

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

const FondoAccountStats = ({ data, orderProfit, accountDetails }) => {
  const statsConfig = [
    {
      id: "initial-balance",
      title: "Balance del Día",
      value: accountDetails ? accountDetails.dailyBalance : 0,
      icon: faChartLine,
      variant: "default",
    },
    {
      id: "equity",
      title: "Equity Actual",
      value: accountDetails ? accountDetails.equity : 0,
      icon: faBalanceScale,
      variant: "default",
    },
    {
      id: "current-profit",
      title: "Beneficio Actual",
      value: accountDetails ? accountDetails.balance - data.capital : 0,
      icon: faChartLine,
      variant:
        accountDetails && accountDetails.balance - data.capital >= 0
          ? "positive"
          : "negative",
    },
    {
      id: "daily-loss",
      title: "Pérdida Diaria Máx.",
      value: data ? data.capital * data.dailyloss : 0,
      icon: faChartLine,
      variant: "negative",
    },
    {
      id: "drawdown",
      title: "DrawDown Máximo",
      value: data ? data.capital * data.maximumdrawdown : 0,
      icon: faExclamationTriangle,
      variant: "warning",
    },
    {
      id: "total-loss",
      title: "Pérdida Total Máx.",
      value: data ? data.capital * data.totalloss : 0,
      icon: faCoins,
      variant: "negative",
    },
  ];

  return (
    <StatsContainer>
      <SectionTitle variant="h6">
        <FontAwesomeIcon icon={faChartLine} style={{ color: "#07ff72" }} />
        Estadísticas de la Cuenta
      </SectionTitle>

      <Grid container spacing={2}>
        {statsConfig.map((stat, index) => (
          <Grid item xs={12} sm={6} md={4} lg={2} key={stat.id}>
            <StatCard
              variant={stat.variant}
              sx={{
                animationDelay: `${index * 100}ms`,
                animation: "fadeInUp 0.6s ease forwards",
                opacity: 0,
                "@keyframes fadeInUp": {
                  "0%": {
                    opacity: 0,
                    transform: "translateY(20px)",
                  },
                  "100%": {
                    opacity: 1,
                    transform: "translateY(0)",
                  },
                },
              }}
            >
              <CardContent
                sx={{
                  padding: "24px 16px !important",
                  width: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <StatIconContainer variant={stat.variant} className="stat-icon">
                  <FontAwesomeIcon
                    icon={stat.icon}
                    style={{ fontSize: "24px" }}
                  />
                </StatIconContainer>

                <StatLabel variant="body2">{stat.title}</StatLabel>

                <StatValue
                  variant={
                    stat.variant === "default" ? "default" : stat.variant
                  }
                  className="stat-value"
                >
                  {formatter.format(stat.value)}
                </StatValue>
              </CardContent>
            </StatCard>
          </Grid>
        ))}
      </Grid>
    </StatsContainer>
  );
};

export default FondoAccountStats;
