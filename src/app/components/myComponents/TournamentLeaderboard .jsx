import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import PropTypes from "prop-types";
import { getTourneyById } from "@/controllers/tourney.controller";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  IconButton,
  Button,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Breadcrumbs,
  Link,
  Alert,
  LinearProgress,
  Grid,
  Tooltip,
  Badge,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Pagination,
  Skeleton,
  ToggleButton,
  ToggleButtonGroup,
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
  faCrown,
  faSearch,
  faRefresh,
  faChartLine,
  faArrowTrendDown,
  faCircle,
  faUsers,
  faDollarSign,
  faClock,
  faMedal,
  faAward,
  faUser,
  faVenus,
  faMars,
  faGenderless,
  faCalendarAlt,
  faTableList,
  faThLarge,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const LeaderboardContainer = styled(Container)(({ theme }) => ({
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

const HeaderSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const BackButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, rgba(7, 255, 114, 0.15), rgba(5, 204, 91, 0.1))`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  color: "#07ff72",
  fontWeight: 600,
  fontSize: "0.875rem",
  textTransform: "none",
  borderRadius: "12px",
  padding: theme.spacing(1, 2),
  backdropFilter: "blur(10px)",
  transition: "all 0.3s ease",

  "&:hover": {
    background: `linear-gradient(135deg, rgba(7, 255, 114, 0.25), rgba(5, 204, 91, 0.2))`,
    borderColor: "#07ff72",
    transform: "translateY(-2px)",
    boxShadow: "0 6px 20px rgba(7, 255, 114, 0.3)",
  },
}));

const StyledBreadcrumbs = styled(Breadcrumbs)(({ theme }) => ({
  "& .MuiBreadcrumbs-li": {
    "& a": {
      color: "#ffffff",
      textDecoration: "none",
      display: "flex",
      alignItems: "center",
      gap: theme.spacing(0.5),
      padding: theme.spacing(0.5, 1),
      borderRadius: "8px",
      transition: "all 0.3s ease",

      "&:hover": {
        background: "rgba(7, 255, 114, 0.1)",
        color: "#07ff72",
        transform: "translateY(-1px)",
      },
    },
  },
  "& .MuiBreadcrumbs-separator": {
    color: "rgba(7, 255, 114, 0.5)",
  },
}));

const BreadcrumbCurrent = styled(Typography)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  color: "#07ff72",
  fontWeight: 600,
  padding: theme.spacing(0.5, 1),
  background: "rgba(7, 255, 114, 0.1)",
  borderRadius: "8px",
  border: "1px solid rgba(7, 255, 114, 0.3)",
}));

const HeaderCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "24px",
  marginBottom: theme.spacing(4),
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 12px 40px rgba(0, 0, 0, 0.4),
    0 6px 20px rgba(7, 255, 114, 0.1),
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

const HeaderContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(4),
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72 0%, #05cc5b 50%, #07ff72 100%)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "2.5rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(1),
  paddingTop: "8px",
  paddingBottom: "8px",
  textTransform: "uppercase",
  letterSpacing: "2px",
  position: "relative",
  overflow: "visible",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
  filter: "drop-shadow(0 0 15px rgba(7, 255, 114, 0.3))",

  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
    flexDirection: "column",
    gap: theme.spacing(1),
  },
}));

const TournamentTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.25rem",
  fontWeight: 600,
  marginBottom: theme.spacing(1),
  opacity: 0.9,
}));

const ParticipantCount = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1rem",
  opacity: 0.8,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
}));

const ControlsSection = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "flex-end",
  flexWrap: "wrap",
  alignItems: "center",

  [theme.breakpoints.down("md")]: {
    justifyContent: "flex-start",
  },
}));

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  "& .MuiToggleButton-root": {
    color: "#ffffff",
    border: "1px solid rgba(7, 255, 114, 0.3)",
    borderRadius: "8px",
    padding: theme.spacing(0.75, 1.5),
    transition: "all 0.3s ease",

    "&:hover": {
      background: "rgba(7, 255, 114, 0.1)",
      borderColor: "rgba(7, 255, 114, 0.5)",
    },

    "&.Mui-selected": {
      background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
      color: "#122034",
      borderColor: "#07ff72",
      fontWeight: 600,

      "&:hover": {
        background: `linear-gradient(135deg, #05cc5b, #07ff72)`,
      },
    },
  },
}));

const RefreshButton = styled(IconButton)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  color: "#122034",
  width: "40px",
  height: "40px",
  borderRadius: "12px",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",

  "&:hover": {
    background: `linear-gradient(135deg, #05cc5b, #07ff72)`,
    transform: "translateY(-2px) rotate(180deg)",
    boxShadow: "0 6px 20px rgba(7, 255, 114, 0.4)",
  },

  "&:disabled": {
    background: "rgba(158, 158, 158, 0.2)",
    color: "rgba(255, 255, 255, 0.5)",
    transform: "none",
    boxShadow: "none",
  },
}));

const FiltersSection = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(2),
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

const StyledFormControl = styled(FormControl)(({ theme }) => ({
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

const LastUpdateInfo = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  marginTop: theme.spacing(2),
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "0.875rem",
}));

const LoadingSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

const StyledLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 6,
  borderRadius: 3,
  backgroundColor: "rgba(7, 255, 114, 0.1)",

  "& .MuiLinearProgress-bar": {
    borderRadius: 3,
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
  },
}));

const LoadingText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  textAlign: "center",
  marginTop: theme.spacing(1),
  opacity: 0.8,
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
    backdropFilter: "blur(10px)",

    "& .MuiAlert-icon": {
      color: colors.color,
    },

    "& .MuiAlert-message": {
      fontWeight: 600,
      fontSize: "1rem",
    },
  };
});

const TableContainerStyled = styled(TableContainer)(({ theme }) => ({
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

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(5, 204, 91, 0.1) 100%)`,

  "& .MuiTableCell-head": {
    color: "#07ff72",
    fontWeight: 700,
    fontSize: "0.875rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
    padding: theme.spacing(2),
  },
}));

const StyledTableRow = styled(TableRow)(
  ({ theme, position = 0, isCurrentUser = false }) => {
    const getPositionStyle = (pos) => {
      switch (pos) {
        case 1:
          return {
            bg: "rgba(255, 215, 0, 0.08)",
            border: "rgba(255, 215, 0, 0.4)",
            color: "#ffd700",
          };
        case 2:
          return {
            bg: "rgba(192, 192, 192, 0.08)",
            border: "rgba(192, 192, 192, 0.4)",
            color: "#c0c0c0",
          };
        case 3:
          return {
            bg: "rgba(205, 127, 50, 0.08)",
            border: "rgba(205, 127, 50, 0.4)",
            color: "#cd7f32",
          };
        default:
          return {
            bg: "transparent",
            border: "transparent",
            color: "#ffffff",
          };
      }
    };

    const style = getPositionStyle(position);

    return {
      backgroundColor: isCurrentUser ? "rgba(7, 255, 114, 0.15)" : style.bg,
      borderLeft: isCurrentUser
        ? "4px solid #07ff72"
        : position <= 3
        ? `4px solid ${style.border}`
        : "none",
      transition: "all 0.3s ease",
      cursor: "pointer",
      position: "relative",

      ...(isCurrentUser && {
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-2px",
          left: 0,
          right: 0,
          height: "2px",
          background: "rgba(7, 255, 114, 0.5)",
        },
      }),

      "&:hover": {
        backgroundColor: isCurrentUser
          ? "rgba(7, 255, 114, 0.25)"
          : "rgba(7, 255, 114, 0.05)",
        transform: "translateX(4px)",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
      },

      "& .MuiTableCell-body": {
        color: "#ffffff",
        borderBottom: "1px solid rgba(7, 255, 114, 0.1)",
        padding: theme.spacing(1.5),
      },
    };
  }
);

const PositionCell = styled(Box)(
  ({ theme, position = 0, isCurrentUser = false }) => {
    const getPositionColor = (pos) => {
      if (isCurrentUser && pos > 20) return "#07ff72";
      switch (pos) {
        case 1:
          return "#ffd700";
        case 2:
          return "#c0c0c0";
        case 3:
          return "#cd7f32";
        default:
          return "#ffffff";
      }
    };

    return {
      display: "flex",
      alignItems: "center",
      gap: theme.spacing(1),
      color: getPositionColor(position),
    };
  }
);

const PositionNumber = styled(Typography)(
  ({ theme, position = 0, isCurrentUser = false }) => {
    const getPositionColor = (pos) => {
      if (isCurrentUser && pos > 20) return "#07ff72";
      switch (pos) {
        case 1:
          return "#ffd700";
        case 2:
          return "#c0c0c0";
        case 3:
          return "#cd7f32";
        default:
          return "#ffffff";
      }
    };

    return {
      fontWeight: 800,
      fontSize: "1.25rem",
      color: getPositionColor(position),
      textShadow:
        position <= 3 || (isCurrentUser && position > 20)
          ? "0 2px 4px rgba(0, 0, 0, 0.3)"
          : "none",
    };
  }
);

const ParticipantCell = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    width: 12,
    height: 12,
    borderRadius: "50%",
    border: "2px solid #122034",
    minWidth: "auto",
    padding: 0,
  },
}));

const ParticipantInfo = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const ParticipantName = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "1rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.25),
}));

const ParticipantDetails = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "0.875rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
}));

const BalanceValue = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1.25rem",
  textAlign: "right",
}));

const ProfitSection = styled(Box)(({ theme }) => ({
  textAlign: "right",
}));

const ProfitValue = styled(Typography)(({ theme, isPositive = true }) => ({
  color: isPositive ? "#07ff72" : "#f44336",
  fontWeight: 600,
  fontSize: "1rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.25),
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: theme.spacing(0.5),
}));

const ProfitPercentage = styled(Typography)(({ theme, isPositive = true }) => ({
  color: isPositive ? "#07ff72" : "#f44336",
  fontSize: "0.875rem",
  fontWeight: 500,
  opacity: 0.9,
}));

const CompactCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "16px",
  padding: theme.spacing(2),
  height: "100%",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.3s ease",
  boxShadow: `
    0 4px 20px rgba(0, 0, 0, 0.3),
    0 2px 8px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5b 50%, 
      #07ff72 100%)`,
    borderRadius: "16px 16px 0 0",
    boxShadow: "0 0 8px rgba(7, 255, 114, 0.3)",
  },

  "&:hover": {
    borderColor: "#07ff72",
    transform: "translateY(-4px)",
    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.4),
      0 4px 16px rgba(7, 255, 114, 0.2),
      inset 0 1px 0 rgba(7, 255, 114, 0.2)
    `,
  },
}));

const StyledPagination = styled(Pagination)(({ theme }) => ({
  "& .MuiPaginationItem-root": {
    color: "#ffffff",
    border: "1px solid rgba(7, 255, 114, 0.3)",
    borderRadius: "8px",
    margin: theme.spacing(0, 0.25),
    transition: "all 0.3s ease",

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.1)",
      borderColor: "rgba(7, 255, 114, 0.5)",
      transform: "translateY(-1px)",
    },

    "&.Mui-selected": {
      background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
      color: "#122034",
      borderColor: "#07ff72",
      fontWeight: 700,

      "&:hover": {
        background: `linear-gradient(135deg, #05cc5b, #07ff72)`,
      },
    },
  },
}));

const PaginationInfo = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  opacity: 0.8,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
}));

const StatusChip = styled(Chip)(({ theme, isActive = true }) => ({
  backgroundColor: isActive
    ? "rgba(7, 255, 114, 0.15)"
    : "rgba(158, 158, 158, 0.15)",
  color: isActive ? "#07ff72" : "#9e9e9e",
  border: `1px solid ${
    isActive ? "rgba(7, 255, 114, 0.4)" : "rgba(158, 158, 158, 0.4)"
  }`,
  fontWeight: 600,
  fontSize: "0.75rem",
  height: "28px",
  borderRadius: "14px",
  backdropFilter: "blur(10px)",
}));

// Funciones auxiliares
const getGenderIcon = (gender) => {
  switch (gender) {
    case "male":
      return (
        <FontAwesomeIcon
          icon={faMars}
          style={{ fontSize: "18px", color: "#03a9f4" }}
        />
      );
    case "female":
      return (
        <FontAwesomeIcon
          icon={faVenus}
          style={{ fontSize: "18px", color: "#e91e63" }}
        />
      );
    case "other":
    default:
      return (
        <FontAwesomeIcon
          icon={faGenderless}
          style={{ fontSize: "18px", color: "#9e9e9e" }}
        />
      );
  }
};

const getGenderAvatarColor = (gender) => {
  switch (gender) {
    case "male":
      return "rgba(3, 169, 244, 0.15)";
    case "female":
      return "rgba(233, 30, 99, 0.15)";
    case "other":
    default:
      return "rgba(158, 158, 158, 0.15)";
  }
};

const GenderAvatar = React.memo(({ participant, size = 40 }) => {
  if (participant.avatar) {
    return (
      <Avatar
        src={participant.avatar}
        alt={participant.name}
        sx={{
          width: size,
          height: size,
          border: "2px solid rgba(7, 255, 114, 0.3)",
          transition: "all 0.3s ease",
          "&:hover": {
            borderColor: "#07ff72",
            transform: "scale(1.1)",
          },
        }}
      />
    );
  }

  return (
    <Avatar
      sx={{
        width: size,
        height: size,
        bgcolor: getGenderAvatarColor(participant.gender),
        border: "2px solid rgba(7, 255, 114, 0.3)",
        transition: "all 0.3s ease",
        "&:hover": {
          borderColor: "#07ff72",
          transform: "scale(1.1)",
        },
      }}
    >
      {getGenderIcon(participant.gender)}
    </Avatar>
  );
});

const transformParticipantData = (apiData) => {
  if (!Array.isArray(apiData)) return [];

  const sortedData = [...apiData].sort(
    (a, b) => (b.idAccount?.balance || 0) - (a.idAccount?.balance || 0)
  );

  return sortedData.map((participant, index) => {
    const account = participant.idAccount || {};
    const client = participant.idClient || {};

    const balance = parseFloat(account.balance) || 0;
    const initialBalance = parseFloat(account.capital) || 100000;
    const profit = balance - initialBalance;
    const profitPercentage =
      initialBalance > 0 ? (profit / initialBalance) * 100 : 0;

    const countryMap = {
      "🇧🇴": "BO",
      "🇲🇽": "MX",
      "🇨🇴": "CO",
      "🇦🇷": "AR",
      "🇨🇱": "CL",
      "🇵🇪": "PE",
      "🇻🇪": "VE",
      "🇪🇨": "EC",
      "🇺🇾": "UY",
      "🇵🇾": "PY",
      Bolivia: "BO",
      México: "MX",
      Colombia: "CO",
      Argentina: "AR",
      Chile: "CL",
      Perú: "PE",
      Venezuela: "VE",
      Ecuador: "EC",
      Uruguay: "UY",
      Paraguay: "PY",
    };

    const countryCode =
      countryMap[client.flag] || countryMap[client.country] || "XX";

    return {
      id: participant._id,
      idClient: client._id || participant.idClient,
      idClientString: participant.idClient,
      position: index + 1,
      name:
        `${client.firstname || ""} ${client.lastname || ""}`.trim() ||
        "Usuario Sin Nombre",
      email: client.email || "",
      avatar: null,
      gender: "other",
      balance: balance,
      initialBalance: initialBalance,
      profit: profit,
      profitPercentage: profitPercentage,
      trend: profit > 100 ? "up" : profit < -100 ? "down" : "stable",
      lastActivity: account.updatedAt || new Date().toISOString(),
      isActive:
        account.status === "cursando" && participant.status === "enabled",
      trades: 0,
      winRate: 50,
      maxDrawdown: Math.abs(parseFloat(account.maximumdrawdown) || 0),
      country: countryCode,
      accountNumber: account.account,
      equity: parseFloat(account.equity) || balance,
      accountStatus: account.status,
      participantStatus: participant.status,
      originalData: participant,
    };
  });
};

const useLeaderboardAPI = (
  tournamentId,
  page = 1,
  pageSize = 25,
  filters = {},
  token
) => {
  const [data, setData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchLeaderboard = useCallback(async () => {
    if (!tournamentId || !token) {
      setLoading(false);
      setError("Faltan parámetros requeridos");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await getTourneyById(token, tournamentId);

      if (!result) {
        throw new Error("No se recibió respuesta del servidor");
      }

      let competitors = [];

      if (result.competitors && Array.isArray(result.competitors)) {
        competitors = result.competitors;
      } else if (
        result.data &&
        result.data.competitors &&
        Array.isArray(result.data.competitors)
      ) {
        competitors = result.data.competitors;
      } else if (Array.isArray(result)) {
        competitors = result;
      } else if (result.data && Array.isArray(result.data)) {
        competitors = result.data;
      }

      if (!competitors || competitors.length === 0) {
        setData([]);
        setTotalCount(0);
        setLastUpdate(new Date());
        setError(null);
        setLoading(false);
        return;
      }

      const transformedData = transformParticipantData(competitors);
      let filteredData = [...transformedData];

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredData = filteredData.filter(
          (user) =>
            user.name.toLowerCase().includes(searchLower) ||
            user.country.toLowerCase().includes(searchLower) ||
            user.email.toLowerCase().includes(searchLower)
        );
      }

      if (filters.status && filters.status !== "all") {
        filteredData = filteredData.filter((user) =>
          filters.status === "active" ? user.isActive : !user.isActive
        );
      }

      if (filters.profitability && filters.profitability !== "all") {
        filteredData = filteredData.filter((user) => {
          if (filters.profitability === "profitable") return user.profit > 0;
          if (filters.profitability === "losing") return user.profit < 0;
          return true;
        });
      }

      const startIndex = (page - 1) * pageSize;
      const paginatedData = filteredData.slice(
        startIndex,
        startIndex + pageSize
      );

      setData(paginatedData);
      setTotalCount(filteredData.length);
      setLastUpdate(new Date());
      setError(null);
    } catch (err) {
      console.error("Error al cargar leaderboard:", err);
      setError(err.message || "Error al cargar los datos");
      setData([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, [tournamentId, page, pageSize, filters, token]);

  const refreshData = useCallback(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetchLeaderboard();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchLeaderboard]);

  return { data, totalCount, loading, error, lastUpdate, refreshData };
};

const ParticipantRow = React.memo(
  ({ participant, index, isCurrentUser = false }) => {
    const getPositionIcon = (position) => {
      switch (position) {
        case 1:
          return faCrown;
        case 2:
          return faMedal;
        case 3:
          return faAward;
        default:
          return null;
      }
    };

    return (
      <StyledTableRow
        position={participant.position}
        isCurrentUser={isCurrentUser}
      >
        <TableCell>
          <PositionCell
            position={participant.position}
            isCurrentUser={isCurrentUser}
          >
            <PositionNumber
              position={participant.position}
              isCurrentUser={isCurrentUser}
            >
              #{participant.position}
            </PositionNumber>
            {participant.position <= 3 && (
              <FontAwesomeIcon
                icon={getPositionIcon(participant.position)}
                style={{ fontSize: "18px" }}
              />
            )}
            {isCurrentUser && participant.position > 20 && (
              <Chip
                label="Tu posición"
                size="small"
                sx={{
                  ml: 1,
                  backgroundColor: "rgba(7, 255, 114, 0.2)",
                  color: "#07ff72",
                  border: "1px solid #07ff72",
                  fontWeight: 600,
                  fontSize: "0.7rem",
                }}
              />
            )}
          </PositionCell>
        </TableCell>

        <TableCell>
          <ParticipantCell>
            <StyledBadge
              overlap="circular"
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              badgeContent={
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    bgcolor: participant.isActive ? "#07ff72" : "#9e9e9e",
                    border: "2px solid #122034",
                  }}
                />
              }
            >
              <GenderAvatar participant={participant} size={40} />
            </StyledBadge>
            <ParticipantInfo>
              <ParticipantName>{participant.name}</ParticipantName>
              <ParticipantDetails>
                <FontAwesomeIcon icon={faUser} style={{ fontSize: "12px" }} />
                {participant.country}
              </ParticipantDetails>
            </ParticipantInfo>
          </ParticipantCell>
        </TableCell>

        <TableCell align="right">
          <BalanceValue>
            <FontAwesomeIcon
              icon={faDollarSign}
              style={{ fontSize: "16px", marginRight: "4px", color: "#07ff72" }}
            />
            {participant.balance.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </BalanceValue>
        </TableCell>

        <TableCell align="right">
          <ProfitSection>
            <ProfitValue isPositive={participant.profit >= 0}>
              <FontAwesomeIcon
                icon={participant.profit >= 0 ? faChartLine : faArrowTrendDown}
                style={{ fontSize: "14px" }}
              />
              {participant.profit >= 0 ? "+" : ""}$
              {participant.profit.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </ProfitValue>
            <ProfitPercentage isPositive={participant.profitPercentage >= 0}>
              {participant.profitPercentage >= 0 ? "+" : ""}
              {participant.profitPercentage.toFixed(2)}%
            </ProfitPercentage>
          </ProfitSection>
        </TableCell>
      </StyledTableRow>
    );
  }
);

const CompactView = React.memo(({ data, loading, currentClientId }) => {
  if (loading) {
    return (
      <Grid container spacing={2}>
        {Array.from({ length: 10 }).map((_, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Skeleton
              variant="rectangular"
              height={120}
              sx={{ borderRadius: 2 }}
            />
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Grid container spacing={2}>
      {data.map((participant, index) => {
        const isCurrentUser =
          participant.isCurrentUser ||
          participant.idClient === currentClientId ||
          participant.idClientString === currentClientId;

        return (
          <Grid item xs={12} sm={6} md={4} key={participant.id}>
            <Zoom
              in
              timeout={600}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <CompactCard
                sx={{
                  ...(isCurrentUser && {
                    background: `linear-gradient(145deg, 
                      rgba(7, 255, 114, 0.2) 0%, 
                      rgba(7, 255, 114, 0.1) 100%)`,
                    border: "2px solid #07ff72",
                  }),
                }}
              >
                <Box display="flex" alignItems="center" gap={2} mb={2}>
                  <PositionNumber
                    position={participant.position}
                    isCurrentUser={isCurrentUser}
                  >
                    #{participant.position}
                  </PositionNumber>
                  {participant.position <= 3 && (
                    <FontAwesomeIcon
                      icon={
                        participant.position === 1
                          ? faCrown
                          : participant.position === 2
                          ? faMedal
                          : faAward
                      }
                      style={{
                        fontSize: "16px",
                        color:
                          participant.position === 1
                            ? "#ffd700"
                            : participant.position === 2
                            ? "#c0c0c0"
                            : "#cd7f32",
                      }}
                    />
                  )}
                  <GenderAvatar participant={participant} size={32} />
                  <Box flex={1}>
                    <ParticipantName variant="body1" noWrap>
                      {participant.name}
                    </ParticipantName>
                    <ParticipantDetails variant="body2">
                      <FontAwesomeIcon
                        icon={faUser}
                        style={{ fontSize: "10px" }}
                      />
                      {participant.country}
                    </ParticipantDetails>
                  </Box>
                  {isCurrentUser && (
                    <Chip
                      label="Tú"
                      size="small"
                      sx={{
                        backgroundColor: "#07ff72",
                        color: "#122034",
                        fontWeight: 700,
                        fontSize: "0.7rem",
                      }}
                    />
                  )}
                </Box>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Box>
                    <BalanceValue variant="h6">
                      <FontAwesomeIcon
                        icon={faDollarSign}
                        style={{
                          fontSize: "14px",
                          marginRight: "4px",
                          color: "#07ff72",
                        }}
                      />
                      {participant.balance.toLocaleString()}
                    </BalanceValue>
                    <ProfitPercentage
                      variant="body2"
                      isPositive={participant.profit >= 0}
                    >
                      {participant.profit >= 0 ? "+" : ""}
                      {participant.profitPercentage.toFixed(1)}%
                    </ProfitPercentage>
                  </Box>
                  <StatusChip
                    isActive={participant.isActive}
                    label={participant.isActive ? "Activo" : "Inactivo"}
                    size="small"
                  />
                </Box>
              </CompactCard>
            </Zoom>
          </Grid>
        );
      })}
    </Grid>
  );
});

const TournamentLeaderboard = ({
  tournament,
  onBack,
  token,
  currentClientId,
}) => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    profitability: "all",
  });
  const [viewMode, setViewMode] = useState("table");
  const [currentUserData, setCurrentUserData] = useState(null);

  const {
    data: apiData,
    totalCount,
    loading,
    error,
    lastUpdate,
    refreshData,
  } = useLeaderboardAPI(tournament?._id, page, pageSize, filters, token);

  const [allParticipants, setAllParticipants] = useState([]);

  useEffect(() => {
    const loadAllParticipants = async () => {
      if (!tournament?._id || !token) return;

      try {
        const result = await getTourneyById(token, tournament._id);
        let competitors = [];

        if (result.competitors && Array.isArray(result.competitors)) {
          competitors = result.competitors;
        } else if (result.data && result.data.competitors) {
          competitors = result.data.competitors;
        } else if (Array.isArray(result)) {
          competitors = result;
        }

        if (competitors.length > 0) {
          const allTransformed = transformParticipantData(competitors);
          setAllParticipants(allTransformed);

          if (currentClientId) {
            const currentUser = allTransformed.find((p) => {
              return (
                p.id === currentClientId ||
                p.idClient === currentClientId ||
                p.idClientString === currentClientId ||
                (p.originalData &&
                  p.originalData.idClient === currentClientId) ||
                (p.originalData &&
                  p.originalData.idClient &&
                  p.originalData.idClient._id === currentClientId)
              );
            });

            if (currentUser) {
              setCurrentUserData(currentUser);
            }
          }
        }
      } catch (error) {
        console.error("Error loading all participants:", error);
      }
    };

    loadAllParticipants();
  }, [tournament?._id, token, currentClientId]);

  const displayData = useMemo(() => {
    let dataToShow = [...apiData];

    if (
      page === 1 &&
      currentUserData &&
      currentClientId &&
      !filters.search &&
      filters.status === "all" &&
      filters.profitability === "all"
    ) {
      const isInTop20 = dataToShow.some(
        (p) =>
          p.id === currentClientId ||
          p.idClient === currentClientId ||
          p.idClientString === currentClientId ||
          (p.originalData && p.originalData.idClient === currentClientId)
      );

      if (!isInTop20 && currentUserData.position > 20) {
        if (dataToShow.length > 20) {
          dataToShow = dataToShow.slice(0, 20);
        }

        dataToShow.push({
          ...currentUserData,
          isCurrentUser: true,
        });
      }
    }

    return dataToShow;
  }, [apiData, page, currentUserData, currentClientId, filters]);

  const handlePageChange = useCallback((event, newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handlePageSizeChange = useCallback((event) => {
    setPageSize(parseInt(event.target.value, 10));
    setPage(1);
  }, []);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setPage(1);
  }, []);

  const [searchValue, setSearchValue] = useState("");
  useEffect(() => {
    const timeout = setTimeout(() => {
      handleFilterChange({ search: searchValue });
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchValue, handleFilterChange]);

  if (!token) {
    return (
      <LeaderboardContainer maxWidth="xl">
        <AlertStyled severity="error">
          <Typography variant="h6">Error de autenticación</Typography>
          <Typography>
            No se encontró el token de autenticación. Por favor, inicia sesión
            nuevamente.
          </Typography>
        </AlertStyled>
      </LeaderboardContainer>
    );
  }

  if (!tournament) {
    return (
      <LeaderboardContainer maxWidth="xl">
        <AlertStyled severity="error">
          <Typography variant="h6">Torneo no encontrado</Typography>
          <Typography>No se puede mostrar la tabla de posiciones.</Typography>
        </AlertStyled>
      </LeaderboardContainer>
    );
  }

  return (
    <LeaderboardContainer maxWidth="xl">
      <Fade in timeout={600}>
        <HeaderSection>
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
                  style={{ fontSize: "14px" }}
                />
              }
              onClick={onBack}
            >
              Volver al Torneo
            </BackButton>

            <StyledBreadcrumbs aria-label="breadcrumb">
              <Link
                underline="hover"
                color="inherit"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onBack();
                }}
              >
                <FontAwesomeIcon icon={faHome} style={{ fontSize: "14px" }} />
                Torneos
              </Link>
              <Link
                underline="hover"
                color="inherit"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onBack();
                }}
              >
                <FontAwesomeIcon
                  icon={faGamepad}
                  style={{ fontSize: "14px" }}
                />
                {tournament.title}
              </Link>
              <BreadcrumbCurrent>
                <FontAwesomeIcon icon={faTrophy} style={{ fontSize: "14px" }} />
                Tabla de Posiciones
              </BreadcrumbCurrent>
            </StyledBreadcrumbs>
          </Box>
        </HeaderSection>
      </Fade>

      <Slide in direction="up" timeout={800}>
        <HeaderCard>
          <HeaderContent>
            <Grid
              container
              alignItems="center"
              justifyContent="space-between"
              spacing={3}
            >
              <Grid item xs={12} md={6}>
                <PageTitle variant="h1">
                  <FontAwesomeIcon icon={faTrophy} />
                  Tabla de Posiciones
                </PageTitle>
                <TournamentTitle variant="h6">
                  {tournament.title}
                </TournamentTitle>
                <ParticipantCount>
                  <FontAwesomeIcon
                    icon={faUsers}
                    style={{ fontSize: "14px", color: "#07ff72" }}
                  />
                  {totalCount > 0 ? (
                    <>
                      {totalCount.toLocaleString()} participantes • Página{" "}
                      {page} de {Math.ceil(totalCount / pageSize)}
                    </>
                  ) : (
                    `0 participantes`
                  )}
                </ParticipantCount>
                {tournament?.idPodium?.positions && (
                  <Box mt={1} display="flex" gap={2} flexWrap="wrap">
                    {tournament.idPodium.positions
                      .slice(0, 3)
                      .map((pos, index) => (
                        <Chip
                          key={index}
                          size="small"
                          icon={
                            <FontAwesomeIcon
                              icon={
                                index === 0
                                  ? faCrown
                                  : index === 1
                                  ? faMedal
                                  : faAward
                              }
                              style={{ fontSize: "12px" }}
                            />
                          }
                          label={`${pos.position}: $${pos.idAwards.worth}`}
                          sx={{
                            backgroundColor:
                              index === 0
                                ? "rgba(255, 215, 0, 0.2)"
                                : index === 1
                                ? "rgba(192, 192, 192, 0.2)"
                                : "rgba(205, 127, 50, 0.2)",
                            color:
                              index === 0
                                ? "#ffd700"
                                : index === 1
                                ? "#c0c0c0"
                                : "#cd7f32",
                            border: `1px solid ${
                              index === 0
                                ? "#ffd700"
                                : index === 1
                                ? "#c0c0c0"
                                : "#cd7f32"
                            }`,
                            fontWeight: 600,
                          }}
                        />
                      ))}
                  </Box>
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                <ControlsSection>
                  <StyledToggleButtonGroup
                    value={viewMode}
                    exclusive
                    onChange={(e, newMode) => newMode && setViewMode(newMode)}
                    size="small"
                  >
                    <ToggleButton value="table">
                      <FontAwesomeIcon
                        icon={faTableList}
                        style={{ fontSize: "16px" }}
                      />
                    </ToggleButton>
                    <ToggleButton value="compact">
                      <FontAwesomeIcon
                        icon={faThLarge}
                        style={{ fontSize: "16px" }}
                      />
                    </ToggleButton>
                  </StyledToggleButtonGroup>

                  <RefreshButton
                    onClick={refreshData}
                    disabled={loading}
                    size="small"
                  >
                    <FontAwesomeIcon
                      icon={faRefresh}
                      style={{ fontSize: "16px" }}
                    />
                  </RefreshButton>
                </ControlsSection>
              </Grid>
            </Grid>

            <Collapse in timeout={800}>
              <FiltersSection>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={2.4}>
                    <StyledTextField
                      fullWidth
                      size="small"
                      placeholder="Buscar participante..."
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FontAwesomeIcon
                              icon={faSearch}
                              style={{ fontSize: "16px", color: "#07ff72" }}
                            />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={1.6}>
                    <StyledFormControl fullWidth size="small">
                      <InputLabel>Estado</InputLabel>
                      <Select
                        value={filters.status}
                        label="Estado"
                        onChange={(e) =>
                          handleFilterChange({ status: e.target.value })
                        }
                      >
                        <MenuItem value="all">Todos</MenuItem>
                        <MenuItem value="active">Activos</MenuItem>
                        <MenuItem value="inactive">Inactivos</MenuItem>
                      </Select>
                    </StyledFormControl>
                  </Grid>
                  <Grid item xs={12} sm={6} md={1.6}>
                    <StyledFormControl fullWidth size="small">
                      <InputLabel>Rentabilidad</InputLabel>
                      <Select
                        value={filters.profitability}
                        label="Rentabilidad"
                        onChange={(e) =>
                          handleFilterChange({ profitability: e.target.value })
                        }
                      >
                        <MenuItem value="all">Todos</MenuItem>
                        <MenuItem value="profitable">Ganando</MenuItem>
                        <MenuItem value="losing">Perdiendo</MenuItem>
                      </Select>
                    </StyledFormControl>
                  </Grid>
                  <Grid item xs={12} sm={6} md={1.6}>
                    <StyledFormControl fullWidth size="small">
                      <InputLabel>Por página</InputLabel>
                      <Select
                        value={pageSize}
                        label="Por página"
                        onChange={handlePageSizeChange}
                        disabled={
                          currentUserData && currentUserData.position > 20
                        }
                      >
                        <MenuItem value={10}>10</MenuItem>
                        <MenuItem value={20}>20</MenuItem>
                        <MenuItem value={25}>25</MenuItem>
                        <MenuItem value={50}>50</MenuItem>
                        <MenuItem value={100}>100</MenuItem>
                      </Select>
                    </StyledFormControl>
                  </Grid>
                </Grid>

                {lastUpdate && (
                  <LastUpdateInfo>
                    <FontAwesomeIcon
                      icon={faClock}
                      style={{ fontSize: "14px", color: "#07ff72" }}
                    />
                    Última actualización:{" "}
                    {formatDate4(lastUpdate.toISOString())}
                  </LastUpdateInfo>
                )}
              </FiltersSection>
            </Collapse>
          </HeaderContent>
        </HeaderCard>
      </Slide>

      {loading && (
        <Fade in timeout={400}>
          <LoadingSection>
            <StyledLinearProgress />
            <LoadingText>Cargando participantes del torneo...</LoadingText>
          </LoadingSection>
        </Fade>
      )}

      {error && (
        <Fade in timeout={600}>
          <AlertStyled severity="error">
            <Typography variant="h6">Error al cargar datos</Typography>
            <Typography>{error}</Typography>
          </AlertStyled>
        </Fade>
      )}

      {!loading && !error && (
        <>
          {displayData.length === 0 ? (
            <Fade in timeout={600}>
              <AlertStyled severity="info">
                <Typography variant="h6">No hay participantes</Typography>
                <Typography>
                  {filters.search ||
                  filters.status !== "all" ||
                  filters.profitability !== "all"
                    ? "No se encontraron participantes con los filtros aplicados."
                    : "Aún no hay participantes registrados en este torneo."}
                </Typography>
              </AlertStyled>
            </Fade>
          ) : (
            <>
              {viewMode === "table" ? (
                <Zoom in timeout={800}>
                  <Box>
                    <TableContainerStyled>
                      <Table stickyHeader>
                        <StyledTableHead>
                          <TableRow>
                            <TableCell>Posición</TableCell>
                            <TableCell>Participante</TableCell>
                            <TableCell align="right">Balance</TableCell>
                            <TableCell align="right">Ganancia</TableCell>
                          </TableRow>
                        </StyledTableHead>
                        <TableBody>
                          {displayData.map((participant, index) => (
                            <ParticipantRow
                              key={participant.id}
                              participant={participant}
                              index={index}
                              isCurrentUser={
                                participant.isCurrentUser ||
                                participant.idClient === currentClientId
                              }
                            />
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainerStyled>
                  </Box>
                </Zoom>
              ) : (
                <Fade in timeout={1000}>
                  <Box sx={{ mb: 4 }}>
                    <CompactView
                      data={displayData}
                      loading={loading}
                      currentClientId={currentClientId}
                    />
                  </Box>
                </Fade>
              )}

              {totalCount > pageSize &&
                (!currentUserData || currentUserData.position <= 20) && (
                  <Zoom in timeout={1200}>
                    <Box
                      display="flex"
                      justifyContent="center"
                      alignItems="center"
                      gap={3}
                      flexWrap="wrap"
                      sx={{ mt: 4 }}
                    >
                      <StyledPagination
                        count={Math.ceil(totalCount / pageSize)}
                        page={page}
                        onChange={handlePageChange}
                        color="primary"
                        size="large"
                        showFirstButton
                        showLastButton
                      />
                      <PaginationInfo>
                        <FontAwesomeIcon
                          icon={faCalendarAlt}
                          style={{ fontSize: "12px", color: "#07ff72" }}
                        />
                        {totalCount > 0 ? (
                          <>
                            Mostrando {(page - 1) * pageSize + 1}-
                            {Math.min(page * pageSize, totalCount)} de{" "}
                            {totalCount.toLocaleString()}
                          </>
                        ) : (
                          "No hay resultados para mostrar"
                        )}
                      </PaginationInfo>
                    </Box>
                  </Zoom>
                )}
            </>
          )}
        </>
      )}
    </LeaderboardContainer>
  );
};

export default TournamentLeaderboard;

TournamentLeaderboard.propTypes = {
  tournament: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    competitors: PropTypes.array,
    idPodium: PropTypes.object,
    publicationDate: PropTypes.string,
    tournamentStartDate: PropTypes.string,
    tournamentEndDate: PropTypes.string,
    quotas: PropTypes.number,
    price: PropTypes.number,
    capitalAccount: PropTypes.number,
    typeMarket: PropTypes.string,
    state: PropTypes.string,
  }).isRequired,
  onBack: PropTypes.func.isRequired,
  token: PropTypes.string.isRequired,
  currentClientId: PropTypes.string,
};
