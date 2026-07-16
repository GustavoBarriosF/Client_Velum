import { formatter, formatValue } from "@/utils/formatDate";
import {
  Box,
  Button,
  CardContent,
  Grid,
  Typography,
  Card,
  Chip,
  Zoom,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import OrderModal from "./OrderModal";
import ChallengeDetails from "./ChallengeDetails";
import InfoDialog from "../../widgets/Dialog/InfoDialog";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { formatCurrency } from "@/utils/helpers";
import { COLORS } from "@/utils/Colors";
import PriceDisplayComponent from "../../customs/PriceDisplay";
import { faAtom, faChartLine, faCheck, faCogs, faCoins, faCrown, faFire, faGem, faGlobe, faRocket, faStopwatch, faTrophy, faWallet, faWaveSquare } from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const PremiumCard = styled(Card)(
  ({ theme, variant: cardVariant = "default" }) => {
    const variants = {
      default: {
        bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.98) 0%, 
        rgba(7, 255, 114, 0.08) 50%,
        rgba(18, 32, 52, 0.95) 100%)`,
        borderColor: "rgba(7, 255, 114, 0.3)",
        glowColor: "rgba(7, 255, 114, 0.15)",
      },
      premium: {
        bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.98) 0%, 
        rgba(7, 255, 114, 0.08) 50%,
        rgba(18, 32, 52, 0.95) 100%)`,
        borderColor: "rgba(7, 255, 114, 0.3)",
        glowColor: "rgba(7, 255, 114, 0.15)",
      },
      elite: {
        bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.98) 0%, 
        rgba(7, 255, 114, 0.08) 50%,
        rgba(18, 32, 52, 0.95) 100%)`,
        borderColor: "rgba(7, 255, 114, 0.3)",
        glowColor: "rgba(7, 255, 114, 0.15)",
      },
    };

    const style = variants[cardVariant];

    return {
      background: style.bg,
      backdropFilter: "blur(25px)",
      border: `1px solid ${style.borderColor}`,
      borderRadius: "24px",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
      transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
      cursor: "pointer",
      boxShadow: `
      0 12px 40px rgba(0, 0, 0, 0.4),
      0 6px 20px ${style.glowColor},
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
        ${style.borderColor.replace("0.3", "1")} 0%, 
        ${style.borderColor.replace("0.3", "0.5")} 50%, 
        ${style.borderColor.replace("0.3", "1")} 100%)`,
        borderRadius: "24px 24px 0 0",
        boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
      },

      "&::after": {
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `radial-gradient(circle at 20% 50%, ${style.glowColor} 0%, transparent 50%),
                   radial-gradient(circle at 80% 20%, ${style.glowColor} 0%, transparent 50%)`,
        opacity: 0,
        transition: "opacity 0.5s ease",
        pointerEvents: "none",
        borderRadius: "24px",
      },

      "&:hover": {
        transform: "translateY(-12px) scale(1.03)",
        borderColor: style.borderColor.replace("0.3", "0.8"),
        boxShadow: `
        0 25px 60px rgba(0, 0, 0, 0.5),
        0 12px 30px ${style.glowColor}80,
        inset 0 1px 0 rgba(7, 255, 114, 0.2)
      `,

        "&::after": {
          opacity: 1,
        },

        "& .card-image": {
          transform: "scale(1.1)",
        },

        "& .card-title": {
          background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        },

        "& .action-buttons .MuiButton-root": {
          transform: "translateY(-3px)",
        },

        "& .floating-badge": {
          transform: "scale(1.1) rotate(5deg)",
        },

        "& .price-display": {
          transform: "scale(1.05)",
        },
      },

      [theme.breakpoints.down("md")]: {
        "&:hover": {
          transform: "translateY(-8px) scale(1.02)",
        },
      },
    };
  }
);

const ImageContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  height: "180px",
  overflow: "hidden",
  borderRadius: "24px 24px 0 0",
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.1) 0%, 
    rgba(5, 204, 91, 0.05) 100%)`,
}));

const ChallengeImage = styled("img")(({ theme }) => ({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  objectPosition: "center center",
  transition: "transform 0.5s ease",
  filter: "brightness(0.9) contrast(1.1)",
}));

const ImagePlaceholder = styled(Box)(({ theme }) => ({
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(5, 204, 91, 0.1) 100%)`,
  position: "relative",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at center, rgba(7, 255, 114, 0.2) 0%, transparent 70%)`,
  },
}));

const PlaceholderIcon = styled(Box)(({ theme }) => ({
  fontSize: "80px",
  color: "#07ff72",
  opacity: 0.8,
  position: "relative",
  zIndex: 1,
  animation: "pulse 2s ease-in-out infinite",

  "@keyframes pulse": {
    "0%, 100%": {
      opacity: 0.8,
    },
    "50%": {
      opacity: 0.4,
    },
  },
}));

const ImageOverlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  padding: theme.spacing(3, 2, 2, 2),
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
}));

const PriceDisplay = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 900,
  fontSize: "1.6rem",
  lineHeight: 1,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  transition: "transform 0.3s ease",
  position: "relative",

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-2px",
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    borderRadius: "1px",
    transform: "scaleX(0)",
    transition: "transform 0.3s ease",
    transformOrigin: "left",
  },

  "&:hover::after": {
    transform: "scaleX(1)",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1.4rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.2rem",
  },
}));

const StatusBadge = styled(Chip)(({ theme, status = "active" }) => {
  const statusStyles = {
    active: {
      bg: "rgba(7, 255, 114, 0.2)",
      color: "#07ff72",
      border: "rgba(7, 255, 114, 0.5)",
      icon: faCheck,
    },
    premium: {
      bg: "rgba(3, 169, 244, 0.2)",
      color: "#03a9f4",
      border: "rgba(3, 169, 244, 0.5)",
      icon: faCrown,
    },
    elite: {
      bg: "rgba(255, 193, 7, 0.2)",
      color: "#ffc107",
      border: "rgba(255, 193, 7, 0.5)",
      icon: faGem,
    },
    hot: {
      bg: "rgba(255, 87, 34, 0.2)",
      color: "#ff5722",
      border: "rgba(255, 87, 34, 0.5)",
      icon: faFire,
    },
  };

  const style = statusStyles[status];

  return {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 2,
    backgroundColor: style.bg,
    color: style.color,
    border: `1px solid ${style.border}`,
    fontWeight: 700,
    fontSize: "0.75rem",
    textTransform: "uppercase",
    height: "32px",
    borderRadius: "16px",
    backdropFilter: "blur(10px)",
    boxShadow: `0 4px 12px ${style.border}60`,
    transition: "all 0.3s ease",

    "& .MuiChip-label": {
      padding: "0 12px",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },

    "&:hover": {
      transform: "scale(1.1) rotate(5deg)",
      boxShadow: `0 6px 20px ${style.border}80`,
    },
  };
});

const FloatingFeature = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 16,
  left: 16,
  zIndex: 2,
  background: `linear-gradient(135deg, rgba(7, 255, 114, 0.9), rgba(5, 204, 91, 0.8))`,
  color: "#122034",
  padding: theme.spacing(0.5, 1.5),
  borderRadius: "20px",
  fontSize: "0.75rem",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  backdropFilter: "blur(10px)",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.4)",
  transition: "all 0.3s ease",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),

  "&:hover": {
    transform: "scale(1.05)",
    boxShadow: "0 6px 20px rgba(7, 255, 114, 0.6)",
  },
}));

const DiscountBanner = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 20,
  right: -35,
  zIndex: 3,
  background: `linear-gradient(135deg, #f44336 0%, #d32f2f 100%)`,
  color: "#ffffff",
  padding: theme.spacing(0.5, 5),
  transform: "rotate(45deg)",
  fontSize: "0.75rem",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  boxShadow: "0 4px 12px rgba(244, 67, 54, 0.5)",
  textAlign: "center",
  minWidth: "150px",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "1px",
    background: "rgba(255, 255, 255, 0.3)",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "1px",
    background: "rgba(0, 0, 0, 0.2)",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.65rem",
    padding: theme.spacing(0.4, 4.5),
    minWidth: "140px",
  },
}));

const CardContentStyled = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2),
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
  position: "relative",

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.5),
  },
}));

const ChallengeTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1.1rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(1.5),
  transition: "all 0.3s ease",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
  position: "relative",

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-4px",
    left: 0,
    width: "30px",
    height: "2px",
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    borderRadius: "1px",
    transition: "width 0.3s ease",
  },

  "&:hover::after": {
    width: "60px",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.95rem",
    marginBottom: theme.spacing(1),
  },
}));

const InfoGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(2),

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
    marginBottom: theme.spacing(1.5),
  },
}));

const InfoItem = styled(Box)(({ theme }) => ({
  background: "rgba(7, 255, 114, 0.05)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "8px",
  padding: theme.spacing(1),
  transition: "all 0.3s ease",
  position: "relative",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background: `linear-gradient(90deg, transparent, rgba(7, 255, 114, 0.1), transparent)`,
    transition: "left 0.6s ease",
  },

  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.08)",
    borderColor: "rgba(7, 255, 114, 0.4)",
    transform: "translateY(-1px)",
    boxShadow: "0 2px 8px rgba(7, 255, 114, 0.2)",

    "&::before": {
      left: "100%",
    },
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(0.8),
  },
}));

const InfoLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.75rem",
  fontWeight: 600,
  opacity: 0.8,
  marginBottom: theme.spacing(0.5),
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
}));

const InfoValue = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontSize: "0.8rem",
  fontWeight: 700,
  lineHeight: 1.2,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.75rem",
  },
}));

const KingsHighlight = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(5, 204, 91, 0.1) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "12px",
  padding: theme.spacing(1.5),
  marginBottom: theme.spacing(2),
  textAlign: "center",
  position: "relative",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    borderRadius: "12px 12px 0 0",
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.2),
    marginBottom: theme.spacing(1.5),
  },
}));

const KingsLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.75rem",
  fontWeight: 600,
  opacity: 0.8,
  marginBottom: theme.spacing(0.5),
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(0.5),

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.7rem",
    letterSpacing: "0.3px",
  },
}));

const KingsAmount = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 900,
  fontSize: "1.4rem",
  lineHeight: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(0.5),

  [theme.breakpoints.down("md")]: {
    fontSize: "1.2rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.1rem",
  },
}));

const ActionButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  marginTop: "auto",

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.8),
  },
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: "linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)",
        color: "#122034",
        hoverBg: "linear-gradient(135deg, #05cc5b 0%, #07ff72 100%)",
        shadow: "0 4px 12px rgba(7, 255, 114, 0.3)",
        hoverShadow: "0 6px 20px rgba(7, 255, 114, 0.5)",
      },
      secondary: {
        bg: "transparent",
        color: "#ffffff",
        border: "2px solid rgba(7, 255, 114, 0.4)",
        hoverBg: "rgba(7, 255, 114, 0.1)",
        shadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
        hoverShadow: "0 6px 20px rgba(7, 255, 114, 0.3)",
      },
      disabled: {
        bg: "rgba(158, 158, 158, 0.2)",
        color: "rgba(255, 255, 255, 0.5)",
        border: "2px solid rgba(158, 158, 158, 0.3)",
        hoverBg: "rgba(158, 158, 158, 0.2)",
        shadow: "none",
        hoverShadow: "none",
      },
    };

    const style = variants[buttonVariant];

    return {
      background: style.bg,
      color: style.color,
      border: style.border || "none",
      fontWeight: 700,
      fontSize: "0.75rem",
      textTransform: "uppercase",
      letterSpacing: "0.3px",
      borderRadius: "10px",
      padding: theme.spacing(1, 1.5),
      minHeight: "36px",
      flex: 1,
      boxShadow: style.shadow,
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      position: "relative",
      overflow: "hidden",

      "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: "-100%",
        width: "100%",
        height: "100%",
        background: `linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)`,
        transition: "left 0.6s ease",
      },

      "&:hover": {
        background: style.hoverBg,
        transform: buttonVariant !== "disabled" ? "translateY(-2px)" : "none",
        boxShadow: style.hoverShadow,

        "&::before": {
          left: buttonVariant !== "disabled" ? "100%" : "-100%",
        },
      },

      "&:active": {
        transform: buttonVariant !== "disabled" ? "translateY(-1px)" : "none",
      },

      [theme.breakpoints.down("sm")]: {
        fontSize: "0.7rem",
        padding: theme.spacing(0.8, 1.2),
        minHeight: "32px",
        letterSpacing: "0.2px",
      },
    };
  }
);

const FeatureBadges = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(0.5),
  flexWrap: "wrap",
  marginBottom: theme.spacing(1.5),
  justifyContent: "center",

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.3),
    marginBottom: theme.spacing(1),
  },
}));

const FeatureBadge = styled(Chip)(
  ({ theme, variant: badgeVariant = "default" }) => {
    const variants = {
      default: {
        bg: "rgba(7, 255, 114, 0.1)",
        color: "#07ff72",
        border: "rgba(7, 255, 114, 0.3)",
      },
      success: {
        bg: "rgba(7, 255, 114, 0.1)",
        color: "#07ff72",
        border: "rgba(7, 255, 114, 0.3)",
      },
      info: {
        bg: "rgba(3, 169, 244, 0.1)",
        color: "#03a9f4",
        border: "rgba(3, 169, 244, 0.3)",
      },
      warning: {
        bg: "rgba(255, 152, 0, 0.1)",
        color: "#ff9800",
        border: "rgba(255, 152, 0, 0.3)",
      },
    };

    const colors = variants[badgeVariant];

    return {
      backgroundColor: colors.bg,
      color: colors.color,
      border: `1px solid ${colors.border}`,
      fontSize: "0.6rem",
      fontWeight: 600,
      height: "20px",
      borderRadius: "10px",
      transition: "all 0.3s ease",

      "& .MuiChip-label": {
        padding: "0 6px",
        textTransform: "uppercase",
        letterSpacing: "0.2px",
      },

      "&:hover": {
        backgroundColor: colors.bg.replace("0.1", "0.2"),
        borderColor: colors.color,
        transform: "translateY(-1px) scale(1.05)",
        boxShadow: `0 2px 6px ${colors.border}60`,
      },

      [theme.breakpoints.down("sm")]: {
        fontSize: "0.55rem",
        height: "18px",
        "& .MuiChip-label": {
          padding: "0 4px",
        },
      },
    };
  }
);

// Determinar variante de la tarjeta basada en el precio
const getCardVariant = (price) => {
  if (price >= 1000) return "elite";
  if (price >= 500) return "premium";
  return "default";
};

// Determinar estado del badge
const getBadgeStatus = (data) => {
  if (data.typeChallenge?.toLowerCase().includes("elite")) return "elite";
  if (data.typeChallenge?.toLowerCase().includes("premium")) return "premium";
  if (data.estado === "ACTIVO") return "active";
  return "hot";
};

// Obtener icono del mercado
const getMarketIcon = (market) => {
  switch (market?.toLowerCase()) {
    case "synthetics":
      return faAtom;
    case "weltrade":
      return faWaveSquare;
    case "forex":
      return faChartLine;
    default:
      return faGlobe;
  }
};

// Función para calcular el porcentaje de descuento
const calculateDiscountPercentage = (originalPrice, discountedPrice) => {
  const discount = ((originalPrice - discountedPrice) / originalPrice) * 100;
  return Math.round(discount);
};

export default function CardGetChallenge({ data, cuponCode, index = 0 }) {
  const router = useRouter();

  const [openModalDetails, setOpenModalDetails] = useState(false);
  const [open, setOpen] = useState(false);

  const handleOpenDialog = () => setOpen(true);
  const handleCloseDialog = () => setOpen(false);
  const handleOpenModalDetails = () => setOpenModalDetails(true);
  const handleCloseModalDetails = () => setOpenModalDetails(false);

  const cardVariant = getCardVariant(data.totalPrice);
  const badgeStatus = getBadgeStatus(data);
  const marketIcon = getMarketIcon(data.typeMarket);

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

  return (
    <>
      <InfoDialog onClose={handleCloseDialog} open={open} />

      <Grid item xs={12} sm={6} lg={4}>
        <Zoom in timeout={600} style={{ transitionDelay: `${index * 100}ms` }}>
          <PremiumCard className="challenge-card" variant={cardVariant}>
            {/* Imagen del desafío */}
            <ImageContainer>
              {data.img ? (
                <ChallengeImage
                  className="card-image"
                  src={data.img}
                  alt={`Desafío ${data.capitalPlan}`}
                />
              ) : (
                <ImagePlaceholder>
                  <PlaceholderIcon>
                    <FontAwesomeIcon icon={faTrophy} />
                  </PlaceholderIcon>
                </ImagePlaceholder>
              )}

              {/* Banda de descuento */}
              {data.fixedDisconunt > 0 && (
                <DiscountBanner>
                  {calculateDiscountPercentage(data.pricePlan, data.totalPrice)}
                  % OFF
                </DiscountBanner>
              )}

              {/* Overlay con precio */}
              <ImageOverlay>
                {!data.fixedDisconunt > 0 ? (
                  <PriceDisplay className="price-display"></PriceDisplay>
                ) : data.activation === 0 ? (
                  <Chip
                    size="small"
                    label={<PriceDisplayComponent amount={data.totalPrice} />}
                    sx={{
                      backgroundColor: COLORS.red,
                      color: COLORS.black,
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      height: "24px",
                      px: 1,
                    }}
                  />
                ) : (
                  <Chip
                    size="small"
                    label={`Activación ${formatValue(data.valueActivation, 2)}`}
                    sx={{
                      backgroundColor: COLORS.primary,
                      color: COLORS.black,
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      height: "24px",
                      px: 1,
                    }}
                  />
                )}

                {data?.activation === 0 ? (
                  <Chip
                    size="small"
                    label={`${formatValue(data.pricePlan, 0)}`}
                    sx={{
                      backgroundColor: COLORS.primary,
                      color: COLORS.black,
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      height: "24px",
                      px: 1,
                      textDecoration:
                        !data.fixedDisconunt > 0 ? "none" : "line-through",
                    }}
                  />
                ) : (
                  <Chip
                    size="small"
                    label={<PriceDisplayComponent amount={data.totalPrice} />}
                    sx={{
                      backgroundColor: COLORS.red,
                      color: COLORS.black,
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      height: "24px",
                      px: 1,
                    }}
                  />
                )}
              </ImageOverlay>
            </ImageContainer>

            <CardContentStyled>
              {/* Título del desafío */}
              <ChallengeTitle className="card-title" variant="h5">
                Desafío {formatCurrency(data.capitalPlan)}
              </ChallengeTitle>

              {/* Kings destacado */}
              <KingsHighlight>
                <KingsLabel>
                  <FontAwesomeIcon
                    icon={faWallet}
                    style={{ fontSize: "12px", color: "#07ff72" }}
                  />
                  Capital operativo
                </KingsLabel>
                <KingsAmount>
                  <FontAwesomeIcon
                    icon={faCoins}
                    style={{ fontSize: "1rem", color: "#07ff72" }}
                  />
                  {formatValue(data.capitalPlan, 0)}
                </KingsAmount>
              </KingsHighlight>

              {/* Grid de información */}
              <InfoGrid>
                <InfoItem>
                  <InfoLabel>
                    <FontAwesomeIcon
                      icon={marketIcon}
                      style={{ fontSize: "10px" }}
                    />
                    Mercado
                  </InfoLabel>
                  <InfoValue>{data.typeMarket}</InfoValue>
                </InfoItem>

                <InfoItem>
                  <InfoLabel>
                    <FontAwesomeIcon
                      icon={faCogs}
                      style={{ fontSize: "10px" }}
                    />
                    Tipo
                  </InfoLabel>
                  <InfoValue>{data.typeChallenge}</InfoValue>
                </InfoItem>
              </InfoGrid>

              {/* Botones de acción */}
              <ActionButtons className="action-buttons">
                <ActionButton
                  variant="primary"
                  startIcon={
                    <FontAwesomeIcon
                      icon={data.estado === "ACTIVO" ? faRocket : faStopwatch}
                      style={{ fontSize: "10px" }}
                    />
                  }
                  onClick={() => {
                    if (data.estado === "ACTIVO") {
                      localStorage.setItem("infoPlan", JSON.stringify(data));
                      if (cuponCode) {
                        router.push(
                          `/Dashboard/evaluation/get-challenge/challenges/challenge?idPlan=${data?._id}&cuponCode=${cuponCode}`
                        );
                      } else {
                        router.push(
                          `/Dashboard/evaluation/get-challenge/challenges/challenge?idPlan=${data?._id}`
                        );
                      }
                    } else {
                      handleOpenDialog();
                    }
                  }}
                >
                  {data.estado === "ACTIVO" ? "Aplicar" : "Pronto"}
                </ActionButton>
              </ActionButtons>
            </CardContentStyled>
          </PremiumCard>
        </Zoom>
      </Grid>
    </>
  );
}
