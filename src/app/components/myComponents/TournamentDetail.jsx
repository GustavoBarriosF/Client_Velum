import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Chip,
  Button,
  Card,
  CardContent,
  CardMedia,
  Divider,
  LinearProgress,
  Alert,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Container,
  Breadcrumbs,
  Link,
  Fade,
  Slide,
  Zoom,
  Collapse,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { formatDate4 } from "@/utils/formatDate";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrophy,
  faArrowLeft,
  faHome,
  faGamepad,
  faCoins,
  faUsers,
  faCalendarAlt,
  faStopwatch,
  faUserPlus,
  faEye,
  faExclamationTriangle,
  faCheckCircle,
  faTimes,
  faFire,
  faRocket,
  faClipboardList,
  faShieldAlt,
  faBalanceScale,
  faTrendingUp,
  faInfoCircle,
  faAward,
  faClock,
  faBullseye,
  faChartBar,
  faAngleUp,
  faAngleDown,
  faArrowTrendDown,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const DetailContainer = styled(Container)(({ theme }) => ({
  minHeight: "100vh",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 50%,
    rgba(18, 32, 52, 0.95) 100%)`,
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

const NavigationSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

const BackButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, rgba(7, 255, 114, 0.1), rgba(5, 204, 91, 0.05))`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  color: "#ffffff",
  borderRadius: "12px",
  padding: theme.spacing(1, 2),
  fontWeight: 600,
  textTransform: "none",
  transition: "all 0.3s ease",
  backdropFilter: "blur(10px)",

  "&:hover": {
    background: `linear-gradient(135deg, rgba(7, 255, 114, 0.2), rgba(5, 204, 91, 0.1))`,
    borderColor: "#07ff72",
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",
  },
}));

const StyledBreadcrumbs = styled(Breadcrumbs)(({ theme }) => ({
  "& .MuiBreadcrumbs-separator": {
    color: "#07ff72",
    fontSize: "1rem",
  },

  "& .MuiLink-root": {
    color: "#ffffff",
    opacity: 0.8,
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.5),
    transition: "all 0.3s ease",

    "&:hover": {
      color: "#07ff72",
      opacity: 1,
    },
  },

  "& .MuiTypography-root": {
    color: "#07ff72",
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.5),
  },
}));

const HeroCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "24px",
  marginBottom: theme.spacing(4),
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.4),
    0 10px 30px rgba(7, 255, 114, 0.1),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5b 50%, 
      #07ff72 100%)`,
    borderRadius: "24px 24px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const HeroImageContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  height: "450px",
  overflow: "hidden",
}));

const HeroImage = styled(CardMedia)(({ theme }) => ({
  height: "100%",
  transition: "transform 0.6s ease",
  filter: "brightness(0.7)",

  "&:hover": {
    transform: "scale(1.05)",
  },
}));

const StatusBadge = styled(Chip)(({ theme, status }) => {
  const statusStyles = {
    open: {
      bg: "rgba(7, 255, 114, 0.2)",
      color: "#07ff72",
      border: "1px solid rgba(7, 255, 114, 0.4)",
    },
    upcoming: {
      bg: "rgba(3, 169, 244, 0.2)",
      color: "#03a9f4",
      border: "1px solid rgba(3, 169, 244, 0.4)",
    },
    "upcoming-disabled": {
      bg: "rgba(3, 169, 244, 0.2)",
      color: "#03a9f4",
      border: "1px solid rgba(3, 169, 244, 0.4)",
    },
    competing: {
      bg: "rgba(255, 152, 0, 0.2)",
      color: "#ff9800",
      border: "1px solid rgba(255, 152, 0, 0.4)",
    },
    closed: {
      bg: "rgba(244, 67, 54, 0.2)",
      color: "#f44336",
      border: "1px solid rgba(244, 67, 54, 0.4)",
    },
    disable: {
      bg: "rgba(158, 158, 158, 0.2)",
      color: "#9e9e9e",
      border: "1px solid rgba(158, 158, 158, 0.4)",
    },
  };

  const style = statusStyles[status] || statusStyles.open;

  return {
    position: "absolute",
    top: 24,
    left: 24,
    zIndex: 2,
    backgroundColor: style.bg,
    color: style.color,
    border: style.border,
    fontWeight: 700,
    fontSize: "0.875rem",
    textTransform: "uppercase",
    height: "36px",
    borderRadius: "18px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",

    "& .MuiChip-label": {
      padding: "0 16px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
  };
});

const HeroOverlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  background: `linear-gradient(transparent, rgba(0, 0, 0, 0.9))`,
  color: "#ffffff",
  padding: theme.spacing(5, 4, 4, 4),
  minHeight: "200px",
  display: "flex",
  alignItems: "flex-end",
}));

const HeroTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "3rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(2),
  paddingTop: "8px",
  paddingBottom: "8px",
  filter: "drop-shadow(0 0 30px rgba(7, 255, 114, 0.3))",
  letterSpacing: "1px",
  overflow: "visible",

  [theme.breakpoints.down("md")]: {
    fontSize: "2.5rem",
    lineHeight: 1.3,
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "2rem",
    lineHeight: 1.4,
  },
}));

const HeroSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.25rem",
  fontWeight: 500,
  opacity: 0.9,
  marginBottom: theme.spacing(2),
}));

const PriceDisplay = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "3rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  filter: "drop-shadow(0 0 20px rgba(7, 255, 114, 0.3))",

  [theme.breakpoints.down("sm")]: {
    fontSize: "2.5rem",
  },
}));

const InfoChip = styled(Chip)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.1)",
  color: "#07ff72",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  fontWeight: 600,
  fontSize: "0.875rem",
  height: "36px",
  minWidth: "140px",
  backdropFilter: "blur(10px)",
  borderRadius: "18px",
  transition: "all 0.3s ease",

  "& .MuiChip-label": {
    padding: "0 16px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "180px",
  },

  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.2)",
    borderColor: "#07ff72",
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "0.75rem",
    height: "32px",
    minWidth: "120px",

    "& .MuiChip-label": {
      padding: "0 12px",
      maxWidth: "150px",
    },
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.7rem",
    height: "28px",
    minWidth: "100px",

    "& .MuiChip-label": {
      padding: "0 10px",
      maxWidth: "120px",
    },
  },
}));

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
    borderRadius: "16px",
    marginBottom: theme.spacing(4),
    fontSize: "1.1rem",

    "& .MuiAlert-icon": {
      color: colors.color,
    },

    "& .MuiAlert-message": {
      fontWeight: 600,
      fontSize: "inherit",
    },
  };
});

const SectionCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
  marginBottom: theme.spacing(4),
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 4px 16px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
  `,
  transition: "all 0.3s ease",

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
    transform: "translateY(-4px)",
    boxShadow: `
      0 12px 40px rgba(0, 0, 0, 0.4),
      0 6px 20px rgba(7, 255, 114, 0.1),
      inset 0 1px 0 rgba(7, 255, 114, 0.15)
    `,
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.75rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(3),
  paddingTop: "4px",
  paddingBottom: "4px",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",
  overflow: "visible",
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",
}));

const DateBox = styled(Box)(({ theme, variant = "primary" }) => {
  const variants = {
    primary: {
      bg: "rgba(7, 255, 114, 0.1)",
      border: "rgba(7, 255, 114, 0.3)",
      iconColor: "#07ff72",
    },
    warning: {
      bg: "rgba(255, 152, 0, 0.1)",
      border: "rgba(255, 152, 0, 0.3)",
      iconColor: "#ff9800",
    },
  };

  const colors = variants[variant];

  return {
    padding: theme.spacing(3),
    borderRadius: "16px",
    background: colors.bg,
    border: `2px solid ${colors.border}`,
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
      height: "2px",
      background: colors.iconColor,
      boxShadow:
        variant === "primary"
          ? "0 0 10px rgba(7, 255, 114, 0.5)"
          : "0 0 10px rgba(255, 152, 0, 0.5)",
    },

    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: `0 8px 25px ${colors.border}`,
    },
  };
});

const DateLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.75rem",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "1px",
  marginBottom: theme.spacing(1),
  opacity: 0.8,
}));

const DateValue = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontSize: "1rem",
  fontWeight: 700,
}));

const PodiumCard = styled(Box)(({ theme, position = 0 }) => {
  const colors = {
    0: { bg: "rgba(255, 193, 7, 0.15)", border: "#ffc107", icon: "#ffc107" },
    1: { bg: "rgba(158, 158, 158, 0.15)", border: "#9e9e9e", icon: "#9e9e9e" },
    2: { bg: "rgba(255, 111, 97, 0.15)", border: "#ff6f61", icon: "#ff6f61" },
  };

  const color = colors[position] || colors[0];

  return {
    textAlign: "center",
    padding: theme.spacing(4),
    border: `3px solid ${color.border}`,
    borderRadius: "20px",
    background: color.bg,
    backdropFilter: "blur(10px)",
    position: "relative",
    transform: position === 0 ? "scale(1.05)" : "scale(1)",
    transition: "all 0.3s ease",

    "&:hover": {
      transform: position === 0 ? "scale(1.1)" : "scale(1.05)",
      boxShadow: `0 12px 40px ${color.border}40`,
    },

    "&::before":
      position === 0
        ? {
            content: '"👑"',
            position: "absolute",
            top: "-15px",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "2rem",
            background: color.bg,
            padding: "0 8px",
            borderRadius: "50%",
          }
        : {},
  };
});

const PodiumAvatar = styled(Avatar)(({ theme, position = 0 }) => {
  const colors = {
    0: "#ffc107",
    1: "#9e9e9e",
    2: "#ff6f61",
  };

  return {
    backgroundColor: colors[position] || colors[0],
    margin: "0 auto",
    marginBottom: theme.spacing(2),
    width: 80,
    height: 80,
    fontSize: "2rem",
    fontWeight: "bold",
    boxShadow: `0 8px 25px ${colors[position] || colors[0]}40`,
  };
});

const RulesList = styled(List)(({ theme }) => ({
  "& .MuiListItem-root": {
    padding: theme.spacing(1.5, 0),
    borderBottom: "1px solid rgba(7, 255, 114, 0.1)",

    "&:last-child": {
      borderBottom: "none",
    },
  },
}));

const RuleIcon = styled(Box)(({ theme }) => ({
  width: "48px",
  height: "48px",
  borderRadius: "12px",
  background: `linear-gradient(135deg, rgba(7, 255, 114, 0.2), rgba(5, 204, 91, 0.1))`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: theme.spacing(2),
  color: "#07ff72",
  fontSize: "20px",
}));

const SidebarCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(7, 255, 114, 0.03) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "20px",
  marginBottom: theme.spacing(4),
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 12px 40px rgba(0, 0, 0, 0.3),
    0 6px 20px rgba(7, 255, 114, 0.1),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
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
        shadow: "0 4px 15px rgba(7, 255, 114, 0.2)",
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
      fontSize: "1rem",
      textTransform: "none",
      borderRadius: "12px",
      padding: theme.spacing(1.5, 3),
      minHeight: "48px",
      width: "100%",
      marginBottom: theme.spacing(2),
      boxShadow: style.shadow,
      transition: "all 0.3s ease",

      "&:hover": {
        background: style.hoverBg,
        transform: buttonVariant !== "disabled" ? "translateY(-2px)" : "none",
        boxShadow:
          buttonVariant !== "disabled"
            ? buttonVariant === "primary"
              ? "0 6px 20px rgba(7, 255, 114, 0.5)"
              : "0 6px 20px rgba(7, 255, 114, 0.3)"
            : style.shadow,
      },

      "&:active": {
        transform: buttonVariant !== "disabled" ? "translateY(0)" : "none",
      },
    };
  }
);

const StyledLinearProgress = styled(LinearProgress)(
  ({ theme, quotaProgress }) => ({
    height: 12,
    borderRadius: 6,
    backgroundColor: "rgba(7, 255, 114, 0.1)",

    "& .MuiLinearProgress-bar": {
      borderRadius: 6,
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

const ErrorContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "400px",
  padding: theme.spacing(4),
  textAlign: "center",
}));

const ErrorIcon = styled(Box)(({ theme }) => ({
  fontSize: "4rem",
  color: "#f44336",
  marginBottom: theme.spacing(2),
  animation: "pulse 2s ease-in-out infinite",

  "@keyframes pulse": {
    "0%, 100%": {
      opacity: 1,
    },
    "50%": {
      opacity: 0.7,
    },
  },
}));

const TournamentDetail = ({
  tournament,
  onBack,
  onRegisterTourney,
  onViewLeaderboard,
}) => {
  const [expandedSections, setExpandedSections] = useState({
    rules: true,
    podium: true,
    evaluation: true,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  if (!tournament) {
    return (
      <DetailContainer maxWidth="xl">
        <Fade in timeout={600}>
          <ErrorContainer>
            <SectionCard>
              <CardContent sx={{ p: 4 }}>
                <ErrorIcon>
                  <FontAwesomeIcon icon={faExclamationTriangle} />
                </ErrorIcon>
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  color="#f44336"
                  gutterBottom
                >
                  Torneo no encontrado
                </Typography>
                <Typography
                  variant="body1"
                  color="#ffffff"
                  sx={{ opacity: 0.8 }}
                >
                  El torneo que buscas no existe o ha sido eliminado.
                </Typography>
              </CardContent>
            </SectionCard>
          </ErrorContainer>
        </Fade>
      </DetailContainer>
    );
  }

  // Funciones auxiliares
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

  const getDaysRemaining = (dateString) => {
    if (!dateString) return null;
    const targetDate = new Date(dateString);
    const now = new Date();
    const diffTime = targetDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDaysMessage = (tournament, status) => {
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

  const getQuotaProgress = (tournament) => {
    const registered = tournament.competitors?.length || 0;
    const total = tournament.quotas || 1;
    return (registered / total) * 100;
  };

  const status = getRegistrationStatus(tournament);
  const daysMessage = getDaysMessage(tournament, status);
  const quotaProgress = getQuotaProgress(tournament);
  const isRegistrationDisabled =
    tournament.registration === "disabled" ||
    status === "closed" ||
    status === "competing" ||
    status === "upcoming-disabled";

  return (
    <DetailContainer maxWidth="xl">
      {/* Navegación */}
      <Fade in timeout={400}>
        <NavigationSection>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={2}
          >
            <BackButton
              startIcon={
                <FontAwesomeIcon
                  icon={faArrowLeft}
                  style={{ fontSize: "16px" }}
                />
              }
              onClick={onBack}
            >
              Volver a Torneos
            </BackButton>

            <StyledBreadcrumbs aria-label="breadcrumb">
              <Link
                underline="hover"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onBack();
                }}
              >
                <FontAwesomeIcon icon={faHome} style={{ fontSize: "16px" }} />
                Torneos
              </Link>
              <Typography>
                <FontAwesomeIcon
                  icon={faGamepad}
                  style={{ fontSize: "16px" }}
                />
                Detalle
              </Typography>
            </StyledBreadcrumbs>
          </Box>
        </NavigationSection>
      </Fade>

      {/* Hero Section */}
      <Slide in direction="up" timeout={800}>
        <HeroCard>
          <HeroImageContainer>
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
                    style={{ fontSize: "14px" }}
                  />
                  {getStatusText(status)}
                </Box>
              }
            />

            {tournament.image ? (
              <HeroImage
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
                  style={{ fontSize: "120px", color: "#07ff72", opacity: 0.6 }}
                />
              </Box>
            )}

            <HeroOverlay>
              <Grid container alignItems="end" spacing={3}>
                <Grid item xs={12} md={8}>
                  <HeroTitle>{tournament.title}</HeroTitle>
                  <HeroSubtitle>Torneo de Trading Profesional</HeroSubtitle>
                  <Box display="flex" gap={2} flexWrap="wrap">
                    {tournament.idVarEvaluate && (
                      <InfoChip
                        label={`Evaluación: ${tournament.idVarEvaluate.name}`}
                        icon={
                          <FontAwesomeIcon
                            icon={faBullseye}
                            style={{ fontSize: "12px" }}
                          />
                        }
                      />
                    )}
                    {tournament.idRules && (
                      <InfoChip
                        label={`Fase: ${tournament.idRules.phasename}`}
                        icon={
                          <FontAwesomeIcon
                            icon={faShieldAlt}
                            style={{ fontSize: "12px" }}
                          />
                        }
                      />
                    )}
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box>
                    <PriceDisplay>
                      <FontAwesomeIcon icon={faCoins} />${tournament.price}
                    </PriceDisplay>
                    <Typography
                      variant="h6"
                      sx={{ opacity: 0.9, color: "#ffffff" }}
                    >
                      Precio de Entrada
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </HeroOverlay>
          </HeroImageContainer>
        </HeroCard>
      </Slide>

      {/* Mensaje de días restantes */}
      {daysMessage && (
        <Zoom in timeout={600}>
          <AlertStyled severity={daysMessage.severity}>
            <Box display="flex" alignItems="center" gap={1}>
              <FontAwesomeIcon
                icon={
                  daysMessage.severity === "warning"
                    ? faClock
                    : daysMessage.severity === "info"
                    ? faInfoCircle
                    : faFire
                }
                style={{ fontSize: "20px" }}
              />
              <Typography variant="h6" fontWeight="medium">
                {daysMessage.message}
              </Typography>
            </Box>
          </AlertStyled>
        </Zoom>
      )}

      <Grid container spacing={4}>
        {/* Columna principal */}
        <Grid item xs={12} lg={8}>
          {/* Fechas importantes */}
          <Fade in timeout={1000}>
            <SectionCard>
              <CardContent sx={{ p: 4 }}>
                <SectionTitle>
                  <FontAwesomeIcon icon={faCalendarAlt} />
                  Cronograma del Torneo
                </SectionTitle>
                <Grid container spacing={4}>
                  <Grid item xs={12} md={6}>
                    <DateBox variant="primary">
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        gap={1}
                        mb={2}
                      >
                        <FontAwesomeIcon
                          icon={faCalendarAlt}
                          style={{ color: "#07ff72", fontSize: "24px" }}
                        />
                        <Typography
                          variant="h6"
                          fontWeight="bold"
                          color="#ffffff"
                        >
                          Período de Registro
                        </Typography>
                      </Box>
                      <DateLabel>Desde</DateLabel>
                      <DateValue>
                        {formatDate4(tournament.registrationStartDate)}
                      </DateValue>
                      <DateLabel sx={{ mt: 2 }}>Hasta</DateLabel>
                      <DateValue>
                        {formatDate4(tournament.registrationEndDate)}
                      </DateValue>
                    </DateBox>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <DateBox variant="warning">
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        gap={1}
                        mb={2}
                      >
                        <FontAwesomeIcon
                          icon={faTrophy}
                          style={{ color: "#ff9800", fontSize: "24px" }}
                        />
                        <Typography
                          variant="h6"
                          fontWeight="bold"
                          color="#ffffff"
                        >
                          Competencia
                        </Typography>
                      </Box>
                      <DateLabel>Desde</DateLabel>
                      <DateValue>
                        {formatDate4(tournament.tournamentStartDate)}
                      </DateValue>
                      <DateLabel sx={{ mt: 2 }}>Hasta</DateLabel>
                      <DateValue>
                        {formatDate4(tournament.tournamentEndDate)}
                      </DateValue>
                    </DateBox>
                  </Grid>
                </Grid>
              </CardContent>
            </SectionCard>
          </Fade>

          {/* Premios y Podio */}
          {tournament.idPodium && (
            <Fade in timeout={1200}>
              <SectionCard>
                <CardContent sx={{ p: 4 }}>
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    mb={3}
                  >
                    <SectionTitle>
                      <FontAwesomeIcon icon={faAward} />
                      Sistema de Premios
                    </SectionTitle>
                    <IconButton
                      onClick={() => toggleSection("podium")}
                      sx={{ color: "#07ff72" }}
                    >
                      <FontAwesomeIcon
                        icon={expandedSections.podium ? faAngleUp : faAngleDown}
                        style={{ fontSize: "16px" }}
                      />
                    </IconButton>
                  </Box>

                  <Collapse in={expandedSections.podium}>
                    <Box>
                      <Typography
                        variant="body1"
                        color="#ffffff"
                        sx={{ mb: 4, opacity: 0.8 }}
                      >
                        Los mejores participantes serán recompensados con los
                        siguientes premios:
                      </Typography>
                      <Grid container spacing={3}>
                        {tournament.idPodium.positions?.map(
                          (position, index) => (
                            <Grid item xs={12} sm={4} key={position._id}>
                              <Zoom in timeout={800 + index * 200}>
                                <PodiumCard position={index}>
                                  <PodiumAvatar position={index}>
                                    {index + 1}°
                                  </PodiumAvatar>
                                  <Typography
                                    variant="h5"
                                    fontWeight="bold"
                                    color="#ffffff"
                                    gutterBottom
                                  >
                                    {position.position} Lugar
                                  </Typography>
                                  <Typography
                                    variant="h4"
                                    color="#07ff72"
                                    fontWeight="bold"
                                    gutterBottom
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      gap: 1,
                                    }}
                                  >
                                    <FontAwesomeIcon
                                      icon={faCoins}
                                      style={{ fontSize: "1.5rem" }}
                                    />
                                    ${position.idAwards.worth.toLocaleString()}
                                  </Typography>
                                  <Chip
                                    label={position.idAwards.type}
                                    sx={{
                                      bgcolor: "rgba(7, 255, 114, 0.2)",
                                      color: "#07ff72",
                                      border:
                                        "1px solid rgba(7, 255, 114, 0.4)",
                                      fontWeight: 600,
                                    }}
                                  />
                                </PodiumCard>
                              </Zoom>
                            </Grid>
                          )
                        )}
                      </Grid>
                    </Box>
                  </Collapse>
                </CardContent>
              </SectionCard>
            </Fade>
          )}

          {/* Reglas del Torneo */}
          {tournament.idRules && (
            <Fade in timeout={1400}>
              <SectionCard>
                <CardContent sx={{ p: 4 }}>
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    mb={3}
                  >
                    <SectionTitle>
                      <FontAwesomeIcon icon={faClipboardList} />
                      Reglas y Condiciones
                    </SectionTitle>
                    <IconButton
                      onClick={() => toggleSection("rules")}
                      sx={{ color: "#07ff72" }}
                    >
                      <FontAwesomeIcon
                        icon={expandedSections.rules ? faAngleUp : faAngleDown}
                        style={{ fontSize: "16px" }}
                      />
                    </IconButton>
                  </Box>

                  <Collapse in={expandedSections.rules}>
                    <Box>
                      <Typography
                        variant="body1"
                        color="#ffffff"
                        sx={{ mb: 4, opacity: 0.8 }}
                      >
                        Lee cuidadosamente las reglas antes de participar en el
                        torneo:
                      </Typography>

                      <Grid container spacing={4}>
                        <Grid item xs={12} md={6}>
                          <Typography
                            variant="h6"
                            fontWeight="bold"
                            gutterBottom
                            color="#07ff72"
                            sx={{ mb: 3 }}
                          >
                            💼 Configuración de Cuenta
                          </Typography>
                          <RulesList>
                            <ListItem sx={{ pl: 0 }}>
                              <RuleIcon>
                                <FontAwesomeIcon icon={faRocket} />
                              </RuleIcon>
                              <ListItemText
                                primary={
                                  <Typography
                                    variant="body1"
                                    fontWeight="medium"
                                    color="#ffffff"
                                  >
                                    Fase del Torneo
                                  </Typography>
                                }
                                secondary={
                                  <Typography variant="h6" color="#07ff72">
                                    {tournament.idRules.phasename}
                                  </Typography>
                                }
                              />
                            </ListItem>
                            <ListItem sx={{ pl: 0 }}>
                              <RuleIcon>
                                <FontAwesomeIcon icon={faBalanceScale} />
                              </RuleIcon>
                              <ListItemText
                                primary={
                                  <Typography
                                    variant="body1"
                                    fontWeight="medium"
                                    color="#ffffff"
                                  >
                                    Tipo de Cuenta
                                  </Typography>
                                }
                                secondary={
                                  <Typography variant="h6" color="#07ff72">
                                    {tournament.idRules.typeAccount}
                                  </Typography>
                                }
                              />
                            </ListItem>
                            <ListItem sx={{ pl: 0 }}>
                              <RuleIcon>
                                <FontAwesomeIcon icon={faClock} />
                              </RuleIcon>
                              <ListItemText
                                primary={
                                  <Typography
                                    variant="body1"
                                    fontWeight="medium"
                                    color="#ffffff"
                                  >
                                    Tiempo de Inactividad Máximo
                                  </Typography>
                                }
                                secondary={
                                  <Typography variant="h6" color="#07ff72">
                                    {tournament.idRules.inactivitytime} días
                                  </Typography>
                                }
                              />
                            </ListItem>
                          </RulesList>
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <Typography
                            variant="h6"
                            fontWeight="bold"
                            gutterBottom
                            color="#07ff72"
                            sx={{ mb: 3 }}
                          >
                            ⚠️ Límites de Riesgo
                          </Typography>
                          <RulesList>
                            <ListItem sx={{ pl: 0 }}>
                              <RuleIcon>
                                <FontAwesomeIcon icon={faArrowTrendDown} />
                              </RuleIcon>
                              <ListItemText
                                primary={
                                  <Typography
                                    variant="body1"
                                    fontWeight="medium"
                                    color="#ffffff"
                                  >
                                    Pérdida Total Máxima
                                  </Typography>
                                }
                                secondary={
                                  <Typography variant="h6" color="#f44336">
                                    {(
                                      tournament.idRules.totalloss * 100
                                    ).toFixed(1)}
                                    %
                                  </Typography>
                                }
                              />
                            </ListItem>
                            <ListItem sx={{ pl: 0 }}>
                              <RuleIcon>
                                <FontAwesomeIcon icon={faExclamationTriangle} />
                              </RuleIcon>
                              <ListItemText
                                primary={
                                  <Typography
                                    variant="body1"
                                    fontWeight="medium"
                                    color="#ffffff"
                                  >
                                    Pérdida Diaria Máxima
                                  </Typography>
                                }
                                secondary={
                                  <Typography variant="h6" color="#ff9800">
                                    {(
                                      tournament.idRules.dailyloss * 100
                                    ).toFixed(1)}
                                    %
                                  </Typography>
                                }
                              />
                            </ListItem>
                            <ListItem sx={{ pl: 0 }}>
                              <RuleIcon>
                                <FontAwesomeIcon icon={faChartBar} />
                              </RuleIcon>
                              <ListItemText
                                primary={
                                  <Typography
                                    variant="body1"
                                    fontWeight="medium"
                                    color="#ffffff"
                                  >
                                    Drawdown Máximo
                                  </Typography>
                                }
                                secondary={
                                  <Typography variant="h6" color="#03a9f4">
                                    {(
                                      tournament.idRules.maximumdrawdown * 100
                                    ).toFixed(1)}
                                    %
                                  </Typography>
                                }
                              />
                            </ListItem>
                          </RulesList>
                        </Grid>
                      </Grid>
                    </Box>
                  </Collapse>
                </CardContent>
              </SectionCard>
            </Fade>
          )}
        </Grid>

        {/* Sidebar derecho */}
        <Grid item xs={12} lg={4}>
          {/* Panel de participación */}
          <Slide in direction="left" timeout={1000}>
            <SidebarCard>
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h5"
                  gutterBottom
                  fontWeight="bold"
                  textAlign="center"
                  color="#07ff72"
                  sx={{ mb: 3 }}
                >
                  <FontAwesomeIcon
                    icon={faUsers}
                    style={{ marginRight: "8px" }}
                  />
                  Participación
                </Typography>

                <Box textAlign="center" mb={3}>
                  <Typography
                    variant="h2"
                    fontWeight="bold"
                    sx={{
                      background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {tournament.competitors?.length || 0}
                  </Typography>
                  <Typography
                    variant="h6"
                    color="#ffffff"
                    sx={{ opacity: 0.8 }}
                  >
                    de {tournament.quotas} participantes
                  </Typography>
                </Box>

                <StyledLinearProgress
                  variant="determinate"
                  value={quotaProgress}
                  quotaProgress={quotaProgress}
                  sx={{ mb: 2 }}
                />

                <Typography
                  variant="body1"
                  color="#ffffff"
                  textAlign="center"
                  gutterBottom
                  sx={{ opacity: 0.8 }}
                >
                  {quotaProgress.toFixed(1)}% de cupos ocupados
                </Typography>

                {quotaProgress >= 90 && (
                  <Alert
                    severity="warning"
                    sx={{
                      mb: 3,
                      bgcolor: "rgba(255, 152, 0, 0.1)",
                      border: "1px solid rgba(255, 152, 0, 0.3)",
                      color: "#ff9800",
                      borderRadius: "12px",
                    }}
                  >
                    <Typography variant="body2" fontWeight="medium">
                      ¡Quedan pocos cupos disponibles!
                    </Typography>
                  </Alert>
                )}

                <Box sx={{ mt: 3 }}>
                  <ActionButton
                    variant="secondary"
                    startIcon={
                      <FontAwesomeIcon
                        icon={faEye}
                        style={{ fontSize: "16px" }}
                      />
                    }
                    onClick={() =>
                      onViewLeaderboard && onViewLeaderboard(tournament)
                    }
                  >
                    Ver Tabla de Posiciones
                  </ActionButton>

                  {!isRegistrationDisabled && status === "open" ? (
                    <ActionButton
                      variant="primary"
                      startIcon={
                        <FontAwesomeIcon
                          icon={faUserPlus}
                          style={{ fontSize: "16px" }}
                        />
                      }
                      onClick={() =>
                        onRegisterTourney && onRegisterTourney(tournament)
                      }
                      disabled={quotaProgress >= 100}
                    >
                      {quotaProgress >= 100
                        ? "Torneo Lleno"
                        : "¡Registrarse Ahora!"}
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
                        ? "Torneo Cerrado"
                        : tournament.registration === "disabled"
                        ? "Registro Deshabilitado"
                        : "No Disponible"}
                    </ActionButton>
                  )}
                </Box>
              </CardContent>
            </SidebarCard>
          </Slide>

          {/* Variable de evaluación */}
          {tournament.idVarEvaluate && (
            <Slide in direction="left" timeout={1200}>
              <SidebarCard>
                <CardContent sx={{ p: 3 }}>
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    mb={2}
                  >
                    <Typography
                      variant="h6"
                      gutterBottom
                      fontWeight="bold"
                      color="#07ff72"
                    >
                      <FontAwesomeIcon
                        icon={faBullseye}
                        style={{ marginRight: "8px" }}
                      />
                      Criterio de Evaluación
                    </Typography>
                    <IconButton
                      onClick={() => toggleSection("evaluation")}
                      sx={{ color: "#07ff72" }}
                    >
                      <FontAwesomeIcon
                        icon={
                          expandedSections.evaluation ? faAngleUp : faAngleDown
                        }
                        style={{ fontSize: "16px" }}
                      />
                    </IconButton>
                  </Box>

                  <Collapse in={expandedSections.evaluation}>
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: "16px",
                        background: "rgba(7, 255, 114, 0.08)",
                        border: "2px solid rgba(7, 255, 114, 0.2)",
                        textAlign: "center",
                      }}
                    >
                      <Typography
                        variant="h6"
                        fontWeight="bold"
                        color="#07ff72"
                        gutterBottom
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 1,
                        }}
                      >
                        <FontAwesomeIcon icon={faBullseye} />
                        {tournament.idVarEvaluate.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="#ffffff"
                        sx={{ opacity: 0.8 }}
                      >
                        Los participantes serán evaluados por:{" "}
                        {tournament.idVarEvaluate.expresion}
                      </Typography>
                    </Box>
                  </Collapse>
                </CardContent>
              </SidebarCard>
            </Slide>
          )}

          {/* Información adicional */}
          <Slide in direction="left" timeout={1400}>
            <SidebarCard>
              <CardContent sx={{ p: 3 }}>
                <Typography
                  variant="h6"
                  gutterBottom
                  fontWeight="bold"
                  color="#07ff72"
                  sx={{ mb: 3 }}
                >
                  <FontAwesomeIcon
                    icon={faInfoCircle}
                    style={{ marginRight: "8px" }}
                  />
                  Información del Torneo
                </Typography>
                <Box display="flex" flexDirection="column" gap={2}>
                  <Box>
                    <Typography
                      variant="body2"
                      color="#ffffff"
                      sx={{ opacity: 0.7, mb: 1 }}
                    >
                      Estado del Torneo
                    </Typography>
                    <Chip
                      label={
                        tournament.state === "enabled" ? "Activo" : "Inactivo"
                      }
                      sx={{
                        bgcolor:
                          tournament.state === "enabled"
                            ? "rgba(7, 255, 114, 0.2)"
                            : "rgba(244, 67, 54, 0.2)",
                        color:
                          tournament.state === "enabled"
                            ? "#07ff72"
                            : "#f44336",
                        border: `1px solid ${
                          tournament.state === "enabled"
                            ? "rgba(7, 255, 114, 0.4)"
                            : "rgba(244, 67, 54, 0.4)"
                        }`,
                        fontWeight: 600,
                      }}
                    />
                  </Box>

                  <Box>
                    <Typography
                      variant="body2"
                      color="#ffffff"
                      sx={{ opacity: 0.7, mb: 1 }}
                    >
                      Estado del Registro
                    </Typography>
                    <Chip
                      label={
                        tournament.registration === "disabled"
                          ? "Deshabilitado"
                          : "Habilitado"
                      }
                      sx={{
                        bgcolor:
                          tournament.registration === "disabled"
                            ? "rgba(255, 152, 0, 0.2)"
                            : "rgba(7, 255, 114, 0.2)",
                        color:
                          tournament.registration === "disabled"
                            ? "#ff9800"
                            : "#07ff72",
                        border: `1px solid ${
                          tournament.registration === "disabled"
                            ? "rgba(255, 152, 0, 0.4)"
                            : "rgba(7, 255, 114, 0.4)"
                        }`,
                        fontWeight: 600,
                      }}
                    />
                  </Box>

                  <Divider sx={{ borderColor: "rgba(7, 255, 114, 0.2)" }} />

                  <Box>
                    <Typography
                      variant="body2"
                      color="#ffffff"
                      sx={{ opacity: 0.7, mb: 1 }}
                    >
                      Fecha de Creación
                    </Typography>
                    <Typography
                      variant="body1"
                      fontWeight="medium"
                      color="#ffffff"
                    >
                      {formatDate4(tournament.createdAt)}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography
                      variant="body2"
                      color="#ffffff"
                      sx={{ opacity: 0.7, mb: 1 }}
                    >
                      Última Actualización
                    </Typography>
                    <Typography
                      variant="body1"
                      fontWeight="medium"
                      color="#ffffff"
                    >
                      {formatDate4(tournament.updatedAt)}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </SidebarCard>
          </Slide>
        </Grid>
      </Grid>
    </DetailContainer>
  );
};

export default TournamentDetail;
