import React from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Grid,
  Alert,
  Fade,
  Zoom,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faUserPlus,
  faUsers,
  faCrown,
  faGem,
  faRocket,
  faHandshake,
  faStarOfLife as faSparkles,
  faMagic,
  faStar as faStars,
  faCheckCircle,
  faClock as faAlarmClock,
} from "@fortawesome/free-solid-svg-icons";

// Colores base Veltrix Funding
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark Veltrix Funding - RESPONSIVE
const AffiliateCard = styled(Box)(({ theme, status = false }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.96) 0%, 
    rgba(38, 38, 39, 0.98) 50%,
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  borderRadius: "24px",
  padding: theme.spacing(3),
  textAlign: "center",
  minHeight: "500px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.6),
    0 4px 16px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.18)
  `,

  [theme.breakpoints.down("lg")]: {
    minHeight: "450px",
    padding: theme.spacing(2.5),
  },

  [theme.breakpoints.down("md")]: {
    minHeight: "400px",
    padding: theme.spacing(2),
  },

  [theme.breakpoints.down("sm")]: {
    minHeight: "380px",
    padding: theme.spacing(2),
    borderRadius: "20px",
  },

  [theme.breakpoints.down(480)]: {
    minHeight: "360px",
    padding: theme.spacing(1.5),
    borderRadius: "16px",
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, 
      ${SECONDARY} 0%, 
      ${PRIMARY} 50%, 
      ${SECONDARY} 100%)`,
    borderRadius: "24px 24px 0 0",

    [theme.breakpoints.down("sm")]: {
      borderRadius: "20px 20px 0 0",
    },

    [theme.breakpoints.down(480)]: {
      borderRadius: "16px 16px 0 0",
    },
  },

  "&:hover": {
    transform: "translateY(-8px) scale(1.02)",
    borderColor: SECONDARY,
    boxShadow: `
      0 20px 60px rgba(0, 0, 0, 0.7),
      0 8px 24px rgba(7, 255, 114, 0.25),
      inset 0 1px 0 rgba(7, 255, 114, 0.28)
    `,

    [theme.breakpoints.down("md")]: {
      transform: "translateY(-4px) scale(1.01)",
    },

    [theme.breakpoints.down("sm")]: {
      transform: "translateY(-2px)",
    },

    "& .affiliate-icon": {
      transform: "scale(1.2) rotate(5deg)",
      filter: "drop-shadow(0 8px 16px rgba(7, 255, 114, 0.5))",

      [theme.breakpoints.down("sm")]: {
        transform: "scale(1.1) rotate(3deg)",
      },
    },

    "& .affiliate-title": {
      background: `linear-gradient(135deg, ${SECONDARY}, ${LIGHT})`,
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
  },
}));

const IconContainer = styled(Box)(({ theme, iconType }) => ({
  width: "80px",
  height: "80px",
  borderRadius: "50%",
  background:
    iconType === "single"
      ? `linear-gradient(135deg, rgba(7, 255, 114, 0.15), rgba(7, 255, 114, 0.05))`
      : `linear-gradient(135deg, rgba(18, 32, 52, 0.9), rgba(38, 38, 39, 0.9))`,
  border:
    iconType === "single"
      ? "2px solid rgba(7, 255, 114, 0.4)"
      : "2px solid rgba(7, 255, 114, 0.35)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(3),
  position: "relative",
  transition: "all 0.4s ease",
  boxShadow: `0 8px 24px ${
    iconType === "single" ? "rgba(7, 255, 114, 0.25)" : "rgba(0, 0, 0, 0.6)"
  }`,

  [theme.breakpoints.down("md")]: {
    width: "70px",
    height: "70px",
    marginBottom: theme.spacing(2.5),
  },

  [theme.breakpoints.down("sm")]: {
    width: "60px",
    height: "60px",
    marginBottom: theme.spacing(2),
  },

  "&::after": {
    content: '""',
    position: "absolute",
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderRadius: "50%",
    background:
      iconType === "single"
        ? `linear-gradient(45deg, ${SECONDARY}, ${LIGHT}, ${SECONDARY})`
        : `linear-gradient(45deg, ${PRIMARY}, ${SECONDARY}, ${PRIMARY})`,
    zIndex: -1,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },

  "&:hover::after": {
    opacity: 0.7,
  },
}));

const IconStyled = styled(FontAwesomeIcon)(({ theme, iconType }) => ({
  fontSize: "2rem",
  color: iconType === "single" ? SECONDARY : LIGHT,
  transition: "all 0.4s ease",

  [theme.breakpoints.down("md")]: {
    fontSize: "1.75rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
  },
}));

const AffiliateTitle = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 700,
  fontSize: "1.2rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(2),
  paddingTop: "4px",
  paddingBottom: "4px",
  transition: "all 0.3s ease",
  overflow: "visible",

  [theme.breakpoints.down("lg")]: {
    fontSize: "1.15rem",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1.1rem",
    marginBottom: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1rem",
    marginBottom: theme.spacing(1),
    lineHeight: 1.4,
  },

  [theme.breakpoints.down(480)]: {
    fontSize: "0.95rem",
  },
}));

const AffiliateDescription = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.8rem",
  fontWeight: 400,
  opacity: 0.9,
  lineHeight: 1.6,
  marginBottom: theme.spacing(3),
  maxWidth: "280px",

  [theme.breakpoints.down("lg")]: {
    fontSize: "0.875rem",
    maxWidth: "260px",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "0.85rem",
    maxWidth: "240px",
    marginBottom: theme.spacing(2.5),
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.8rem",
    maxWidth: "220px",
    marginBottom: theme.spacing(2),
    lineHeight: 1.5,
  },

  [theme.breakpoints.down(480)]: {
    fontSize: "0.75rem",
    maxWidth: "200px",
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  width: "100%",
  maxWidth: "300px",
  height: 45,
  [theme.breakpoints.down("md")]: {
    maxWidth: "280px",
    marginBottom: theme.spacing(2.5),
  },

  [theme.breakpoints.down("sm")]: {
    maxWidth: "260px",
    marginBottom: theme.spacing(2),
  },

  [theme.breakpoints.down(480)]: {
    maxWidth: "240px",
  },

  "& .MuiOutlinedInput-root": {
    color: LIGHT,
    backgroundColor: "rgba(18, 32, 52, 0.85)",
    border: "1px solid rgba(7, 255, 114, 0.25)",
    borderRadius: "12px",
    transition: "all 0.3s ease",
    fontSize: "0.875rem",

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.8rem",
      borderRadius: "10px",
    },

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      backgroundColor: "rgba(18, 32, 52, 0.9)",
      borderColor: "rgba(7, 255, 114, 0.6)",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(7, 255, 114, 0.25)",

      [theme.breakpoints.down("sm")]: {
        transform: "none",
      },
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(18, 32, 52, 0.95)",
      borderColor: SECONDARY,
      boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.35)",
    },
  },

  "& .MuiInputLabel-root": {
    color: LIGHT,
    opacity: 0.8,
    fontSize: "0.875rem",

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.8rem",
    },

    "&.Mui-focused": {
      color: SECONDARY,
    },
  },
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: `linear-gradient(135deg, ${SECONDARY} 0%, ${LIGHT} 100%)`,
        color: PRIMARY,
        hoverBg: `linear-gradient(135deg, ${LIGHT} 0%, ${SECONDARY} 100%)`,
        shadow: "0 4px 15px rgba(7, 255, 114, 0.45)",
      },
      success: {
        bg: `linear-gradient(135deg, ${PRIMARY} 0%, ${DARK} 100%)`,
        color: LIGHT,
        hoverBg: `linear-gradient(135deg, ${DARK} 0%, ${PRIMARY} 100%)`,
        shadow: "0 4px 15px rgba(0, 0, 0, 0.6)",
      },
    };

    const style = variants[buttonVariant];

    return {
      background: style.bg,
      color: style.color,
      fontWeight: 600,
      fontSize: "1rem",
      textTransform: "none",
      borderRadius: "12px",
      padding: theme.spacing(1.5, 3),
      minWidth: "200px",
      minHeight: "48px",
      boxShadow: style.shadow,
      transition: "all 0.3s ease",

      [theme.breakpoints.down("lg")]: {
        fontSize: "0.9rem",
        minWidth: "180px",
        minHeight: "44px",
        padding: theme.spacing(1.25, 2.5),
      },

      [theme.breakpoints.down("md")]: {
        fontSize: "0.875rem",
        minWidth: "160px",
        minHeight: "42px",
        padding: theme.spacing(1, 2),
      },

      [theme.breakpoints.down("sm")]: {
        fontSize: "0.8rem",
        minWidth: "140px",
        minHeight: "40px",
        borderRadius: "10px",
        padding: theme.spacing(1, 1.5),
      },

      [theme.breakpoints.down(480)]: {
        fontSize: "0.75rem",
        minWidth: "120px",
        minHeight: "38px",
      },

      "&:hover": {
        background: style.hoverBg,
        transform: "translateY(-2px)",
        boxShadow:
          buttonVariant === "primary"
            ? "0 6px 20px rgba(7, 255, 114, 0.55)"
            : "0 6px 20px rgba(0, 0, 0, 0.8)",

        [theme.breakpoints.down("sm")]: {
          transform: "translateY(-1px)",
        },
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

const AlertStyled = styled(Alert)(({ theme, severity }) => {
  // Mantengo semántica de colores, pero ajusto success al color corporativo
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
      border: "rgba(7, 255, 114, 0.4)",
      color: SECONDARY,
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
    marginTop: theme.spacing(2),
    backdropFilter: "blur(10px)",
    boxShadow: `0 4px 12px ${colors.border}40`,

    [theme.breakpoints.down("sm")]: {
      borderRadius: "10px",
      marginTop: theme.spacing(1.5),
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

      [theme.breakpoints.down(480)]: {
        fontSize: "0.75rem",
      },
    },
  };
});

const StatusContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "300px",

  [theme.breakpoints.down("md")]: {
    minHeight: "250px",
  },

  [theme.breakpoints.down("sm")]: {
    minHeight: "200px",
  },
}));

const StatusIcon = styled(Box)(({ theme, variant }) => ({
  width: "70px",
  height: "70px",
  borderRadius: "50%",
  background:
    variant === "success"
      ? `linear-gradient(135deg, rgba(7, 255, 114, 0.2), rgba(7, 255, 114, 0.05))`
      : `linear-gradient(135deg, rgba(18, 32, 52, 0.9), rgba(7, 255, 114, 0.15))`,
  border:
    variant === "success"
      ? "2px solid rgba(7, 255, 114, 0.5)"
      : "2px solid rgba(255, 255, 255, 0.25)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(3),
  animation: "pulse 2s ease-in-out infinite",
  boxShadow: `0 8px 24px ${
    variant === "success" ? "rgba(7, 255, 114, 0.35)" : "rgba(0, 0, 0, 0.6)"
  }`,

  [theme.breakpoints.down("md")]: {
    width: "60px",
    height: "60px",
    marginBottom: theme.spacing(2.5),
  },

  [theme.breakpoints.down("sm")]: {
    width: "50px",
    height: "50px",
    marginBottom: theme.spacing(2),
  },

  "@keyframes pulse": {
    "0%, 100%": {
      transform: "scale(1)",
      opacity: 1,
    },
    "50%": {
      transform: "scale(1.05)",
      opacity: 0.8,
    },
  },
}));

const StatusTitle = styled(Typography)(({ theme, variant }) => ({
  background:
    variant === "success"
      ? `linear-gradient(135deg, ${SECONDARY}, ${LIGHT})`
      : `linear-gradient(135deg, ${LIGHT}, ${SECONDARY})`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "1.5rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(2),
  textAlign: "center",
  textTransform: "uppercase",
  letterSpacing: "1px",

  [theme.breakpoints.down("lg")]: {
    fontSize: "1.35rem",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1.25rem",
    marginBottom: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.1rem",
    marginBottom: theme.spacing(1),
    letterSpacing: "0.5px",
  },

  [theme.breakpoints.down(480)]: {
    fontSize: "1rem",
  },
}));

const AffiliateOption = ({
  iconType,
  title,
  description,
  buttonText,
  labelTextField,
  value,
  onChange,
  onClick,
  alertTitle,
  disabled,
  alertText,
  alertVariant = "warning",
  status = false,
}) => {
  if (status) {
    return (
      <Fade in timeout={800}>
        <AffiliateCard status={status}>
          <StatusContainer>
            <StatusIcon variant={alertVariant}>
              <FontAwesomeIcon
                icon={alertVariant === "success" ? faCheckCircle : faAlarmClock}
                style={{
                  fontSize: "24px",
                  color: alertVariant === "success" ? SECONDARY : LIGHT,
                }}
              />
            </StatusIcon>
            <StatusTitle variant={alertVariant}>{alertTitle}</StatusTitle>
            <AlertStyled severity={alertVariant} icon={false}>
              <Box display="flex" alignItems="center" gap={1}>
                <FontAwesomeIcon
                  icon={
                    alertVariant === "success" ? faCheckCircle : faAlarmClock
                  }
                  style={{ fontSize: "20px" }}
                />
                {alertText}
              </Box>
            </AlertStyled>
          </StatusContainer>
        </AffiliateCard>
      </Fade>
    );
  }

  return (
    <Fade in timeout={800}>
      <AffiliateCard>
        <Zoom in timeout={600}>
          <IconContainer iconType={iconType}>
            <IconStyled
              className="affiliate-icon"
              icon={iconType === "single" ? faUserPlus : faUsers}
              iconType={iconType}
            />
          </IconContainer>
        </Zoom>

        <AffiliateTitle className="affiliate-title" variant="h5">
          {title}
        </AffiliateTitle>

        <AffiliateDescription variant="body1">
          {description}
        </AffiliateDescription>

        <StyledTextField
          label={labelTextField}
          variant="outlined"
          value={value}
          onChange={(e) => {
            const cleanValue = e.target.value.replace(/\s/g, "").toLowerCase();
            onChange(cleanValue);
          }}
          InputProps={{
            startAdornment: (
              <Box sx={{ mr: 1, color: SECONDARY }}>
                <FontAwesomeIcon
                  icon={iconType === "single" ? faCrown : faHandshake}
                  style={{ fontSize: "16px" }}
                />
              </Box>
            ),
          }}
        />

        <ActionButton
          variant={iconType === "single" ? "primary" : "success"}
          disabled={disabled || !value?.trim()}
          onClick={onClick}
          startIcon={
            <FontAwesomeIcon
              icon={iconType === "single" ? faSparkles : faMagic}
              style={{ fontSize: "14px" }}
            />
          }
        >
          {buttonText}
        </ActionButton>
      </AffiliateCard>
    </Fade>
  );
};

export default AffiliateOption;
