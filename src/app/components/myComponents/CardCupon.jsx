import React from "react";
import { formatShortDate } from "@/utils/formatDate";
import { copyToClipboard } from "@/utils/helpFunction";
import {
  Box,
  Button,
  CardContent,
  Grid,
  Typography,
  Chip,
  Zoom,
  Fade,
  IconButton,
  Tooltip,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGift,
  faCopy,
  faRocket,
  faPercentage,
  faCrown,
  faUsers,
  faUserTag,
  faCalendarAlt,
  faTag,
  faStarOfLife as faSparkles,
  faMagic,
  faGem,
  faFire,
  faStar,
  faCircleCheck,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";
import { IconPercentage } from "@tabler/icons-react";

// Styled Components con nueva paleta y UX mejorada
const CouponCard = styled(Box)(({ theme, variant = "general" }) => {
  const variants = {
    general: {
      primaryColor: "#07ff72",
      secondaryColor: "#05cc5c",
      bgGradient: "rgba(7, 255, 114, 0.08)",
      borderColor: "rgba(7, 255, 114, 0.4)",
      glowColor: "rgba(7, 255, 114, 0.2)",
      icon: faGem,
      label: "General",
    },
    personal: {
      primaryColor: "#00d4ff",
      secondaryColor: "#0099cc",
      bgGradient: "rgba(0, 212, 255, 0.08)",
      borderColor: "rgba(0, 212, 255, 0.4)",
      glowColor: "rgba(0, 212, 255, 0.2)",
      icon: faCrown,
      label: "Personal",
    },
    referral: {
      primaryColor: "#ff2e97",
      secondaryColor: "#cc2579",
      bgGradient: "rgba(255, 46, 151, 0.08)",
      borderColor: "rgba(255, 46, 151, 0.4)",
      glowColor: "rgba(255, 46, 151, 0.2)",
      icon: faUsers,
      label: "Afiliado",
    },
  };

  const style = variants[variant];

  return {
    background: `linear-gradient(145deg, 
      #122034 0%, 
      ${style.bgGradient} 100%)`,
    backdropFilter: "blur(20px)",
    border: `2px solid ${style.borderColor}`,
    borderRadius: "24px",
    padding: 0,
    position: "relative",
    overflow: "hidden",
    transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
    boxShadow: `
      0 10px 40px rgba(0, 0, 0, 0.4),
      0 4px 20px ${style.glowColor},
      inset 0 1px 0 rgba(255, 255, 255, 0.05)
    `,
    minHeight: "380px",
    height: "100%",
    display: "flex",
    flexDirection: "column",

    // Borde superior con gradiente y glow
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "4px",
      background: `linear-gradient(90deg, 
        transparent 0%, 
        ${style.primaryColor} 50%, 
        transparent 100%)`,
      borderRadius: "24px 24px 0 0",
      boxShadow: `0 0 20px ${style.glowColor}`,
    },

    // Efecto de luz ambiental
    "&::after": {
      content: '""',
      position: "absolute",
      top: "-50%",
      right: "-20%",
      width: "200px",
      height: "200px",
      background: `radial-gradient(circle, ${style.primaryColor}15 0%, transparent 70%)`,
      borderRadius: "50%",
      opacity: 0.8,
      transition: "all 0.5s ease",
    },

    "&:hover": {
      transform: "translateY(-12px) scale(1.03)",
      borderColor: style.primaryColor,
      boxShadow: `
        0 25px 70px rgba(0, 0, 0, 0.5),
        0 10px 30px ${style.glowColor},
        0 0 40px ${style.glowColor},
        inset 0 1px 0 rgba(255, 255, 255, 0.1)
      `,

      "&::after": {
        top: "-30%",
        right: "-10%",
        opacity: 1,
      },

      "& .coupon-header": {
        background: `linear-gradient(135deg, ${style.primaryColor}, ${style.secondaryColor})`,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        filter: `drop-shadow(0 0 15px ${style.glowColor})`,
      },

      "& .discount-badge": {
        transform: "scale(1.1) rotate(-3deg)",
        boxShadow: `0 8px 25px ${style.glowColor}`,
      },

      "& .action-button-primary": {
        transform: "translateY(-2px)",
        boxShadow: `0 8px 30px ${style.glowColor}`,
      },

      "& .gift-icon": {
        transform: "rotate(15deg) scale(1.15)",
        filter: `drop-shadow(0 0 15px ${style.primaryColor})`,
      },

      "& .copy-button": {
        opacity: 1,
        transform: "translateX(0)",
      },
    },

    [theme.breakpoints.down("md")]: {
      minHeight: "360px",
      margin: theme.spacing(1),
    },
  };
});

const CardContentStyled = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
  height: "100%",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  zIndex: 2,

  "&:last-child": {
    paddingBottom: theme.spacing(3),
  },

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2.5),
    "&:last-child": {
      paddingBottom: theme.spacing(2.5),
    },
  },
}));

const CouponHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2),
  position: "relative",
}));

const TopSection = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: theme.spacing(1),
}));

const CouponMainInfo = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const CouponBadge = styled(Chip)(({ theme, variant = "general" }) => {
  const variants = {
    general: {
      color: "#07ff72",
      bg: "rgba(7, 255, 114, 0.15)",
      border: "rgba(7, 255, 114, 0.5)",
      glow: "rgba(7, 255, 114, 0.3)",
    },
    personal: {
      color: "#00d4ff",
      bg: "rgba(0, 212, 255, 0.15)",
      border: "rgba(0, 212, 255, 0.5)",
      glow: "rgba(0, 212, 255, 0.3)",
    },
    referral: {
      color: "#ff2e97",
      bg: "rgba(255, 46, 151, 0.15)",
      border: "rgba(255, 46, 151, 0.5)",
      glow: "rgba(255, 46, 151, 0.3)",
    },
  };

  const style = variants[variant];

  return {
    backgroundColor: style.bg,
    color: style.color,
    border: `1.5px solid ${style.border}`,
    fontWeight: 700,
    fontSize: "0.7rem",
    textTransform: "uppercase",
    height: "26px",
    borderRadius: "13px",
    backdropFilter: "blur(10px)",
    boxShadow: `0 4px 15px ${style.glow}, inset 0 1px 0 rgba(255, 255, 255, 0.1)`,
    transition: "all 0.3s ease",

    "& .MuiChip-label": {
      padding: "0 10px",
      display: "flex",
      alignItems: "center",
      gap: "4px",
      fontWeight: 800,
      letterSpacing: "0.5px",
    },

    "& .MuiChip-icon": {
      fontSize: "10px",
      marginLeft: "2px",
      marginRight: "-2px",
      filter: `drop-shadow(0 0 4px ${style.color})`,
    },
  };
});

const CouponTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 900,
  fontSize: "1.1rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "2px",
  transition: "all 0.3s ease",
  opacity: 0.9,

  [theme.breakpoints.down("md")]: {
    fontSize: "1rem",
  },
}));

const DiscountBadge = styled(Box)(({ theme, variant = "general" }) => {
  const variants = {
    general: {
      primary: "#07ff72",
      secondary: "#05cc5c",
    },
    personal: {
      primary: "#00d4ff",
      secondary: "#0099cc",
    },
    referral: {
      primary: "#ff2e97",
      secondary: "#cc2579",
    },
  };

  const style = variants[variant];

  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing(0.75),
    background: `linear-gradient(135deg, ${style.primary}, ${style.secondary})`,
    color: "#122034",
    padding: theme.spacing(1.5, 2.5),
    borderRadius: "16px",
    fontWeight: 900,
    fontSize: "2rem",
    textTransform: "uppercase",
    letterSpacing: "1px",
    boxShadow: `
      0 8px 25px rgba(0, 0, 0, 0.3),
      0 4px 15px ${style.primary}40,
      inset 0 2px 0 rgba(255, 255, 255, 0.3),
      inset 0 -2px 0 rgba(0, 0, 0, 0.2)
    `,
    marginBottom: theme.spacing(2),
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
      background:
        "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
      animation: "shimmer 3s infinite",
    },

    "@keyframes shimmer": {
      "0%": {
        left: "-100%",
      },
      "100%": {
        left: "200%",
      },
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "1.75rem",
      padding: theme.spacing(1.25, 2),
    },
  };
});

const CouponCodeSection = styled(Box)(({ theme, variant = "general" }) => {
  const variants = {
    general: "rgba(7, 255, 114, 0.08)",
    personal: "rgba(0, 212, 255, 0.08)",
    referral: "rgba(255, 46, 151, 0.08)",
  };

  return {
    background: variants[variant],
    border: "1px dashed rgba(255, 255, 255, 0.2)",
    borderRadius: "12px",
    padding: theme.spacing(1.5, 2),
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing(1.5),
    marginBottom: theme.spacing(2),
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",

    "&:hover": {
      background: variants[variant].replace("0.08", "0.12"),
      borderColor: "rgba(255, 255, 255, 0.3)",
    },
  };
});

const CodeText = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.25),
}));

const CodeLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.65rem",
  fontWeight: 600,
  opacity: 0.6,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

const CodeValue = styled(Typography)(({ theme, variant = "general" }) => {
  const variants = {
    general: "#07ff72",
    personal: "#00d4ff",
    referral: "#ff2e97",
  };

  return {
    color: variants[variant],
    fontSize: "1.1rem",
    fontWeight: 800,
    letterSpacing: "2px",
    fontFamily: "monospace",
    textShadow: `0 0 10px ${variants[variant]}40`,
  };
});

const CopyButton = styled(IconButton)(({ theme, variant = "general" }) => {
  const variants = {
    general: {
      color: "#07ff72",
      glow: "rgba(7, 255, 114, 0.3)",
    },
    personal: {
      color: "#00d4ff",
      glow: "rgba(0, 212, 255, 0.3)",
    },
    referral: {
      color: "#ff2e97",
      glow: "rgba(255, 46, 151, 0.3)",
    },
  };

  const style = variants[variant];

  return {
    color: style.color,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    border: `1.5px solid ${style.color}40`,
    width: "36px",
    height: "36px",
    opacity: 0.7,
    transform: "translateX(-5px)",
    transition: "all 0.3s ease",

    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      borderColor: style.color,
      opacity: 1,
      transform: "translateX(0) scale(1.1)",
      boxShadow: `0 4px 15px ${style.glow}`,
    },

    "& svg": {
      fontSize: "14px",
    },
  };
});

const GiftSection = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: theme.spacing(2),
}));

const GiftIcon = styled(Box)(({ theme, variant = "general" }) => {
  const variants = {
    general: "#07ff72",
    personal: "#00d4ff",
    referral: "#ff2e97",
  };

  return {
    fontSize: "3.5rem",
    color: variants[variant],
    transition: "all 0.4s ease",
    filter: `drop-shadow(0 0 15px ${variants[variant]}60)`,
    animation: "float 3s ease-in-out infinite",

    "@keyframes float": {
      "0%, 100%": {
        transform: "translateY(0px)",
      },
      "50%": {
        transform: "translateY(-8px)",
      },
    },
  };
});

const DateInfo = styled(Box)(({ theme, variant = "general" }) => {
  const variants = {
    general: "rgba(7, 255, 114, 0.05)",
    personal: "rgba(0, 212, 255, 0.05)",
    referral: "rgba(255, 46, 151, 0.05)",
  };

  return {
    background: variants[variant],
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "12px",
    padding: theme.spacing(1.5),
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: theme.spacing(1.5),
    marginBottom: theme.spacing(2),
    backdropFilter: "blur(10px)",

    [theme.breakpoints.down("sm")]: {
      gridTemplateColumns: "1fr",
      gap: theme.spacing(1),
    },
  };
});

const DateItem = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.25),
  textAlign: "center",
}));

const DateLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.65rem",
  fontWeight: 600,
  opacity: 0.6,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(0.5),
}));

const DateValue = styled(Typography)(({ theme, variant = "general" }) => {
  const variants = {
    general: "#07ff72",
    personal: "#00d4ff",
    referral: "#ff2e97",
  };

  return {
    color: variants[variant],
    fontSize: "0.85rem",
    fontWeight: 700,
    letterSpacing: "0.5px",
  };
});

const ActionButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1.5),
  marginTop: "auto",
  paddingTop: theme.spacing(1.5),
}));

const ActionButton = styled(Button)(
  ({
    theme,
    variant: buttonVariant = "primary",
    couponVariant = "general",
  }) => {
    const couponVariants = {
      general: {
        primary: "#07ff72",
        secondary: "#05cc5c",
      },
      personal: {
        primary: "#00d4ff",
        secondary: "#0099cc",
      },
      referral: {
        primary: "#ff2e97",
        secondary: "#cc2579",
      },
    };

    const style = couponVariants[couponVariant];

    const buttonStyles = {
      primary: {
        background: `linear-gradient(135deg, ${style.primary} 0%, ${style.secondary} 100%)`,
        color: "#122034",
        hoverBg: `linear-gradient(135deg, ${style.secondary} 0%, ${style.primary} 100%)`,
        shadow: `0 6px 20px ${style.primary}40`,
        hoverShadow: `0 8px 30px ${style.primary}60`,
      },
      secondary: {
        background: "transparent",
        color: "#ffffff",
        border: "2px solid rgba(255, 255, 255, 0.2)",
        hoverBg: "rgba(255, 255, 255, 0.1)",
        shadow: "none",
        hoverShadow: "0 4px 15px rgba(255, 255, 255, 0.1)",
      },
    };

    const btnStyle = buttonStyles[buttonVariant];

    return {
      background: btnStyle.background,
      color: btnStyle.color,
      border: btnStyle.border || "none",
      fontWeight: 700,
      fontSize: "0.95rem",
      textTransform: "uppercase",
      borderRadius: "12px",
      padding: theme.spacing(1.5, 2.5),
      minHeight: "48px",
      boxShadow: btnStyle.shadow,
      transition: "all 0.3s ease",
      letterSpacing: "0.5px",
      position: "relative",
      overflow: "hidden",

      "&::before":
        buttonVariant === "primary"
          ? {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
              transform: "translateX(-100%)",
              transition: "transform 0.6s ease",
            }
          : {},

      "&:hover": {
        background: btnStyle.hoverBg,
        transform: "translateY(-2px)",
        boxShadow: btnStyle.hoverShadow,
        borderColor:
          buttonVariant === "secondary"
            ? "rgba(255, 255, 255, 0.4)"
            : undefined,

        "&::before":
          buttonVariant === "primary"
            ? {
                transform: "translateX(100%)",
              }
            : {},
      },

      "&:active": {
        transform: "translateY(0)",
      },

      [theme.breakpoints.down("md")]: {
        fontSize: "0.85rem",
        padding: theme.spacing(1.25, 2),
        minHeight: "44px",
      },
    };
  }
);

export default function CardCupon({ data, userId }) {
  const router = useRouter();

  // Determinar el tipo de cupón
  const getCouponVariant = () => {
    if (data.LimitByClient === true) return "personal";
    if (data.LimitByAfiliado === true) return "referral";
    return "general";
  };

  const variant = getCouponVariant();

  // Determinar la etiqueta del cupón
  const getCouponLabel = () => {
    if (variant === "personal") return "Personal";
    if (variant === "referral") return "Afiliado";
    return "General";
  };

  // Determinar el icono del cupón
  const getCouponIcon = () => {
    if (variant === "personal") return faCrown;
    if (variant === "referral") return faUsers;
    return faGem;
  };

  const handleCopyCode = () => {
    copyToClipboard({
      text: data.codigo,
      msg: "¡Código copiado exitosamente!",
    });
  };

  const handleApplyCoupon = () => {
    router.push(
      `/Dashboard/evaluation/get-challenge/challenges?cuponCode=${data.codigo}`
    );
  };

  return (
    <Grid item xs={12} sm={6} md={4} lg={4}>
      <Zoom in timeout={600}>
        <CouponCard variant={variant}>
          <CardContentStyled>
            <CouponHeader>
              <TopSection>
                <CouponMainInfo>
                  <CouponTitle className="coupon-header">
                    Cupón de Descuento
                  </CouponTitle>
                </CouponMainInfo>

                <CouponBadge
                  variant={variant}
                  label={
                    <Box display="flex" alignItems="center" gap={0.5}>
                      <FontAwesomeIcon
                        icon={getCouponIcon()}
                        style={{ fontSize: "10px" }}
                      />
                      {getCouponLabel()}
                    </Box>
                  }
                  size="small"
                />
              </TopSection>

              <DiscountBadge className="discount-badge" variant={variant}>
                {`${data.importe * 100}`}
                <IconPercentage size={35} />
              </DiscountBadge>

              <CouponCodeSection variant={variant}>
                <CodeText>
                  <CodeLabel>Código del cupón</CodeLabel>
                  <CodeValue variant={variant}>{data.codigo}</CodeValue>
                </CodeText>

                <Tooltip title="Copiar código" arrow placement="top">
                  <CopyButton
                    className="copy-button"
                    variant={variant}
                    onClick={handleCopyCode}
                    size="small"
                  >
                    <FontAwesomeIcon icon={faCopy} />
                  </CopyButton>
                </Tooltip>
              </CouponCodeSection>
            </CouponHeader>

            {/* Icono de regalo */}
            <GiftSection>
              <GiftIcon className="gift-icon" variant={variant}>
                <FontAwesomeIcon icon={faGift} />
              </GiftIcon>
            </GiftSection>

            {/* Información de fechas */}
            <DateInfo variant={variant}>
              <DateItem>
                <DateLabel>
                  <FontAwesomeIcon
                    icon={faCalendarAlt}
                    style={{ fontSize: "10px" }}
                  />
                  Válido desde
                </DateLabel>
                <DateValue variant={variant}>
                  {formatShortDate(data.fecha_inicio)}
                </DateValue>
              </DateItem>

              <DateItem>
                <DateLabel>
                  <FontAwesomeIcon
                    icon={faCalendarAlt}
                    style={{ fontSize: "10px" }}
                  />
                  Vence el
                </DateLabel>
                <DateValue variant={variant}>
                  {formatShortDate(data.fecha_caducidad)}
                </DateValue>
              </DateItem>
            </DateInfo>

            {/* Botones de acción */}
            <ActionButtons className="action-buttons">
              <ActionButton
                className="action-button-primary"
                variant="primary"
                couponVariant={variant}
                startIcon={
                  <FontAwesomeIcon icon={faBolt} style={{ fontSize: "14px" }} />
                }
                onClick={handleApplyCoupon}
                fullWidth
              >
                Aplicar Cupón
              </ActionButton>
            </ActionButtons>
          </CardContentStyled>
        </CouponCard>
      </Zoom>
    </Grid>
  );
}
