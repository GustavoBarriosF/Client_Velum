import React, { useEffect, useState } from "react";
import {
  Modal,
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  Checkbox,
  FormControlLabel,
  Divider,
  Chip,
  Card,
  CardContent,
  Avatar,
  Alert,
  LinearProgress,
  Fade,
  Slide,
  Zoom,
  Collapse,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  LocalOffer,
  ShoppingCart,
  Cancel,
  EmojiEvents,
  PersonAdd,
  AccessTime,
  AttachMoney,
  CheckCircle,
  Warning,
  AccountBalance,
  Info,
  Close,
} from "@mui/icons-material";
import { formatter } from "@/utils/formatDate";
import { formatDate4 } from "@/utils/formatDate";
import {
  buyChallengesWithYourWallet,
  getMyWallet,
} from "@/controllers/wallet.controller";
import Cookies from "js-cookie";
import {
  createUsoCupon,
  validaCupon,
  validaUso,
  validaUsoGeneral,
} from "@/controllers/cupones.controller";
import Swal from "sweetalert2";
import { useTheme } from "@mui/material/styles";
import { useClient } from "@/hooks/useClient";
import Loading from "./Loading";
import { createCompetitor } from "@/controllers/competitor.controller";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrophy,
  faCoins,
  faDollarSign,
  faWallet,
  faPercent,
  faTicket,
  faUserPlus,
  faShoppingCart,
  faTimes,
  faCheckCircle,
  faExclamationTriangle,
  faInfo,
  faCalendarAlt,
  faUsers,
  faCrown,
  faGem,
  faFire,
  faRocket,
  faMagic,
  faStopwatch,
  faTag,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con tema dark Veltrix Funding
const StyledModal = styled(Modal)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 2,

  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    backdropFilter: "blur(8px)",
  },
}));

const ModalContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  maxWidth: "520px",
  maxHeight: "95vh",
  overflow: "hidden",
  borderRadius: "24px",
  background: `linear-gradient(145deg, 
    rgba(12, 9, 1, 0.98) 0%, 
    rgba(12, 9, 1, 0.95) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(228, 188, 85, 0.3)",
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.5),
    0 10px 30px rgba(228, 188, 85, 0.1),
    inset 0 1px 0 rgba(228, 188, 85, 0.1)
  `,
  outline: "none",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, 
      #e4bc55 0%, 
      #b18124 50%, 
      #e4bc55 100%)`,
    borderRadius: "24px 24px 0 0",
  },

  [theme.breakpoints.down("sm")]: {
    margin: theme.spacing(2),
    maxWidth: "calc(100% - 32px)",
  },
}));

const ModalHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(135deg, 
    rgba(228, 188, 85, 0.15) 0%, 
    rgba(177, 129, 36, 0.1) 100%)`,
  padding: theme.spacing(3),
  borderBottom: "1px solid rgba(228, 188, 85, 0.2)",
}));

const HeaderContent = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const HeaderIcon = styled(Box)(({ theme }) => ({
  width: "60px",
  height: "60px",
  borderRadius: "16px",
  background: `linear-gradient(135deg, #e4bc55, #b18124)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#0c0901",
  fontSize: "24px",
  fontWeight: "bold",
  boxShadow: "0 8px 24px rgba(228, 188, 85, 0.3)",
  position: "relative",

  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: "16px",
    background: `linear-gradient(135deg, rgba(255, 255, 255, 0.3), transparent)`,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },

  "&:hover::after": {
    opacity: 1,
  },
}));

const HeaderText = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const ModalTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #e4bc55, #b18124)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.5rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.5),
  paddingTop: "4px",
  paddingBottom: "4px",
  textTransform: "uppercase",
  letterSpacing: "1px",
  overflow: "visible",
}));

const ModalSubtitle = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  opacity: 0.9,
  fontSize: "0.875rem",
  fontWeight: 500,
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(2),
  right: theme.spacing(2),
  color: "#f7f7f7",
  backgroundColor: "rgba(244, 67, 54, 0.1)",
  border: "1px solid rgba(244, 67, 54, 0.3)",
  width: "40px",
  height: "40px",
  transition: "all 0.3s ease",

  "&:hover": {
    backgroundColor: "rgba(244, 67, 54, 0.2)",
    borderColor: "#f44336",
    transform: "scale(1.1)",
    boxShadow: "0 4px 12px rgba(244, 67, 54, 0.3)",
  },
}));

const ModalContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  maxHeight: "calc(95vh - 200px)",
  overflowY: "auto",

  "&::-webkit-scrollbar": {
    width: "6px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(12, 9, 1, 0.4)",
    borderRadius: "3px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "linear-gradient(180deg, #e4bc55, #b18124)",
    borderRadius: "3px",
    "&:hover": {
      background: "linear-gradient(180deg, #b18124, #e4bc55)",
    },
  },
}));

const TournamentInfoCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(228, 188, 85, 0.08) 0%, 
    rgba(177, 129, 36, 0.05) 100%)`,
  border: "1px solid rgba(228, 188, 85, 0.2)",
  borderRadius: "16px",
  marginBottom: theme.spacing(3),
  overflow: "hidden",
  position: "relative",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #e4bc55, #b18124)`,
  },
}));

const TournamentHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

const TournamentAvatar = styled(Avatar)(({ theme }) => ({
  width: 70,
  height: 70,
  borderRadius: "16px",
  border: "2px solid rgba(228, 188, 85, 0.3)",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
}));

const TournamentDetails = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const TournamentName = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  fontWeight: 700,
  fontSize: "1.25rem",
  marginBottom: theme.spacing(0.5),
  lineHeight: 1.3,
}));

const TournamentType = styled(Typography)(({ theme }) => ({
  color: "#e4bc55",
  fontSize: "0.875rem",
  fontWeight: 600,
  marginBottom: theme.spacing(1),
}));

const ChipContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  flexWrap: "wrap",
}));

const StyledChip = styled(Chip)(
  ({ theme, variant: chipVariant = "default" }) => {
    const variants = {
      default: {
        bg: "rgba(228, 188, 85, 0.1)",
        color: "#e4bc55",
        border: "rgba(228, 188, 85, 0.3)",
      },
      success: {
        bg: "rgba(76, 175, 80, 0.1)",
        color: "#4caf50",
        border: "rgba(76, 175, 80, 0.3)",
      },
      error: {
        bg: "rgba(244, 67, 54, 0.1)",
        color: "#f44336",
        border: "rgba(244, 67, 54, 0.3)",
      },
    };

    const colors = variants[chipVariant];

    return {
      backgroundColor: colors.bg,
      color: colors.color,
      border: `1px solid ${colors.border}`,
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
        backgroundColor: colors.bg.replace("0.1", "0.2"),
        transform: "translateY(-1px)",
        boxShadow: `0 2px 8px ${colors.border}`,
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
    };
  }
);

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
  color: "#f7f7f7",
  fontWeight: 600,
  fontSize: "0.875rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
}));

const QuotaValue = styled(Typography)(({ theme }) => ({
  color: "#e4bc55",
  fontWeight: 700,
  fontSize: "0.875rem",
}));

const StyledLinearProgress = styled(LinearProgress)(
  ({ theme, quotaProgress }) => ({
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(228, 188, 85, 0.1)",

    "& .MuiLinearProgress-bar": {
      borderRadius: 4,
      background:
        quotaProgress >= 80
          ? `linear-gradient(90deg, #f44336, #d32f2f)`
          : quotaProgress >= 50
          ? `linear-gradient(90deg, #ff9800, #f57c00)`
          : `linear-gradient(90deg, #4caf50, #2e7d32)`,
      boxShadow: `0 0 10px ${
        quotaProgress >= 80
          ? "rgba(244, 67, 54, 0.3)"
          : quotaProgress >= 50
          ? "rgba(255, 152, 0, 0.3)"
          : "rgba(76, 175, 80, 0.3)"
      }`,
    },
  })
);

const DatesGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: theme.spacing(2),
  marginTop: theme.spacing(2),
}));

const DateBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1.5),
  background: "rgba(228, 188, 85, 0.05)",
  border: "1px solid rgba(228, 188, 85, 0.2)",
  borderRadius: "12px",
  textAlign: "center",
}));

const DateLabel = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  fontSize: "0.75rem",
  fontWeight: 600,
  opacity: 0.8,
  marginBottom: theme.spacing(0.5),
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

const DateValue = styled(Typography)(({ theme }) => ({
  color: "#e4bc55",
  fontSize: "0.875rem",
  fontWeight: 700,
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
      bg: "rgba(76, 175, 80, 0.1)",
      border: "rgba(76, 175, 80, 0.3)",
      color: "#4caf50",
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
    borderRadius: "12px",
    marginBottom: theme.spacing(2),

    "& .MuiAlert-icon": {
      color: colors.color,
    },

    "& .MuiAlert-message": {
      fontWeight: 600,
      fontSize: "0.875rem",
    },
  };
});

const PricingSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(228, 188, 85, 0.05) 0%, 
    rgba(177, 129, 36, 0.03) 100%)`,
  border: "1px solid rgba(228, 188, 85, 0.2)",
  borderRadius: "16px",
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  position: "relative",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #e4bc55, #b18124)`,
    borderRadius: "16px 16px 0 0",
  },
}));

const PricingTitle = styled(Typography)(({ theme }) => ({
  color: "#e4bc55",
  fontWeight: 700,
  fontSize: "1.1rem",
  lineHeight: 1.3,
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

const PriceRow = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(1.5),

  "&:last-child": {
    marginBottom: 0,
    paddingTop: theme.spacing(1.5),
    borderTop: "1px solid rgba(228, 188, 85, 0.2)",
    marginTop: theme.spacing(1.5),
  },
}));

const PriceLabel = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  fontWeight: 600,
  fontSize: "0.875rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
}));

const PriceValue = styled(Typography)(
  ({ theme, variant: priceVariant = "default" }) => {
    const variants = {
      default: "#f7f7f7",
      primary: "#e4bc55",
      success: "#4caf50",
      error: "#f44336",
      free: "#4caf50",
    };

    return {
      color: variants[priceVariant],
      fontWeight: 700,
      fontSize: priceVariant === "primary" ? "1.5rem" : "1rem",
      display: "flex",
      alignItems: "center",
      gap: theme.spacing(0.5),
    };
  }
);

const CouponSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const CouponContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(1),
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  flex: 1,
  height: 45,
  "& .MuiOutlinedInput-root": {
    color: "#f7f7f7",
    backgroundColor: "rgba(228, 188, 85, 0.05)",
    border: "1px solid rgba(228, 188, 85, 0.2)",
    borderRadius: "12px",
    transition: "all 0.3s ease",

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      backgroundColor: "rgba(228, 188, 85, 0.08)",
      borderColor: "rgba(228, 188, 85, 0.3)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(228, 188, 85, 0.1)",
      borderColor: "#e4bc55",
      boxShadow: "0 0 0 3px rgba(228, 188, 85, 0.2)",
    },
  },

  "& .MuiInputLabel-root": {
    color: "#f7f7f7",
    opacity: 0.8,
    "&.Mui-focused": {
      color: "#e4bc55",
    },
  },
}));

const CouponButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, #e4bc55, #b18124)`,
  color: "#0c0901",
  fontWeight: 600,
  fontSize: "0.875rem",
  textTransform: "none",
  borderRadius: "12px",
  padding: theme.spacing(1, 2),
  minWidth: "120px",
  boxShadow: "0 4px 12px rgba(228, 188, 85, 0.3)",
  transition: "all 0.3s ease",

  "&:hover": {
    background: `linear-gradient(135deg, #b18124, #e4bc55)`,
    transform: "translateY(-2px)",
    boxShadow: "0 6px 20px rgba(228, 188, 85, 0.4)",
  },

  "&:disabled": {
    background: "rgba(158, 158, 158, 0.2)",
    color: "rgba(247, 247, 247, 0.5)",
    boxShadow: "none",
  },
}));

const CouponHint = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  fontSize: "0.75rem",
  opacity: 0.7,
  fontStyle: "italic",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
}));

const TermsSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const StyledFormControlLabel = styled(FormControlLabel)(({ theme }) => ({
  "& .MuiCheckbox-root": {
    color: "rgba(228, 188, 85, 0.5)",
    "&.Mui-checked": {
      color: "#e4bc55",
    },
  },

  "& .MuiFormControlLabel-label": {
    color: "#f7f7f7",
    fontSize: "0.875rem",
    fontWeight: 500,
  },
}));

const ModalActions = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  borderTop: "1px solid rgba(228, 188, 85, 0.2)",
  background: `linear-gradient(145deg, 
    rgba(228, 188, 85, 0.03) 0%, 
    rgba(177, 129, 36, 0.02) 100%)`,
}));

const ActionButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "space-between",
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: "linear-gradient(135deg, #e4bc55 0%, #b18124 100%)",
        color: "#0c0901",
        hoverBg: "linear-gradient(135deg, #b18124 0%, #e4bc55 100%)",
        shadow: "0 4px 15px rgba(228, 188, 85, 0.4)",
      },
      secondary: {
        bg: "transparent",
        color: "#f44336",
        border: "2px solid rgba(244, 67, 54, 0.4)",
        hoverBg: "rgba(244, 67, 54, 0.1)",
        shadow: "0 4px 15px rgba(244, 67, 54, 0.2)",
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
      minWidth: "140px",
      minHeight: "48px",
      boxShadow: style.shadow,
      transition: "all 0.3s ease",

      "&:hover": {
        background: style.hoverBg,
        transform: "translateY(-2px)",
        boxShadow:
          buttonVariant === "primary"
            ? "0 6px 20px rgba(228, 188, 85, 0.5)"
            : "0 6px 20px rgba(244, 67, 54, 0.3)",
      },

      "&:active": {
        transform: "translateY(0)",
      },

      "&:disabled": {
        background: "rgba(158, 158, 158, 0.2)",
        color: "rgba(247, 247, 247, 0.5)",
        boxShadow: "none",
        transform: "none",
      },
    };
  }
);

// Configuración personalizada para SweetAlert2 - TEMA DARK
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

// Inyectar estilos CSS personalizados para SweetAlert2 - TEMA DARK
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    .custom-swal-popup-dark {
      border-radius: 16px !important;
      background: #0c0901 !important;
      border: 1px solid rgba(228, 188, 85, 0.3) !important;
      font-family: inherit !important;
    }
    .custom-swal-title-dark {
      color: #f7f7f7 !important;
      font-weight: 600 !important;
    }
    .custom-swal-content-dark {
      color: #f7f7f7 !important;
    }
    .custom-swal-confirm-dark {
      background: linear-gradient(135deg, #e4bc55 0%, #b18124 100%) !important;
      color: #0c0901 !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
      margin: 0 8px !important;
    }
    .custom-swal-cancel-dark {
      background: transparent !important;
      color: #f7f7f7 !important;
      border: 2px solid rgba(228, 188, 85, 0.3) !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 500 !important;
      margin: 0 8px !important;
    }
  `;
  document.head.appendChild(style);
}

const TournamentRegistrationModal = ({
  open,
  handleClose,
  tournament,
  cuponCode = "",
  onRegistrationSuccess,
}) => {
  const [coupon, setCoupon] = useState(cuponCode);
  const [walletInfo, setWalletInfo] = useState([]);
  const [processShow, setProcessShow] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [dataCupon, setDataCupon] = useState(null);
  const [termcondition, setTermcondition] = useState(false);
  const { client, loading, error } = useClient();
  const token = Cookies.get("token");
  const theme = useTheme();

  // Datos del torneo
  const isFree = !tournament?.price || tournament.price === 0;
  const total = isFree ? 0 : tournament.price - discount;
  const quotaProgress = tournament
    ? ((tournament.competitors?.length + 158 || 0) / tournament.quotas) * 100
    : 0;
  const isFull = quotaProgress >= 100;

  // Estados del registro
  const getRegistrationStatus = () => {
    if (!tournament)
      return {
        canRegister: false,
        message: "Torneo no encontrado",
        severity: "error",
      };

    const now = new Date();
    const registrationStart = new Date(tournament.registrationStartDate);
    const registrationEnd = new Date(tournament.registrationEndDate);

    if (now < registrationStart) {
      return {
        canRegister: false,
        message: "El período de registro aún no ha comenzado",
        severity: "info",
      };
    }

    if (now > registrationEnd) {
      return {
        canRegister: false,
        message: "El período de registro ha terminado",
        severity: "error",
      };
    }

    if (isFull) {
      return {
        canRegister: false,
        message: "El torneo ha alcanzado el límite de participantes",
        severity: "error",
      };
    }

    if (tournament.registration === "disabled") {
      return {
        canRegister: false,
        message: "El registro está temporalmente deshabilitado",
        severity: "warning",
      };
    }

    return {
      canRegister: true,
      message: "¡Puedes registrarte en este torneo!",
      severity: "success",
    };
  };

  const registrationStatus = getRegistrationStatus();

  // Verificar límite de torneo para cupón
  function verificarTorneoLimit(torneoId, infoCupon) {
    const torneoLimitArray = infoCupon.TournamentLimit || [];
    return torneoLimitArray.includes(torneoId);
  }

  const getWalletInformation = async () => {
    if (!client?._id) return;

    const result = await getMyWallet(client._id);
    if (result.status) {
      setWalletInfo(result.data);
    }
  };

  // Registro gratuito
  const registerFree = async () => {
    if (!registrationStatus.canRegister) {
      Swal.fire({
        ...swalConfig,
        icon: "error",
        color: "#ffffff",
        text: registrationStatus.message,
        showConfirmButton: false,
        timer: 3000,
      });
      return;
    }

    setProcessShow(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const resultRegister = { status: "success" };

      setProcessShow(false);

      if (resultRegister.status === "success") {
        handleClose();
        Swal.fire({
          ...swalConfig,
          icon: "success",
          color: "#ffffff",
          title: "¡Registro Exitoso!",
          text: `Te has registrado exitosamente en ${tournament.title}`,
          showConfirmButton: false,
          timer: 2000,
        });

        if (onRegistrationSuccess) {
          onRegistrationSuccess(tournament);
        }
      } else {
        throw new Error("Error en el registro");
      }
    } catch (error) {
      setProcessShow(false);
      handleClose();
      Swal.fire({
        ...swalConfig,
        icon: "error",
        color: "#ffffff",
        text: "Ups... hubo un error al registrarte en el torneo, intenta de nuevo.",
        showConfirmButton: false,
        timer: 3000,
      });
    }
  };

  // Compra y registro con pago
  const buyTournamentEntry = async () => {
    if (!registrationStatus.canRegister) {
      Swal.fire({
        ...swalConfig,
        icon: "error",
        color: "#ffffff",
        text: registrationStatus.message,
        showConfirmButton: false,
        timer: 3000,
      });
      return;
    }

    if (walletInfo.balance < total) {
      Swal.fire({
        ...swalConfig,
        icon: "error",
        color: "#ffffff",
        text: "Ups... no cuentas con fondos suficientes para registrarte en este torneo.",
        showConfirmButton: false,
        timer: 3000,
      });
      return;
    }

    setProcessShow(true);

    try {
      const resultBuy = await buyChallengesWithYourWallet({
        idWallet: walletInfo._id,
        amount: parseFloat(total),
        idClient: client._id,
        description: `Registro en torneo: ${tournament.title}`,
        idPlan: tournament._id,
      });

      if (resultBuy.status) {
        const resultRegister = await createCompetitor(
          token,
          client._id,
          tournament._id
        );

        setProcessShow(false);

        if (resultRegister.status) {
          if (dataCupon) {
            await createUsoCupon(
              {
                cupon: dataCupon._id,
                cliente: client._id,
                planId: tournament._id,
              },
              token
            );
          }

          handleClose();
          getWalletInformation();
          Swal.fire({
            ...swalConfig,
            icon: "success",
            color: "#ffffff",
            title: "¡Registro y Pago Exitoso!",
            text: `Te has registrado exitosamente en ${tournament.title}`,
            showConfirmButton: false,
            timer: 2500,
          });

          if (onRegistrationSuccess) {
            onRegistrationSuccess(tournament);
          }
        } else {
          throw new Error("Error en el registro");
        }
      } else {
        throw new Error("Error en el pago");
      }
    } catch (error) {
      setProcessShow(false);
      handleClose();
      Swal.fire({
        ...swalConfig,
        icon: "error",
        color: "#ffffff",
        text: "Ups... hubo un error al procesar tu registro, intenta de nuevo.",
        showConfirmButton: false,
        timer: 3000,
      });
    }
  };

  // Aplicar cupón
  const aplicaCupon = async () => {
    if (!coupon.trim()) {
      setDiscount(0);
      setDiscountPercentage(0);
      setDataCupon(null);
      return;
    }

    setProcessShow(true);

    try {
      const result = await validaCupon(coupon, token);

      if (result.length > 0) {
        const cuponData = result[0];
        setDataCupon(cuponData);

        const resValidaUsoClient = await validaUso(
          cuponData._id,
          client._id,
          token
        );

        if (resValidaUsoClient >= cuponData.usos) {
          setProcessShow(false);
          Swal.fire({
            ...swalConfig,
            text: "Ya has usado este cupón el número de veces permitidas",
            icon: "error",
            color: "#ffffff",
            showConfirmButton: false,
            timer: 3000,
          });
          return;
        }

        const resValidaUsoGeneral = await validaUsoGeneral(
          cuponData._id,
          token
        );

        if (resValidaUsoGeneral >= cuponData.uso_limite) {
          setProcessShow(false);
          Swal.fire({
            ...swalConfig,
            text: "Este cupón ha alcanzado su límite de uso",
            icon: "error",
            color: "#ffffff",
            showConfirmButton: false,
            timer: 3000,
          });
          return;
        }

        if (cuponData.LimitByClient && cuponData.ClientLimit !== client._id) {
          setProcessShow(false);
          Swal.fire({
            ...swalConfig,
            text: "Este cupón está asignado a otro usuario",
            icon: "error",
            color: "#ffffff",
            showConfirmButton: false,
            timer: 3000,
          });
          return;
        }

        const existeTorneo = verificarTorneoLimit(tournament._id, cuponData);
        if (cuponData.LimitByTournament && !existeTorneo) {
          setProcessShow(false);
          Swal.fire({
            ...swalConfig,
            text: "Este cupón no es válido para este torneo",
            icon: "error",
            color: "#ffffff",
            showConfirmButton: false,
            timer: 3000,
          });
          return;
        }

        setDiscountPercentage(cuponData.importe);
        setDiscount(tournament.price * cuponData.importe);

        Swal.fire({
          ...swalConfig,
          icon: "success",
          color: "#ffffff",
          text: `¡Cupón aplicado! Descuento de ${(
            cuponData.importe * 100
          ).toFixed(0)}%`,
          showConfirmButton: false,
          timer: 2000,
        });
      } else {
        Swal.fire({
          ...swalConfig,
          text: "Cupón no válido",
          icon: "error",
          color: "#ffffff",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    } catch (error) {
      Swal.fire({
        ...swalConfig,
        text: "Error al validar el cupón",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
    }

    setProcessShow(false);
  };

  // Completar registro
  const completarRegistro = () => {
    if (!termcondition) {
      Swal.fire({
        ...swalConfig,
        icon: "warning",
        color: "#ffffff",
        text: "Debes aceptar los términos y condiciones.",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    if (isFree) {
      Swal.fire({
        ...swalConfig,
        icon: "info",
        color: "#ffffff",
        title: "Confirmar Registro",
        html: `¿Estás seguro que deseas registrarte en el torneo <strong>${tournament.title}</strong>?<br><br>El registro es <strong>gratuito</strong>.`,
        cancelButtonColor: "red",
        cancelButtonText: "Cancelar",
        showCancelButton: true,
        showConfirmButton: true,
        confirmButtonColor: theme.palette.primary.main,
        confirmButtonText: "Confirmar Registro",
      }).then(async (response) => {
        if (response.isConfirmed) {
          registerFree();
        }
      });
    } else {
      Swal.fire({
        ...swalConfig,
        icon: "info",
        color: "#ffffff",
        title: "Confirmar Compra y Registro",
        html: `¿Estás seguro que deseas registrarte en el torneo <strong>${
          tournament.title
        }</strong>?<br><br>Costo: <strong>${formatter.format(
          total
        )}</strong><br>El pago se realizará desde tu Wallet Veltrix Funding.`,
        cancelButtonColor: "red",
        cancelButtonText: "Cancelar",
        showCancelButton: true,
        showConfirmButton: true,
        confirmButtonColor: theme.palette.primary.main,
        confirmButtonText: "Confirmar Compra",
      }).then(async (response) => {
        if (response.isConfirmed) {
          buyTournamentEntry();
        }
      });
    }
  };

  useEffect(() => {
    if (client && !isFree) {
      getWalletInformation();
    }
  }, [client, isFree]);

  useEffect(() => {
    if (tournament && discountPercentage > 0) {
      setDiscount(tournament.price * discountPercentage);
    }
  }, [tournament, discountPercentage]);

  if (!tournament) return null;

  return (
    <>
      <Loading show={processShow} />
      <StyledModal
        open={open}
        onClose={handleClose}
        closeAfterTransition
        aria-labelledby="tournament-registration-modal"
      >
        <Fade in={open} timeout={400}>
          <ModalContainer>
            {/* Header */}
            <ModalHeader>
              <CloseButton onClick={handleClose}>
                <FontAwesomeIcon icon={faTimes} style={{ fontSize: "16px" }} />
              </CloseButton>

              <HeaderContent>
                <HeaderIcon>
                  <FontAwesomeIcon icon={faTrophy} />
                </HeaderIcon>
                <HeaderText>
                  <ModalTitle>Registro al Torneo</ModalTitle>
                  <ModalSubtitle>
                    {isFree ? "Registro Gratuito" : "Compra tu entrada"}
                  </ModalSubtitle>
                </HeaderText>
              </HeaderContent>
            </ModalHeader>

            <ModalContent>
              {/* Información del torneo */}
              <Slide in direction="up" timeout={600}>
                <TournamentInfoCard>
                  <CardContent sx={{ p: 3 }}>
                    <TournamentHeader>
                      {tournament.image ? (
                        <TournamentAvatar
                          src={tournament.image}
                          alt={tournament.title}
                          variant="rounded"
                        />
                      ) : (
                        <TournamentAvatar
                          sx={{
                            bgcolor: "rgba(228, 188, 85, 0.2)",
                            color: "#e4bc55",
                          }}
                          variant="rounded"
                        >
                          <FontAwesomeIcon
                            icon={faTrophy}
                            style={{ fontSize: "32px" }}
                          />
                        </TournamentAvatar>
                      )}

                      <TournamentDetails>
                        <TournamentName>{tournament.title}</TournamentName>
                        <TournamentType>
                          {tournament.idRules?.phasename || "Torneo de Trading"}
                        </TournamentType>
                        <ChipContainer>
                          <StyledChip
                            label={`${
                              tournament.competitors?.length + 158 || 0
                            }/${tournament.quotas} participantes`}
                            size="small"
                            variant={isFull ? "error" : "success"}
                            icon={
                              <FontAwesomeIcon
                                icon={faUsers}
                                style={{ fontSize: "12px" }}
                              />
                            }
                          />
                        </ChipContainer>
                      </TournamentDetails>
                    </TournamentHeader>

                    {/* Progreso de cupos */}
                    <QuotaSection>
                      <QuotaHeader>
                        <QuotaLabel>
                          <FontAwesomeIcon
                            icon={faUsers}
                            style={{ fontSize: "14px" }}
                          />
                          Cupos disponibles
                        </QuotaLabel>
                        <QuotaValue>
                          {quotaProgress.toFixed(1)}% ocupado
                        </QuotaValue>
                      </QuotaHeader>
                      <StyledLinearProgress
                        variant="determinate"
                        value={quotaProgress}
                        quotaProgress={quotaProgress}
                      />
                    </QuotaSection>

                    {/* Fechas importantes */}
                    <DatesGrid>
                      <DateBox>
                        <DateLabel>
                          <FontAwesomeIcon
                            icon={faCalendarAlt}
                            style={{ fontSize: "10px" }}
                          />
                          Registro hasta
                        </DateLabel>
                        <DateValue>
                          {formatDate4(tournament.registrationEndDate)}
                        </DateValue>
                      </DateBox>
                      <DateBox>
                        <DateLabel>
                          <FontAwesomeIcon
                            icon={faStopwatch}
                            style={{ fontSize: "10px" }}
                          />
                          Inicia torneo
                        </DateLabel>
                        <DateValue>
                          {formatDate4(tournament.tournamentStartDate)}
                        </DateValue>
                      </DateBox>
                    </DatesGrid>
                  </CardContent>
                </TournamentInfoCard>
              </Slide>

              {/* Estado del registro */}
              <Zoom in timeout={800}>
                <AlertStyled severity={registrationStatus.severity}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <FontAwesomeIcon
                      icon={
                        registrationStatus.severity === "success"
                          ? faCheckCircle
                          : registrationStatus.severity === "warning"
                          ? faExclamationTriangle
                          : registrationStatus.severity === "error"
                          ? faTimes
                          : faInfo
                      }
                      style={{ fontSize: "16px" }}
                    />
                    {registrationStatus.message}
                  </Box>
                </AlertStyled>
              </Zoom>

              {registrationStatus.canRegister && (
                <Fade in timeout={1000}>
                  <Box>
                    {/* Sección de precios */}
                    <PricingSection>
                      <PricingTitle>
                        <FontAwesomeIcon icon={isFree ? faGem : faDollarSign} />
                        {isFree ? "Entrada Gratuita" : "Detalles del Pago"}
                      </PricingTitle>

                      <PriceRow>
                        <PriceLabel>
                          <FontAwesomeIcon
                            icon={faTicket}
                            style={{ fontSize: "14px" }}
                          />
                          {isFree ? "Entrada:" : "Precio de entrada:"}
                        </PriceLabel>
                        <PriceValue variant={isFree ? "free" : "default"}>
                          {isFree ? (
                            <Box display="flex" alignItems="center" gap={0.5}>
                              <FontAwesomeIcon
                                icon={faGem}
                                style={{ fontSize: "16px" }}
                              />
                              GRATIS
                            </Box>
                          ) : (
                            formatter.format(tournament.price)
                          )}
                        </PriceValue>
                      </PriceRow>

                      {/* Cupón (solo para torneos pagos) */}
                      {!isFree && (
                        <Collapse in timeout={800}>
                          <CouponSection>
                            <CouponContainer>
                              <StyledTextField
                                label="Cupón de descuento"
                                variant="outlined"
                                value={coupon}
                                onChange={(e) => setCoupon(e.target.value)}
                                size="small"
                                placeholder="Ingresa tu cupón"
                                InputProps={{
                                  startAdornment: (
                                    <Box sx={{ mr: 1, color: "#e4bc55" }}>
                                      <FontAwesomeIcon
                                        icon={faTag}
                                        style={{ fontSize: "14px" }}
                                      />
                                    </Box>
                                  ),
                                }}
                              />
                              <CouponButton
                                onClick={aplicaCupon}
                                disabled={!coupon.trim()}
                                startIcon={
                                  <FontAwesomeIcon
                                    icon={faMagic}
                                    style={{ fontSize: "14px" }}
                                  />
                                }
                              >
                                Aplicar
                              </CouponButton>
                            </CouponContainer>
                            <CouponHint>
                              <FontAwesomeIcon
                                icon={faInfo}
                                style={{ fontSize: "12px" }}
                              />
                              Puedes utilizar tus cupones para obtener
                              descuentos
                            </CouponHint>
                          </CouponSection>
                        </Collapse>
                      )}

                      {/* Descuento (solo si hay descuento) */}
                      {discount > 0 && (
                        <Zoom in timeout={600}>
                          <PriceRow>
                            <PriceLabel>
                              <FontAwesomeIcon
                                icon={faPercent}
                                style={{ fontSize: "14px" }}
                              />
                              Descuento ({(discountPercentage * 100).toFixed(0)}
                              %):
                            </PriceLabel>
                            <PriceValue variant="success">
                              <FontAwesomeIcon
                                icon={faRocket}
                                style={{ fontSize: "14px" }}
                              />
                              -${discount.toFixed(2)}
                            </PriceValue>
                          </PriceRow>
                        </Zoom>
                      )}

                      {/* Saldo (solo para torneos pagos) */}
                      {!isFree && (
                        <PriceRow>
                          <PriceLabel>
                            <FontAwesomeIcon
                              icon={faWallet}
                              style={{ fontSize: "14px" }}
                            />
                            Tu saldo actual:
                          </PriceLabel>
                          <PriceValue
                            variant={
                              walletInfo.balance >= total ? "success" : "error"
                            }
                          >
                            <FontAwesomeIcon
                              icon={
                                walletInfo.balance >= total
                                  ? faCheckCircle
                                  : faExclamationTriangle
                              }
                              style={{ fontSize: "14px" }}
                            />
                            {formatter.format(walletInfo.balance || 0)}
                          </PriceValue>
                        </PriceRow>
                      )}

                      {/* Total */}
                      <PriceRow>
                        <PriceLabel>
                          <FontAwesomeIcon
                            icon={faCoins}
                            style={{ fontSize: "16px" }}
                          />
                          Total a pagar:
                        </PriceLabel>
                        <PriceValue variant="primary">
                          {isFree ? (
                            <Box display="flex" alignItems="center" gap={0.5}>
                              <FontAwesomeIcon
                                icon={faCrown}
                                style={{ fontSize: "20px" }}
                              />
                              GRATIS
                            </Box>
                          ) : (
                            <Box display="flex" alignItems="center" gap={0.5}>
                              <FontAwesomeIcon
                                icon={faDollarSign}
                                style={{ fontSize: "20px" }}
                              />
                              {total.toFixed(2)}
                            </Box>
                          )}
                        </PriceValue>
                      </PriceRow>
                    </PricingSection>

                    {/* Términos y condiciones */}
                    <Slide in direction="up" timeout={1200}>
                      <TermsSection>
                        <StyledFormControlLabel
                          control={
                            <Checkbox
                              checked={termcondition}
                              onChange={(e) =>
                                setTermcondition(e.target.checked)
                              }
                            />
                          }
                          label="Acepto los términos y condiciones del torneo"
                        />
                      </TermsSection>
                    </Slide>
                  </Box>
                </Fade>
              )}
            </ModalContent>

            {/* Botones de acciones */}
            <ModalActions>
              <ActionButtons>
                <ActionButton
                  variant="secondary"
                  startIcon={
                    <FontAwesomeIcon
                      icon={faTimes}
                      style={{ fontSize: "16px" }}
                    />
                  }
                  onClick={handleClose}
                >
                  Cancelar
                </ActionButton>

                {registrationStatus.canRegister && (
                  <ActionButton
                    variant="primary"
                    startIcon={
                      <FontAwesomeIcon
                        icon={isFree ? faUserPlus : faShoppingCart}
                        style={{ fontSize: "16px" }}
                      />
                    }
                    onClick={completarRegistro}
                    disabled={
                      !termcondition || (!isFree && walletInfo.balance < total)
                    }
                  >
                    {isFree ? "Registrarse Gratis" : "Completar Compra"}
                  </ActionButton>
                )}
              </ActionButtons>
            </ModalActions>
          </ModalContainer>
        </Fade>
      </StyledModal>
    </>
  );
};

export default TournamentRegistrationModal;
