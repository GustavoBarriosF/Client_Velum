import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Chip,
  Button,
  TextField,
  MenuItem,
  InputAdornment,
  Container,
  Avatar,
  Divider,
  LinearProgress,
  Alert,
  Skeleton,
  Fade,
  Zoom,
  Stack,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  Search,
  AttachMoney,
  Group,
  CalendarToday,
  Schedule,
  EmojiEvents,
  Visibility,
  PersonAdd,
  Warning,
  CheckCircle,
  Cancel,
  FilterList,
  Sort,
  TrendingUp,
} from "@mui/icons-material";
import { formatDate4 } from "@/utils/formatDate";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrophy,
  faSearch,
  faFilter,
  faSort,
  faCrown,
  faFire,
  faStopwatch,
  faUsers,
  faDollarSign,
  faCalendarAlt,
  faEye,
  faUserPlus,
  faExclamationTriangle,
  faCheckCircle,
  faTimes,
  faRocket,
  faStar,
  faGem,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const PageContainer = styled(Container)(({ theme }) => ({
  minHeight: "100vh",
  // background: `linear-gradient(145deg,
  //   rgba(18, 32, 52, 0.95) 0%,
  //   rgba(38, 38, 39, 0.9) 50%,
  //   rgba(18, 32, 52, 0.95) 100%)`,
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(4),
  position: "relative",

  "&::before": {
    content: '""',
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 20% 50%, rgba(7, 255, 114, 0.05) 0%, transparent 50%),
                 radial-gradient(circle at 80% 20%, rgba(5, 204, 91, 0.05) 0%, transparent 50%),
                 radial-gradient(circle at 40% 80%, rgba(7, 255, 114, 0.03) 0%, transparent 50%)`,
    pointerEvents: "none",
    zIndex: -1,
  },
}));

const PageHeader = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(4),
  position: "relative",
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  background: "#ffffff",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "1.5rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(2),
  paddingTop: "4px",
  paddingBottom: "8px",
  textShadow: "0 0 30px rgba(7, 255, 114, 0.3)",
  letterSpacing: "2px",
  textTransform: "uppercase",
  position: "relative",
  overflow: "visible",

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-2px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "80px",
    height: "4px",
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    borderRadius: "2px",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "2.5rem",
    lineHeight: 1.3,
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "2rem",
    lineHeight: 1.4,
  },
}));

const PageSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1rem",
  fontWeight: 400,
  opacity: 0.9,
  maxWidth: "600px",
  margin: "0 auto",
  lineHeight: 1.6,
}));

const FiltersCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
  marginBottom: theme.spacing(4),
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
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const FilterSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const FilterTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1rem",
  lineHeight: 1,
  marginBottom: theme.spacing(2),
  paddingTop: "4px",
  paddingBottom: "4px",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",
  overflow: "visible",
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  height: 45,
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    backgroundColor: "rgba(7, 255, 114, 0.05)",
    border: "1px solid rgba(7, 255, 114, 0.2)",
    borderRadius: "12px",
    transition: "all 0.3s ease",

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.08)",
      borderColor: "rgba(7, 255, 114, 0.3)",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(7, 255, 114, 0.15)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(7, 255, 114, 0.1)",
      borderColor: "#07ff72",
      boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.2)",
    },
  },

  "& .MuiInputLabel-root": {
    color: "#ffffff",
    opacity: 0.8,
    "&.Mui-focused": {
      color: "#07ff72",
    },
  },

  "& .MuiSelect-icon": {
    color: "#07ff72",
  },
}));

const SearchField = styled(StyledTextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    paddingLeft: theme.spacing(1),
  },
}));

const ResultsCounter = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1, 2),
  background: "rgba(7, 255, 114, 0.1)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "25px",
  color: "#07ff72",
  fontWeight: 600,
  fontSize: "0.7rem",
}));

const TournamentCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 4px 16px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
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
      #05cc5b 50%, 
      #07ff72 100%)`,
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },

  "&:hover": {
    transform: "translateY(-8px) scale(1.02)",
    borderColor: "#07ff72",
    boxShadow: `
      0 20px 60px rgba(0, 0, 0, 0.4),
      0 8px 24px rgba(7, 255, 114, 0.2),
      inset 0 1px 0 rgba(7, 255, 114, 0.2)
    `,

    "& .tournament-image": {
      transform: "scale(1.1)",
    },

    "& .tournament-title": {
      background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },

    "& .action-buttons .MuiButton-root": {
      transform: "translateY(-2px)",
    },
  },
}));

const ImageContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  height: "220px",
  overflow: "hidden",
  borderRadius: "20px 20px 0 0",
}));

const TournamentImage = styled(CardMedia)(({ theme }) => ({
  height: "100%",
  transition: "transform 0.4s ease",
  filter: "brightness(0.9)",
}));

const ImageOverlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  background: `linear-gradient(transparent, rgba(0, 0, 0, 0.9))`,
  color: "#ffffff",
  padding: theme.spacing(2),
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
}));

const PriceTag = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "2rem",
  textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",
}));

const StatusBadge = styled(Chip)(({ theme, status }) => {
  const statusStyles = {
    open: {
      bg: "rgba(7, 255, 114, 0.2)",
      color: "#07ff72",
      border: "1px solid rgba(7, 255, 114, 0.4)",
      icon: faCheckCircle,
    },
    upcoming: {
      bg: "rgba(3, 169, 244, 0.2)",
      color: "#03a9f4",
      border: "1px solid rgba(3, 169, 244, 0.4)",
      icon: faStopwatch,
    },
    "upcoming-disabled": {
      bg: "rgba(3, 169, 244, 0.2)",
      color: "#03a9f4",
      border: "1px solid rgba(3, 169, 244, 0.4)",
      icon: faStopwatch,
    },
    competing: {
      bg: "rgba(255, 152, 0, 0.2)",
      color: "#ff9800",
      border: "1px solid rgba(255, 152, 0, 0.4)",
      icon: faTrophy,
    },
    closed: {
      bg: "rgba(244, 67, 54, 0.2)",
      color: "#f44336",
      border: "1px solid rgba(244, 67, 54, 0.4)",
      icon: faTimes,
    },
    disable: {
      bg: "rgba(158, 158, 158, 0.2)",
      color: "#9e9e9e",
      border: "1px solid rgba(158, 158, 158, 0.4)",
      icon: faExclamationTriangle,
    },
  };

  const style = statusStyles[status] || statusStyles.open;

  return {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 2,
    backgroundColor: style.bg,
    color: style.color,
    border: style.border,
    fontWeight: 700,
    fontSize: "0.75rem",
    textTransform: "uppercase",
    height: "32px",
    borderRadius: "16px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",

    "& .MuiChip-label": {
      padding: "0 12px",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },

    "& .MuiChip-icon": {
      fontSize: "14px",
      marginLeft: "4px",
      marginRight: "-4px",
    },
  };
});

const CardContentStyled = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
}));

const TournamentTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1.5rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(2),
  paddingTop: "4px",
  paddingBottom: "4px",
  transition: "all 0.3s ease",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "visible",
  wordBreak: "break-word",
  hyphens: "auto",
}));

const DateInfo = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

const DateRow = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(1),
  color: "#ffffff",
  opacity: 0.9,
  fontSize: "0.875rem",

  "&:last-child": {
    marginBottom: 0,
  },
}));

const DateIcon = styled(Box)(({ theme }) => ({
  width: "20px",
  height: "20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#07ff72",
}));

const QuotaSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

const QuotaHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(1),
}));

const QuotaLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.875rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
}));

const QuotaValue = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "0.875rem",
}));

const StyledLinearProgress = styled(LinearProgress)(
  ({ theme, quotaProgress }) => ({
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(7, 255, 114, 0.1)",

    "& .MuiLinearProgress-bar": {
      borderRadius: 4,
      background:
        quotaProgress >= 80
          ? `linear-gradient(90deg, #f44336, #d32f2f)`
          : quotaProgress >= 50
          ? `linear-gradient(90deg, #ff9800, #f57c00)`
          : `linear-gradient(90deg, #07ff72, #05cc5b)`,
      boxShadow: `0 0 10px ${
        quotaProgress >= 80
          ? "rgba(244, 67, 54, 0.3)"
          : quotaProgress >= 50
          ? "rgba(255, 152, 0, 0.3)"
          : "rgba(7, 255, 114, 0.3)"
      }`,
    },
  })
);

const AlertStyled = styled(Alert)(({ theme, severity }) => {
  const severityColors = {
    info: {
      bg: "rgba(3, 169, 244, 0.1)",
      border: "rgba(3, 169, 244, 0.3)",
      color: "#03a9f4",
    },
    warning: {
      bg: "rgba(255, 152, 0, 0.1)",
      border: "rgba(255, 152, 0, 0.3)",
      color: "#ff9800",
    },
    success: {
      bg: "rgba(7, 255, 114, 0.1)",
      border: "rgba(7, 255, 114, 0.3)",
      color: "#07ff72",
    },
    error: {
      bg: "rgba(244, 67, 54, 0.1)",
      border: "rgba(244, 67, 54, 0.3)",
      color: "#f44336",
    },
  };

  const colors = severityColors[severity] || severityColors.info;

  return {
    backgroundColor: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.color,
    borderRadius: "8px",
    marginBottom: theme.spacing(1.5),
    padding: "4px 12px",
    fontSize: "0.75rem",

    "& .MuiAlert-icon": {
      color: colors.color,
      fontSize: "16px",
    },

    "& .MuiAlert-message": {
      padding: 0,
      fontSize: "0.75rem",
      fontWeight: 600,
    },
  };
});

const ChipContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  flexWrap: "wrap",
  marginBottom: theme.spacing(2),
  alignItems: "center",
  justifyContent: "flex-start",

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.5),
    justifyContent: "center",
  },
}));

const InfoChip = styled(Chip)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.1)",
  color: "#07ff72",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  fontSize: "0.75rem",
  fontWeight: 600,
  height: "32px",
  minWidth: "120px",
  borderRadius: "16px",
  transition: "all 0.3s ease",

  "& .MuiChip-label": {
    padding: "0 12px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "140px",
  },

  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.2)",
    borderColor: "#07ff72",
    transform: "translateY(-1px)",
    boxShadow: "0 2px 8px rgba(7, 255, 114, 0.3)",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "0.7rem",
    height: "28px",
    minWidth: "100px",

    "& .MuiChip-label": {
      padding: "0 10px",
      maxWidth: "120px",
    },
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.65rem",
    height: "24px",
    minWidth: "80px",

    "& .MuiChip-label": {
      padding: "0 8px",
      maxWidth: "100px",
    },
  },
}));

const ActionButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  marginTop: "auto",
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: "linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)",
        color: "#122034",
        hoverBg: "linear-gradient(135deg, #05cc5b 0%, #07ff72 100%)",
        shadow: "0 4px 15px rgba(7, 255, 114, 0.4)",
      },
      secondary: {
        bg: "transparent",
        color: "#ffffff",
        border: "2px solid rgba(7, 255, 114, 0.4)",
        hoverBg: "rgba(7, 255, 114, 0.1)",
        shadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
      },
      disabled: {
        bg: "rgba(158, 158, 158, 0.2)",
        color: "rgba(255, 255, 255, 0.5)",
        border: "2px solid rgba(158, 158, 158, 0.3)",
        hoverBg: "rgba(158, 158, 158, 0.2)",
        shadow: "none",
      },
    };

    const style = variants[buttonVariant];

    return {
      background: style.bg,
      color: style.color,
      border: style.border || "none",
      fontWeight: 600,
      fontSize: "0.875rem",
      textTransform: "none",
      borderRadius: "10px",
      padding: theme.spacing(1, 2),
      minHeight: "40px",
      flex: 1,
      boxShadow: style.shadow,
      transition: "all 0.3s ease",

      "&:hover": {
        background: style.hoverBg,
        transform: buttonVariant !== "disabled" ? "translateY(-2px)" : "none",
        boxShadow:
          buttonVariant !== "disabled"
            ? buttonVariant === "primary"
              ? "0 6px 20px rgba(7, 255, 114, 0.5)"
              : "0 6px 20px rgba(7, 255, 114, 0.2)"
            : style.shadow,
      },

      "&:active": {
        transform: buttonVariant !== "disabled" ? "translateY(0)" : "none",
      },
    };
  }
);

const EmptyState = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "400px",
  textAlign: "center",
  color: "#ffffff",
  padding: theme.spacing(4),
}));

const EmptyIcon = styled(Box)(({ theme }) => ({
  fontSize: "80px",
  color: "#07ff72",
  opacity: 0.6,
  marginBottom: theme.spacing(2),
  animation: "float 3s ease-in-out infinite",
  filter: "drop-shadow(0 0 15px rgba(7, 255, 114, 0.3))",

  "@keyframes float": {
    "0%, 100%": {
      transform: "translateY(0px)",
    },
    "50%": {
      transform: "translateY(-10px)",
    },
  },
}));

const EmptyTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1.5rem",
  marginBottom: theme.spacing(1),
}));

const EmptySubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "1rem",
  maxWidth: "400px",
}));

const LoadingSkeleton = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
}));

const GradientDivider = styled(Box)(({ theme }) => ({
  width: "100%",
  height: "2px",
  background:
    "linear-gradient(90deg, transparent, #07ff72, #05cc5b, #07ff72, transparent)",
  margin: theme.spacing(2, 0),
  position: "relative",
  boxShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
}));

const ClientTourneyMarketplace = ({
  tournaments = [],
  onViewTourney,
  onRegisterTourney,
  loading = false,
}) => {
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("startDate");

  // Función para determinar el estado del registro
  const getRegistrationStatus = (tournament) => {
    const now = new Date();
    const registrationStart = new Date(tournament.registrationStartDate);
    const registrationEnd = new Date(tournament.registrationEndDate);
    const tournamentStart = new Date(tournament.tournamentStartDate);
    const tournamentEnd = new Date(tournament.tournamentEndDate);

    let temporalStatus;
    if (now < registrationStart) {
      temporalStatus = "upcoming";
    } else if (now >= registrationStart && now <= registrationEnd) {
      temporalStatus = "open";
    } else if (
      now > registrationEnd &&
      now >= tournamentStart &&
      now <= tournamentEnd
    ) {
      temporalStatus = "competing";
    } else {
      temporalStatus = "closed";
    }

    if (tournament.registration === "disabled") {
      if (temporalStatus === "competing") {
        return "competing";
      }
      if (temporalStatus === "upcoming") {
        return "upcoming-disabled";
      }
      return "disable";
    }

    return temporalStatus;
  };

  // Función para obtener el texto del estado
  const getStatusText = (status) => {
    switch (status) {
      case "open":
        return "Registro Abierto";
      case "upcoming":
        return "Próximamente";
      case "upcoming-disabled":
        return "Próximamente";
      case "competing":
        return "En Competencia";
      case "closed":
        return "Solo Vista";
      case "disable":
        return "Solo Vista";
      default:
        return "Desconocido";
    }
  };

  // Calcular días restantes
  const getDaysRemaining = (dateString) => {
    if (!dateString) return null;
    const targetDate = new Date(dateString);
    const now = new Date();
    const diffTime = targetDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Obtener mensaje de días restantes según el estado
  const getDaysMessage = (tournament, status) => {
    const now = new Date();

    if (status === "upcoming" || status === "upcoming-disabled") {
      const daysToRegisterStart = getDaysRemaining(
        tournament.registrationStartDate
      );
      if (daysToRegisterStart > 0) {
        return {
          message:
            daysToRegisterStart === 1
              ? "El registro abre mañana"
              : `Registro abre en ${daysToRegisterStart} días`,
          severity: "info",
        };
      }
    }

    if (status === "competing") {
      const daysToTournamentEnd = getDaysRemaining(
        tournament.tournamentEndDate
      );
      if (daysToTournamentEnd > 0) {
        return {
          message:
            daysToTournamentEnd === 1
              ? "Competencia termina mañana"
              : `Competencia termina en ${daysToTournamentEnd} días`,
          severity: "warning",
        };
      }
    }

    if (status === "open") {
      const daysToRegisterEnd = getDaysRemaining(
        tournament.registrationEndDate
      );
      if (daysToRegisterEnd > 0) {
        return {
          message:
            daysToRegisterEnd === 1
              ? "Último día de registro"
              : `${daysToRegisterEnd} días para registrarse`,
          severity: "warning",
        };
      }
    }

    return null;
  };

  // Calcular progreso de cupos
  const getQuotaProgress = (tournament) => {
    const registered = tournament.competitors?.length || 0;
    const total = tournament.quotas || 1;
    return (registered / total) * 100;
  };

  // Filtrar y ordenar torneos
  const filteredTournaments = tournaments
    .filter((tournament) => {
      const matchesSearch = tournament.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesPrice = priceFilter
        ? tournament.price <= parseInt(priceFilter)
        : true;
      const status = getRegistrationStatus(tournament);
      const matchesStatus = statusFilter ? status === statusFilter : true;

      return matchesSearch && matchesPrice && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price":
          return a.price - b.price;
        case "startDate":
          return (
            new Date(a.tournamentStartDate) - new Date(b.tournamentStartDate)
          );
        case "title":
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

  // Renderizar skeleton loading
  const renderLoadingSkeleton = () => (
    <Grid container spacing={3}>
      {[...Array(6)].map((_, index) => (
        <Grid item xs={12} sm={6} lg={4} key={index}>
          <Card
            sx={{ height: "100%", borderRadius: "20px", overflow: "hidden" }}
          >
            <LoadingSkeleton>
              <Skeleton variant="rectangular" height={220} />
              <CardContent>
                <Skeleton variant="text" height={40} sx={{ mb: 2 }} />
                <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
                <Skeleton variant="text" height={20} sx={{ mb: 2 }} />
                <Skeleton variant="rectangular" height={8} sx={{ mb: 2 }} />
                <Box display="flex" gap={1}>
                  <Skeleton
                    variant="rectangular"
                    height={40}
                    sx={{ flex: 1, borderRadius: "10px" }}
                  />
                  <Skeleton
                    variant="rectangular"
                    height={40}
                    sx={{ flex: 1, borderRadius: "10px" }}
                  />
                </Box>
              </CardContent>
            </LoadingSkeleton>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <PageContainer maxWidth="xl">
      {/* Header */}
      <Fade in timeout={800}>
        <PageHeader>
          <PageTitle variant="h1">PARTICIPA EN TORNEOS</PageTitle>
          <PageSubtitle variant="h6">
            Descubre y participa en nuestros emocionantes torneos de trading
          </PageSubtitle>
        </PageHeader>
      </Fade>

      <Stack
        sx={{
          display: "flex",
          alignItems: "flex-end",
          flexDirection: "column",
        }}
      >
        <Box sx={{ width: 180 }}>
          <StyledTextField
            select
            fullWidth
            size="small"
            label="Estado"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="">Todos</MenuItem>
            <MenuItem value="open">Registro Abierto</MenuItem>
            <MenuItem value="upcoming">Próximamente</MenuItem>
            <MenuItem value="competing">En Competencia</MenuItem>
            <MenuItem value="closed">Terminados</MenuItem>
          </StyledTextField>
        </Box>
        <GradientDivider />
      </Stack>

      {/* Loading */}
      {loading && renderLoadingSkeleton()}

      {/* Lista de torneos */}
      {!loading && (
        <>
          {filteredTournaments.length === 0 ? (
            <Fade in timeout={600}>
              <EmptyState>
                <EmptyIcon>
                  <FontAwesomeIcon icon={faRocket} />
                </EmptyIcon>
                <EmptyTitle>No se encontraron torneos</EmptyTitle>
                <EmptySubtitle>
                  Prueba ajustando los filtros de búsqueda o vuelve más tarde
                  para descubrir nuevos torneos
                </EmptySubtitle>
              </EmptyState>
            </Fade>
          ) : (
            <Grid container spacing={3}>
              {filteredTournaments.map((tournament, index) => {
                const status = getRegistrationStatus(tournament);
                const quotaProgress = getQuotaProgress(tournament);
                const isRegistrationDisabled =
                  tournament.registration === "disabled" ||
                  status === "closed" ||
                  status === "competing" ||
                  status === "upcoming-disabled";
                const daysMessage = getDaysMessage(tournament, status);

                return (
                  <Grid item xs={12} sm={6} lg={4} key={tournament._id}>
                    <Zoom
                      in
                      timeout={600}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <TournamentCard>
                        {/* Badge de estado */}
                        <StatusBadge
                          status={status}
                          label={
                            <Box display="flex" alignItems="center" gap={0.5}>
                              <FontAwesomeIcon
                                icon={
                                  status === "open"
                                    ? faCheckCircle
                                    : status === "upcoming" ||
                                      status === "upcoming-disabled"
                                    ? faStopwatch
                                    : status === "competing"
                                    ? faTrophy
                                    : status === "closed"
                                    ? faTimes
                                    : faExclamationTriangle
                                }
                                style={{ fontSize: "12px" }}
                              />
                              {getStatusText(status)}
                            </Box>
                          }
                          size="small"
                        />

                        {/* Imagen del torneo */}
                        <ImageContainer>
                          {tournament.image ? (
                            <TournamentImage
                              className="tournament-image"
                              component="img"
                              image={tournament.image}
                              alt={tournament.title}
                            />
                          ) : (
                            <Box
                              sx={{
                                height: "100%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: `linear-gradient(135deg, 
                                  rgba(7, 255, 114, 0.1) 0%, 
                                  rgba(5, 204, 91, 0.1) 100%)`,
                              }}
                            >
                              <FontAwesomeIcon
                                icon={faTrophy}
                                style={{
                                  fontSize: "60px",
                                  color: "#07ff72",
                                  opacity: 0.6,
                                }}
                              />
                            </Box>
                          )}

                          {/* Overlay con precio */}
                          <ImageOverlay>
                            <PriceTag>
                              <FontAwesomeIcon
                                icon={faDollarSign}
                                style={{ fontSize: "1.5rem" }}
                              />
                              {tournament.price || "GRATIS"}
                            </PriceTag>
                            {status === "competing" && (
                              <Box
                                display="flex"
                                alignItems="center"
                                gap={0.5}
                                color="#ff9800"
                              >
                                <FontAwesomeIcon
                                  icon={faFire}
                                  style={{ fontSize: "16px" }}
                                />
                                <Typography variant="caption" fontWeight="bold">
                                  ACTIVO
                                </Typography>
                              </Box>
                            )}
                          </ImageOverlay>
                        </ImageContainer>

                        <CardContentStyled>
                          {/* Título */}
                          <TournamentTitle
                            className="tournament-title"
                            variant="h5"
                          >
                            {tournament.title}
                          </TournamentTitle>

                          {/* Fechas importantes */}
                          <DateInfo>
                            <DateRow>
                              <DateIcon>
                                <FontAwesomeIcon
                                  icon={faCalendarAlt}
                                  style={{ fontSize: "14px" }}
                                />
                              </DateIcon>
                              <Typography variant="body2">
                                <strong>Registro:</strong>{" "}
                                {formatDate4(tournament.registrationStartDate)}{" "}
                                - {formatDate4(tournament.registrationEndDate)}
                              </Typography>
                            </DateRow>
                            <DateRow>
                              <DateIcon>
                                <FontAwesomeIcon
                                  icon={faStopwatch}
                                  style={{ fontSize: "14px" }}
                                />
                              </DateIcon>
                              <Typography variant="body2">
                                <strong>Torneo:</strong>{" "}
                                {formatDate4(tournament.tournamentStartDate)} -{" "}
                                {formatDate4(tournament.tournamentEndDate)}
                              </Typography>
                            </DateRow>
                          </DateInfo>

                          {/* Mensaje de días restantes */}
                          {daysMessage && (
                            <AlertStyled
                              severity={daysMessage.severity}
                              sx={{
                                justifyContent: "center",
                                alignItems: "center",
                              }}
                            >
                              <Typography>{daysMessage.message}</Typography>
                            </AlertStyled>
                          )}

                          {/* Progreso de cupos */}
                          <QuotaSection>
                            <QuotaHeader>
                              <QuotaLabel>
                                <FontAwesomeIcon
                                  icon={faUsers}
                                  style={{ fontSize: "14px" }}
                                />
                                Participantes
                              </QuotaLabel>
                              <QuotaValue>
                                {tournament.competitors?.length || 0}/
                                {tournament.quotas}
                              </QuotaValue>
                            </QuotaHeader>
                            <StyledLinearProgress
                              variant="determinate"
                              value={quotaProgress}
                              quotaProgress={quotaProgress}
                            />
                          </QuotaSection>

                          {/* Información adicional */}
                          <ChipContainer>
                            {tournament.idVarEvaluate && (
                              <InfoChip
                                label={
                                  tournament.idVarEvaluate.name || "Variable"
                                }
                                size="small"
                                variant="outlined"
                              />
                            )}
                            {tournament.idRules && (
                              <InfoChip
                                label={tournament.idRules.phasename || "Reglas"}
                                size="small"
                                variant="outlined"
                              />
                            )}
                            {tournament.registration === "disabled" && (
                              <InfoChip
                                label="Restringido"
                                size="small"
                                variant="outlined"
                              />
                            )}
                          </ChipContainer>

                          {/* Botones de acción */}
                          <ActionButtons className="action-buttons">
                            <ActionButton
                              variant="secondary"
                              startIcon={
                                <FontAwesomeIcon
                                  icon={faEye}
                                  style={{ fontSize: "14px" }}
                                />
                              }
                              onClick={() =>
                                onViewTourney && onViewTourney(tournament)
                              }
                            >
                              Ver Detalles
                            </ActionButton>

                            {!isRegistrationDisabled && status === "open" ? (
                              <ActionButton
                                variant={
                                  quotaProgress >= 100 ? "disabled" : "primary"
                                }
                                startIcon={
                                  <FontAwesomeIcon
                                    icon={faUserPlus}
                                    style={{ fontSize: "14px" }}
                                  />
                                }
                                onClick={() =>
                                  onRegisterTourney &&
                                  onRegisterTourney(tournament)
                                }
                                disabled={quotaProgress >= 100}
                              >
                                {quotaProgress >= 100 ? "Lleno" : "Registrarse"}
                              </ActionButton>
                            ) : (
                              <ActionButton variant="disabled" disabled>
                                {status === "upcoming"
                                  ? "Próximamente"
                                  : status === "upcoming-disabled"
                                  ? "Próximamente"
                                  : status === "competing"
                                  ? "En Competencia"
                                  : status === "closed"
                                  ? "Cerrado"
                                  : tournament.registration === "disabled"
                                  ? "Solo Vista"
                                  : "No Disponible"}
                              </ActionButton>
                            )}
                          </ActionButtons>
                        </CardContentStyled>
                      </TournamentCard>
                    </Zoom>
                  </Grid>
                );
              })}
            </Grid>
          )}
        </>
      )}
    </PageContainer>
  );
};

export default ClientTourneyMarketplace;
