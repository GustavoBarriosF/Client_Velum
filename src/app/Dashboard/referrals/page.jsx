"use client";
import PageContainer from "@/app/components/container/PageContainer";
import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CardContent,
  Container,
  Grid,
  Tab,
  Tabs,
  Typography,
  Card,
  Fade,
  Slide,
  Zoom,
  Backdrop,
  CircularProgress,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import PropTypes from "prop-types";
import TableCommission from "@/app/components/referrals/tableCommission";
import TableWithdrawals from "@/app/components/referrals/tableWithdrawals";
import AffiliateOption from "@/app/components/referrals/AffiliateOption";
import Cookies from "js-cookie";
import { useClient } from "@/hooks/useClient";
import {
  createReferentController,
  getInfoReferentControlle,
  getReferentByCodReferentController,
  getReferentClientController,
  getTransactReferent,
  getWithdrawalsReferent,
} from "@/controllers/referents.controller";
import { formatter } from "@/utils/formatDate";
import Swal from "sweetalert2";
import PromotionLink from "@/app/components/referrals/PromotionLink";
import {
  createRefridosController,
  getReferidoByIdClientController,
} from "@/controllers/referidos.controller";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faCoins,
  faDollarSign,
  faChartLine,
  faLink,
  faShare,
  faRocket,
  faWallet,
} from "@fortawesome/free-solid-svg-icons";
import TableReferidos from "@/app/components/referrals/tableReferidos";

// Styled Components con tema moderno tech - Nueva paleta RESPONSIVE
const ReferralsContainer = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  // background: `linear-gradient(145deg,
  //   rgba(18, 32, 52, 0.95) 0%,
  //   rgba(18, 32, 52, 0.9) 50%,
  //   rgba(18, 32, 52, 0.95) 100%)`,
  position: "relative",

  "&::before": {
    content: '""',
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 20% 50%, rgba(7, 255, 114, 0.08) 0%, transparent 50%),
                 radial-gradient(circle at 80% 20%, rgba(7, 255, 114, 0.05) 0%, transparent 50%),
                 radial-gradient(circle at 40% 80%, rgba(7, 255, 114, 0.06) 0%, transparent 50%)`,
    pointerEvents: "none",
    zIndex: -1,
  },

  [theme.breakpoints.down("sm")]: {
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
  },
}));

const PageHeaderSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 0),
  position: "relative",

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1, 0),
  },
}));

const WelcomeCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "24px",
  marginBottom: theme.spacing(4),
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.5),
    0 8px 24px rgba(7, 255, 114, 0.2),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,

  [theme.breakpoints.down("md")]: {
    borderRadius: "20px",
    marginBottom: theme.spacing(3),
  },

  [theme.breakpoints.down("sm")]: {
    borderRadius: "16px",
    marginBottom: theme.spacing(2),
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5c 50%, 
      #07ff72 100%)`,
    borderRadius: "24px 24px 0 0",
    boxShadow: "0 0 15px rgba(7, 255, 114, 0.6)",

    [theme.breakpoints.down("md")]: {
      borderRadius: "20px 20px 0 0",
    },

    [theme.breakpoints.down("sm")]: {
      borderRadius: "16px 16px 0 0",
    },
  },
}));

const WelcomeContent = styled(CardContent)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(4),
  position: "relative",

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(3),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },
}));

const WelcomeTitle = styled(Typography)(({ theme }) => ({
  background: "#ffffff",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "2.5rem",
  lineHeight: 1.2,
  textTransform: "uppercase",
  letterSpacing: "2px",
  marginBottom: theme.spacing(2),
  textShadow: "0 0 30px rgba(7, 255, 114, 0.4)",

  [theme.breakpoints.down("lg")]: {
    fontSize: "2.2rem",
    letterSpacing: "1.5px",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
    letterSpacing: "1px",
    marginBottom: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
    letterSpacing: "0.5px",
    marginBottom: theme.spacing(1),
    lineHeight: 1.3,
  },

  [theme.breakpoints.down(480)]: {
    fontSize: "1.25rem",
  },
}));

const WelcomeSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.1rem",
  fontWeight: 400,
  opacity: 0.85,
  maxWidth: "700px",
  margin: "0 auto",
  lineHeight: 1.6,

  [theme.breakpoints.down("lg")]: {
    fontSize: "1rem",
    maxWidth: "600px",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "0.95rem",
    maxWidth: "500px",
    lineHeight: 1.5,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.875rem",
    maxWidth: "400px",
    lineHeight: 1.4,
  },

  [theme.breakpoints.down(480)]: {
    fontSize: "0.8rem",
    maxWidth: "300px",
  },
}));

const StatsGrid = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),

  [theme.breakpoints.down("md")]: {
    marginBottom: theme.spacing(3),
  },

  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(2),
  },

  "& .MuiGrid-item": {
    [theme.breakpoints.down("sm")]: {
      paddingLeft: "8px !important",
      paddingRight: "8px !important",
      paddingTop: "8px !important",
      paddingBottom: "8px !important",
    },
  },
}));

const StatCard = styled(Card)(({ theme, variant = "default" }) => {
  const variants = {
    total: {
      bg: "linear-gradient(145deg, rgba(7, 255, 114, 0.15), rgba(7, 255, 114, 0.08))",
      border: "rgba(7, 255, 114, 0.4)",
      icon: "#07ff72",
    },
    liquidated: {
      bg: "linear-gradient(145deg, rgba(255, 152, 0, 0.15), rgba(245, 124, 0, 0.08))",
      border: "rgba(255, 152, 0, 0.4)",
      icon: "#ff9800",
    },
    available: {
      bg: "linear-gradient(145deg, rgba(76, 175, 80, 0.15), rgba(46, 125, 50, 0.08))",
      border: "rgba(76, 175, 80, 0.4)",
      icon: "#4caf50",
    },
    referrals: {
      bg: "linear-gradient(145deg, rgba(3, 169, 244, 0.15), rgba(1, 87, 155, 0.08))",
      border: "rgba(3, 169, 244, 0.4)",
      icon: "#03a9f4",
    },
  };

  const style = variants[variant];

  return {
    background: style.bg,
    backdropFilter: "blur(20px)",
    border: `1px solid ${style.border}`,
    borderRadius: "20px",
    overflow: "hidden",
    position: "relative",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.4),
      0 4px 16px ${style.border}60,
      inset 0 1px 0 ${style.icon}20
    `,

    [theme.breakpoints.down("lg")]: {
      borderRadius: "18px",
    },

    [theme.breakpoints.down("md")]: {
      borderRadius: "16px",
    },

    [theme.breakpoints.down("sm")]: {
      borderRadius: "14px",
    },

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: `linear-gradient(90deg, ${style.icon}, ${style.icon}cc)`,
      borderRadius: "20px 20px 0 0",
      boxShadow: `0 0 10px ${style.icon}80`,

      [theme.breakpoints.down("lg")]: {
        borderRadius: "18px 18px 0 0",
      },

      [theme.breakpoints.down("md")]: {
        borderRadius: "16px 16px 0 0",
      },

      [theme.breakpoints.down("sm")]: {
        borderRadius: "14px 14px 0 0",
      },
    },

    "&:hover": {
      transform: "translateY(-8px) scale(1.02)",
      borderColor: style.icon,
      boxShadow: `
        0 20px 60px rgba(0, 0, 0, 0.5),
        0 8px 24px ${style.border}80,
        inset 0 1px 0 ${style.icon}30
      `,

      [theme.breakpoints.down("md")]: {
        transform: "translateY(-4px) scale(1.01)",
      },

      [theme.breakpoints.down("sm")]: {
        transform: "translateY(-2px)",
      },

      "& .stat-icon": {
        transform: "scale(1.1) rotate(5deg)",
        filter: `drop-shadow(0 4px 12px ${style.icon}60)`,

        [theme.breakpoints.down("sm")]: {
          transform: "scale(1.05) rotate(3deg)",
        },
      },

      "& .stat-value": {
        background: `linear-gradient(135deg, ${style.icon}, ${style.icon}dd)`,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        textShadow: `0 0 20px ${style.icon}60`,
      },
    },
  };
});

const StatContent = styled(CardContent)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(3, 2),
  position: "relative",

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2.5, 1.5),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2, 1),
  },
}));

const StatIcon = styled(Box)(({ theme }) => ({
  fontSize: "3rem",
  marginBottom: theme.spacing(1),
  transition: "all 0.3s ease",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "80px",

  [theme.breakpoints.down("lg")]: {
    fontSize: "2.8rem",
    height: "75px",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "2.5rem",
    height: "70px",
    marginBottom: theme.spacing(0.75),
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "2.2rem",
    height: "65px",
    marginBottom: theme.spacing(0.5),
  },

  [theme.breakpoints.down(480)]: {
    fontSize: "2rem",
    height: "60px",
  },
}));

const StatLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "0.875rem",
  textTransform: "uppercase",
  letterSpacing: "1px",
  marginBottom: theme.spacing(1),
  opacity: 0.85,

  [theme.breakpoints.down("md")]: {
    fontSize: "0.8rem",
    letterSpacing: "0.5px",
    marginBottom: theme.spacing(0.75),
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.75rem",
    letterSpacing: "0.25px",
    marginBottom: theme.spacing(0.5),
  },

  [theme.breakpoints.down(480)]: {
    fontSize: "0.7rem",
  },
}));

const StatValue = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 800,
  fontSize: "2rem",
  lineHeight: 1.2,
  transition: "all 0.3s ease",

  [theme.breakpoints.down("lg")]: {
    fontSize: "1.8rem",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1.5rem",
    lineHeight: 1.3,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.25rem",
    lineHeight: 1.4,
  },

  [theme.breakpoints.down(480)]: {
    fontSize: "1.1rem",
  },
}));

const ReferralLinkCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.12) 0%, 
    rgba(7, 255, 114, 0.06) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "20px",
  marginBottom: theme.spacing(3),
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.4),
    0 4px 16px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,

  [theme.breakpoints.down("md")]: {
    borderRadius: "16px",
    marginBottom: theme.spacing(2.5),
  },

  [theme.breakpoints.down("sm")]: {
    borderRadius: "14px",
    marginBottom: theme.spacing(2),
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, #07ff72, #05cc5c)`,
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",

    [theme.breakpoints.down("md")]: {
      borderRadius: "16px 16px 0 0",
    },

    [theme.breakpoints.down("sm")]: {
      borderRadius: "14px 14px 0 0",
    },
  },
}));

const LinkContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(2, 3),
  background: "rgba(7, 255, 114, 0.08)",
  borderRadius: "12px",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  margin: theme.spacing(0, 3, 3, 3),
  transition: "all 0.3s ease",

  "&:hover": {
    background: "rgba(7, 255, 114, 0.15)",
    borderColor: "#07ff72",
    transform: "translateY(-2px)",
    boxShadow: `0 4px 12px rgba(7, 255, 114, 0.3),
                0 0 20px rgba(7, 255, 114, 0.2)`,

    [theme.breakpoints.down("sm")]: {
      transform: "none",
    },
  },

  [theme.breakpoints.down("md")]: {
    margin: theme.spacing(0, 2.5, 2.5, 2.5),
    padding: theme.spacing(1.5, 2.5),
    borderRadius: "10px",
  },

  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: theme.spacing(1),
    margin: theme.spacing(0, 2, 2, 2),
    padding: theme.spacing(1.5),
    borderRadius: "8px",
  },
}));

const LinkText = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 600,
  fontSize: "0.9rem",
  wordBreak: "break-all",
  flex: 1,
  marginRight: theme.spacing(2),
  textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.85rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.8rem",
    textAlign: "center",
    flex: "none",
    marginRight: 0,
  },
}));

const CopyButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  color: "#122034",
  fontWeight: 600,
  fontSize: "0.875rem",
  textTransform: "none",
  borderRadius: "10px",
  padding: theme.spacing(1, 2),
  minWidth: "120px",
  boxShadow: `0 4px 12px rgba(7, 255, 114, 0.4),
              0 0 20px rgba(7, 255, 114, 0.2)`,
  transition: "all 0.3s ease",

  "&:hover": {
    background: `linear-gradient(135deg, #05cc5c, #07ff72)`,
    transform: "translateY(-2px)",
    boxShadow: `0 6px 20px rgba(7, 255, 114, 0.5),
                0 0 30px rgba(7, 255, 114, 0.3)`,

    [theme.breakpoints.down("sm")]: {
      transform: "none",
    },
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "0.8rem",
    minWidth: "100px",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.75rem",
    minWidth: "100%",
    borderRadius: "8px",
  },
}));

const TabsContainer = styled(Box)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "20px",
  overflow: "hidden",
  marginTop: theme.spacing(3),
  position: "relative",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.4),
    0 4px 16px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,

  [theme.breakpoints.down("md")]: {
    borderRadius: "16px",
  },

  [theme.breakpoints.down("sm")]: {
    borderRadius: "14px",
    marginTop: theme.spacing(2),
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, #07ff72, #05cc5c)`,
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",

    [theme.breakpoints.down("md")]: {
      borderRadius: "16px 16px 0 0",
    },

    [theme.breakpoints.down("sm")]: {
      borderRadius: "14px 14px 0 0",
    },
  },
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  "& .MuiTabs-indicator": {
    backgroundColor: "#07ff72",
    height: "3px",
    borderRadius: "3px",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },

  "& .MuiTabs-flexContainer": {
    [theme.breakpoints.down("md")]: {
      flexWrap: "wrap",
    },

    [theme.breakpoints.down("sm")]: {
      justifyContent: "center",
    },
  },

  "& .MuiTab-root": {
    color: "#ffffff",
    fontWeight: 600,
    fontSize: "0.875rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    minHeight: "60px",
    opacity: 0.7,
    transition: "all 0.3s ease",
    flexDirection: "column",
    gap: theme.spacing(0.5),

    [theme.breakpoints.down("lg")]: {
      fontSize: "0.8rem",
      minHeight: "55px",
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "0.75rem",
      minHeight: "50px",
      minWidth: "120px",
      letterSpacing: "0.25px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.7rem",
      minHeight: "45px",
      minWidth: "100px",
      padding: theme.spacing(1, 0.5),
    },

    [theme.breakpoints.down(480)]: {
      fontSize: "0.65rem",
      minHeight: "40px",
      minWidth: "80px",
    },

    "&:hover": {
      color: "#07ff72",
      opacity: 1,
      transform: "translateY(-2px)",
      textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",

      [theme.breakpoints.down("sm")]: {
        transform: "none",
      },
    },

    "&.Mui-selected": {
      color: "#07ff72",
      fontWeight: 700,
      opacity: 1,
      textShadow: "0 0 15px rgba(7, 255, 114, 0.4)",
    },
  },

  [theme.breakpoints.down("sm")]: {
    "& .MuiTabs-scroller": {
      "& .MuiTabs-flexContainer": {
        minWidth: "fit-content",
      },
    },
  },
}));

const TabPanel = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2.5),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },

  [theme.breakpoints.down(480)]: {
    padding: theme.spacing(1.5),
  },
}));

const AlertStyled = styled(Alert)(({ theme, severity }) => {
  const severityColors = {
    info: {
      bg: "rgba(3, 169, 244, 0.15)",
      border: "rgba(3, 169, 244, 0.4)",
      color: "#ffffff",
    },
    warning: {
      bg: "rgba(255, 152, 0, 0.15)",
      border: "rgba(255, 152, 0, 0.4)",
      color: "#ffffff",
    },
    success: {
      bg: "rgba(76, 175, 80, 0.15)",
      border: "rgba(76, 175, 80, 0.4)",
      color: "#ffffff",
    },
    error: {
      bg: "rgba(244, 67, 54, 0.15)",
      border: "rgba(244, 67, 54, 0.4)",
      color: "#ffffff",
    },
  };

  const colors = severityColors[severity] || severityColors.info;

  return {
    backgroundColor: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.color,
    borderRadius: "12px",
    marginBottom: theme.spacing(2),
    backdropFilter: "blur(10px)",

    [theme.breakpoints.down("sm")]: {
      borderRadius: "10px",
      marginBottom: theme.spacing(1.5),
    },

    "& .MuiAlert-icon": {
      color: colors.color,
    },

    "& .MuiAlert-message": {
      fontWeight: 600,
      fontSize: "0.875rem",

      [theme.breakpoints.down("sm")]: {
        fontSize: "0.8rem",
      },
    },
  };
});

const LoadingBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: "rgba(18, 32, 52, 0.9)",
  backdropFilter: "blur(12px)",
}));

const LoadingSpinner = styled(CircularProgress)(({ theme }) => ({
  color: "#07ff72",
  "& .MuiCircularProgress-circle": {
    strokeLinecap: "round",
    filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.5))",
  },
}));

// Configuración personalizada para SweetAlert2 - TEMA MODERNO
const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-dark",
    title: "custom-swal-title-dark",
    content: "custom-swal-content-dark",
    confirmButton: "custom-swal-confirm-dark",
    cancelButton: "custom-swal-cancel-dark",
  },
  buttonsStyling: false,
};

// Inyectar estilos CSS personalizados para SweetAlert2
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    .custom-swal-popup-dark {
      border-radius: 16px !important;
      background: #122034 !important;
      border: 1px solid rgba(7, 255, 114, 0.3) !important;
      font-family: inherit !important;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 30px rgba(7, 255, 114, 0.2) !important;
    }
    .custom-swal-title-dark {
      color: #ffffff !important;
      font-weight: 600 !important;
    }
    .custom-swal-content-dark {
      color: #ffffff !important;
    }
    .custom-swal-confirm-dark {
      background: linear-gradient(135deg, #07ff72 0%, #05cc5c 100%) !important;
      color: #122034 !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
      margin: 0 8px !important;
      box-shadow: 0 4px 12px rgba(7, 255, 114, 0.4) !important;
    }
    .custom-swal-confirm-dark:hover {
      box-shadow: 0 6px 20px rgba(7, 255, 114, 0.5) !important;
    }
    .custom-swal-cancel-dark {
      background: transparent !important;
      color: #ffffff !important;
      border: 2px solid rgba(7, 255, 114, 0.3) !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 500 !important;
      margin: 0 8px !important;
    }
  `;
  document.head.appendChild(style);
}

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <TabPanel>{children}</TabPanel>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function Referrals() {
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();
  const [value, setValue] = useState(0);
  const [isAffiliate, setIsAffiliate] = useState(null);
  const [inProccessAffiliate, setInProccessAffiliate] = useState(false);
  const [dataAffiliate, setDataAffiliate] = useState(null);
  const [infoAffiliate, setInfoAffiliate] = useState(null);
  const [listWithdrawalsReferent, setListWithdrawalsReferent] = useState([]);
  const [listTransactReferent, setListTransactReferent] = useState([]);
  const [newReferent, setNewReferent] = useState("");
  const [isReferido, setIsReferido] = useState(false);
  const [codReferido, setCodReferido] = useState("");
  const [listReferidos, setListReferidos] = useState([]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const getReferents = async () => {
    if (client) {
      const resultReferido = await getReferidoByIdClientController(client._id);

      if (resultReferido.status) {
        setIsReferido(resultReferido.status);
      }

      const result = await getReferentClientController(client._id, token);

      if (result.status) {
        setDataAffiliate(result.Data);

        const resultReferidoByRef = await getReferentByCodReferentController(
          result.Data.codReferente
        );

        if (resultReferidoByRef.status) {
          setListReferidos(resultReferidoByRef.Data.referidos);
        }

        const resInfo = await getInfoReferentControlle(
          result.Data.codReferente,
          token
        );

        if (resInfo.status === 200) {
          setInfoAffiliate(resInfo.data);
        }

        const resAllwithdrawalsReferent = await getWithdrawalsReferent(
          result.Data.codReferente,
          token
        );

        if (resAllwithdrawalsReferent.status === "success") {
          setListWithdrawalsReferent(resAllwithdrawalsReferent.Solicitudes);
        }

        const resAllTransactReferent = await getTransactReferent(
          result.Data.codReferente,
          token
        );

        if (resAllTransactReferent.status === 200) {
          setListTransactReferent(resAllTransactReferent.data);
        }

        if (result.Data.status === "APROBADO") {
          setIsAffiliate(true);
          setInProccessAffiliate(false);
        } else if (result.Data.status === "PENDIENTE") {
          setIsAffiliate(false);
          setInProccessAffiliate(true);
        } else {
          setIsAffiliate(false);
          setInProccessAffiliate(false);
        }
      } else {
        setIsAffiliate(false);
        setInProccessAffiliate(false);
      }
    }
  };

  const applyAffiliate = async () => {
    const result = await createReferentController(
      {
        codReferente: newReferent,
        idClient: client._id,
        level: 1,
        total: 0,
        comision: 0,
      },
      token
    );

    if (!result.message) {
      getReferents();
      Swal.fire({
        ...swalConfig,
        text: "Se a iniciado el proceso de registro en nuestro programa de afiliados de manera satisfactoria.",
        icon: "success",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
    } else if (result.errorStatus === "E11000") {
      Swal.fire({
        ...swalConfig,
        text: "codigo de afiliado ya esta siendo usado, cambioelo e intente de nuevo.",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
    } else {
      Swal.fire({
        ...swalConfig,
        text: "Upss... se presento un error al registrarte en el plan de afiliados.",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  const applyReferidos = async () => {
    const resultReferente = await getReferentByCodReferentController(
      codReferido,
      token
    );

    if (resultReferente.status) {
      const result = await createRefridosController(
        {
          idClient: client._id,
          codReferente: codReferido,
        },
        token
      );

      if (result.message) {
        Swal.fire({
          ...swalConfig,
          text: "hubo un error al registrar el codigo de referido.",
          color: "#ffffff",
          icon: "error",
          showConfirmButton: false,
          timer: 2000,
        });
        return;
      }
      getReferents();
      Swal.fire({
        ...swalConfig,
        text: "Se ha registrador con exito.",
        color: "#ffffff",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      });
    } else {
      Swal.fire({
        ...swalConfig,
        text: "No hemos encontrado el codigo de referido en nuestra base de datos.",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  useEffect(() => {
    getReferents();
  }, [client]);

  const handleCopyLink = () => {
    navigator.clipboard
      .writeText(
        `${window.location.origin}/auth/auth1/register?ref=${dataAffiliate.codReferente}`
      )
      .then(() => {
        Swal.fire({
          ...swalConfig,
          text: "¡Enlace copiado al portapapeles!",
          color: "#ffffff",
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch(() => {
        Swal.fire({
          ...swalConfig,
          text: "Error al copiar el enlace",
          color: "#ffffff",
          icon: "error",
          showConfirmButton: false,
          timer: 1500,
        });
      });
  };

  const renderAffiliateDashboard = () => (
    <Fade in timeout={1000}>
      <Box>
        {/* Stats Cards */}
        <StatsGrid>
          <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
            <Grid item xs={6} sm={6} lg={3}>
              <Zoom in timeout={600} style={{ transitionDelay: "100ms" }}>
                <StatCard variant="total">
                  <StatContent>
                    <StatIcon className="stat-icon">
                      <FontAwesomeIcon
                        icon={faCoins}
                        style={{ color: "#07ff72" }}
                      />
                    </StatIcon>
                    <StatLabel>Total Comisiones</StatLabel>
                    <StatValue className="stat-value">
                      {formatter.format(infoAffiliate?.totalComision || 0)}
                    </StatValue>
                  </StatContent>
                </StatCard>
              </Zoom>
            </Grid>

            <Grid item xs={6} sm={6} lg={3}>
              <Zoom in timeout={600} style={{ transitionDelay: "200ms" }}>
                <StatCard variant="liquidated">
                  <StatContent>
                    <StatIcon className="stat-icon">
                      <FontAwesomeIcon
                        icon={faDollarSign}
                        style={{ color: "#ff9800" }}
                      />
                    </StatIcon>
                    <StatLabel>Liquidado</StatLabel>
                    <StatValue className="stat-value">
                      {formatter.format(
                        infoAffiliate?.totalComisionLiquidadas || 0
                      )}
                    </StatValue>
                  </StatContent>
                </StatCard>
              </Zoom>
            </Grid>

            <Grid item xs={6} sm={6} lg={3}>
              <Zoom in timeout={600} style={{ transitionDelay: "300ms" }}>
                <StatCard variant="available">
                  <StatContent>
                    <StatIcon className="stat-icon">
                      <FontAwesomeIcon
                        icon={faWallet}
                        style={{ color: "#4caf50" }}
                      />
                    </StatIcon>
                    <StatLabel>Disponible</StatLabel>
                    <StatValue className="stat-value">
                      {formatter.format(
                        infoAffiliate?.totalComisionDisponible || 0
                      )}
                    </StatValue>
                  </StatContent>
                </StatCard>
              </Zoom>
            </Grid>

            <Grid item xs={6} sm={6} lg={3}>
              <Zoom in timeout={600} style={{ transitionDelay: "400ms" }}>
                <StatCard variant="referrals">
                  <StatContent>
                    <StatIcon className="stat-icon">
                      <FontAwesomeIcon
                        icon={faUsers}
                        style={{ color: "#03a9f4" }}
                      />
                    </StatIcon>
                    <StatLabel>Referidos</StatLabel>
                    <StatValue className="stat-value">
                      {infoAffiliate?.TotalReferidos || 0}
                    </StatValue>
                  </StatContent>
                </StatCard>
              </Zoom>
            </Grid>
          </Grid>
        </StatsGrid>

        {/* Referral Link */}
        <Slide in direction="up" timeout={800}>
          <ReferralLinkCard>
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <FontAwesomeIcon
                  icon={faLink}
                  style={{ color: "#07ff72", fontSize: "24px" }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    color: "#07ff72",
                    fontWeight: 700,
                    fontSize: "1.25rem",
                    textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
                  }}
                >
                  Tu Enlace de Referidos
                </Typography>
              </Box>

              <LinkContainer>
                <LinkText>
                  {`${window.location.origin}/auth/auth1/register?ref=${dataAffiliate?.codReferente}`}
                </LinkText>
                <CopyButton
                  onClick={handleCopyLink}
                  startIcon={
                    <FontAwesomeIcon
                      icon={faShare}
                      style={{ fontSize: "14px" }}
                    />
                  }
                >
                  Copiar Enlace
                </CopyButton>
              </LinkContainer>
            </CardContent>
          </ReferralLinkCard>
        </Slide>

        {/* Tabs */}
        <Slide in direction="up" timeout={1000}>
          <TabsContainer>
            <StyledTabs
              value={value}
              onChange={handleChange}
              aria-label="affiliate tabs"
            >
              <Tab
                icon={
                  <FontAwesomeIcon
                    icon={faUsers}
                    style={{ fontSize: "16px", marginBottom: "4px" }}
                  />
                }
                label="Referidos"
                {...a11yProps(0)}
              />
              <Tab
                icon={
                  <FontAwesomeIcon
                    icon={faChartLine}
                    style={{ fontSize: "16px", marginBottom: "4px" }}
                  />
                }
                label="Comisiones"
                {...a11yProps(1)}
              />
              <Tab
                icon={
                  <FontAwesomeIcon
                    icon={faWallet}
                    style={{ fontSize: "16px", marginBottom: "4px" }}
                  />
                }
                label="Retiros"
                {...a11yProps(2)}
              />
              <Tab
                icon={
                  <FontAwesomeIcon
                    icon={faRocket}
                    style={{ fontSize: "16px", marginBottom: "4px" }}
                  />
                }
                label="Marketing"
                {...a11yProps(3)}
              />
            </StyledTabs>

            <CustomTabPanel value={value} index={0}>
              <TableReferidos
                data={listReferidos}
                available={infoAffiliate?.totalComisionDisponible || 0}
                callback={getReferents}
                codReferente={dataAffiliate?.codReferente}
              />
            </CustomTabPanel>

            <CustomTabPanel value={value} index={1}>
              <TableCommission
                data={listTransactReferent}
                available={infoAffiliate?.totalComisionDisponible || 0}
                callback={getReferents}
                codReferente={dataAffiliate?.codReferente}
              />
            </CustomTabPanel>

            <CustomTabPanel value={value} index={2}>
              <TableWithdrawals data={listWithdrawalsReferent} />
            </CustomTabPanel>

            <CustomTabPanel value={value} index={3}>
              <PromotionLink data={dataAffiliate} />
            </CustomTabPanel>
          </TabsContainer>
        </Slide>
      </Box>
    </Fade>
  );

  return (
    <ReferralsContainer>
      <PageContainer title="Afiliados" description="Afiliados Veltrix Funding">
        <Container
          maxWidth="xl"
          sx={{
            px: { xs: 1, sm: 2, md: 3 },
            maxWidth: { xs: "100%", sm: "100%", md: "xl" },
          }}
        >
          <PageHeaderSection>
            <Fade in timeout={800}>
              <WelcomeCard>
                <WelcomeContent>
                  <WelcomeTitle>Programa de Afiliados</WelcomeTitle>
                  <WelcomeSubtitle>
                    {isAffiliate
                      ? `Código de Afiliado: ${dataAffiliate?.codReferente}`
                      : "Se parte de Veltrix Funding y gana al recomendar la mejor empresa de fondeo en el mercado"}
                  </WelcomeSubtitle>
                </WelcomeContent>
              </WelcomeCard>
            </Fade>
          </PageHeaderSection>

          {client && isAffiliate !== null ? (
            !isAffiliate ? (
              <Box>
                {client && !client.kyc && (
                  <Fade in timeout={600}>
                    <AlertStyled severity="warning">
                      <Box display="flex" alignItems="center" gap={1}>
                        Verifica tu KYC para acceder a los beneficios del plan
                        de afiliados.
                      </Box>
                    </AlertStyled>
                  </Fade>
                )}

                <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
                  <Grid item xs={12} md={6}>
                    <Slide in direction="left" timeout={800}>
                      <Box>
                        <AffiliateOption
                          iconType="single"
                          title="Estamos encantados de contar contigo aquí"
                          description="Ingresa la palabra que quieras como codigo de afiliado y unete a nuestro programa."
                          buttonText="Conviértase en afiliado"
                          alertTitle="Plan de Afiliados"
                          alertText="Estamos procesando tu solicitud para ingresar al programa de Afiliados. Puedes dar seguimiento a este proceso a través del área de tickets, donde hemos creado un ticket específicamente para que puedas estar al tanto del estado de tu solicitud."
                          labelTextField="Como quieres que sea tu link"
                          status={inProccessAffiliate}
                          value={newReferent}
                          onChange={(value) => setNewReferent(value)}
                          onClick={applyAffiliate}
                        />
                      </Box>
                    </Slide>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Slide in direction="right" timeout={800}>
                      <Box>
                        <AffiliateOption
                          iconType="group"
                          title="¿Quieres unirte a un afiliado?"
                          description="Solicita el token del afiliado e ingresalo."
                          buttonText="Únase a un afiliado"
                          status={isReferido}
                          labelTextField="Digita el codigo de Afiliado"
                          alertVariant="success"
                          alertTitle="YA ESTAS SIENDO REFERIDO"
                          alertText="Si deseas cambiar de afiliado o anular tu referencia, crea un ticket de soporte y danos tus razones nosotros te ayudaremos."
                          value={codReferido}
                          onChange={(value) => setCodReferido(value)}
                          onClick={applyReferidos}
                        />
                      </Box>
                    </Slide>
                  </Grid>
                </Grid>
              </Box>
            ) : (
              renderAffiliateDashboard()
            )
          ) : (
            <LoadingBackdrop open={true}>
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                gap={2}
              >
                <LoadingSpinner size={60} thickness={4} />
                <Typography
                  variant="h6"
                  sx={{
                    color: "#ffffff",
                    fontWeight: 600,
                    textAlign: "center",
                  }}
                >
                  Cargando información de afiliados...
                </Typography>
              </Box>
            </LoadingBackdrop>
          )}
        </Container>
      </PageContainer>
    </ReferralsContainer>
  );
}
