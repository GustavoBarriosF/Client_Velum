import React, { useEffect, useState } from "react";
import {
  Box,
  Modal,
  Typography,
  Button,
  Grid,
  IconButton,
  Paper,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  Fade,
  Slide,
  Zoom,
  Avatar,
  Stepper,
  Step,
  StepLabel,
  Tooltip,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import { formatter } from "@/utils/formatDate";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt, faBullseye, faCalendarAlt, faChartLine, faCheckCircle, faChevronLeft, faChevronRight, faExclamationTriangle, faGem, faInfinity, faShield, faStar, faStopwatch, faTrophy, faWallet } from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const StyledModal = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1300,

  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    backdropFilter: "blur(12px)",
  },
}));

const ModalContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  maxWidth: "700px",
  overflow: "hidden",
  borderRadius: "28px",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(38, 38, 39, 0.95) 100%)`,
  backdropFilter: "blur(25px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  boxShadow: `
    0 25px 70px rgba(0, 0, 0, 0.6),
    0 15px 35px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,
  outline: "none",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "5px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5b 25%, 
      #07ff72 50%,
      #05cc5b 75%,
      #07ff72 100%)`,
    backgroundSize: "200% 100%",
    animation: "shimmer 3s ease-in-out infinite",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },

  "@keyframes shimmer": {
    "0%, 100%": {
      backgroundPosition: "0% 50%",
    },
    "50%": {
      backgroundPosition: "100% 50%",
    },
  },

  [theme.breakpoints.down("md")]: {
    margin: theme.spacing(2),
    maxWidth: "calc(100% - 32px)",
  },
}));

const ModalHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(5, 204, 91, 0.1) 100%)`,
  padding: theme.spacing(2, 1, 1, 1),
  borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
  textAlign: "center",
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(2),
  right: theme.spacing(2),
  color: "#ffffff",
  backgroundColor: "rgba(244, 67, 54, 0.1)",
  border: "1px solid rgba(244, 67, 54, 0.3)",
  width: "44px",
  height: "44px",
  transition: "all 0.3s ease",

  "&:hover": {
    backgroundColor: "rgba(244, 67, 54, 0.2)",
    borderColor: "#f44336",
    transform: "scale(1.1)",
    boxShadow: "0 4px 12px rgba(244, 67, 54, 0.3)",
  },
}));

const HeaderIcon = styled(Box)(({ theme }) => ({
  width: "60px",
  height: "60px",
  borderRadius: "10px",
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#122034",
  fontSize: "28px",
  fontWeight: "bold",
  margin: "0 auto",
  marginBottom: theme.spacing(2),
  boxShadow: "0 12px 30px rgba(7, 255, 114, 0.4)",
  position: "relative",

  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: "20px",
    background: `linear-gradient(135deg, rgba(255, 255, 255, 0.3), transparent)`,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },

  "&:hover::after": {
    opacity: 1,
  },
}));

const ModalTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "1.5rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "2px",
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",

  [theme.breakpoints.down("md")]: {
    fontSize: "1.6rem",
  },
}));

const PhaseSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.9,
  fontSize: "0.8rem",
  fontWeight: 500,
  marginBottom: theme.spacing(2),
}));

const PhaseStepper = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(2),
}));

const PhaseStep = styled(Box)(
  ({ theme, active = false, completed = false }) => ({
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    backgroundColor: completed
      ? "#07ff72"
      : active
      ? "#07ff72"
      : "rgba(255, 255, 255, 0.3)",
    border: active ? "2px solid #07ff72" : "none",
    transition: "all 0.3s ease",
    cursor: "pointer",
    boxShadow: active ? "0 0 10px rgba(7, 255, 114, 0.5)" : "none",

    "&:hover": {
      transform: "scale(1.2)",
      boxShadow: active
        ? "0 0 12px rgba(7, 255, 114, 0.6)"
        : "0 0 8px rgba(255, 255, 255, 0.4)",
    },
  })
);

const ModalContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),

  "&::-webkit-scrollbar": {
    width: "8px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(18, 32, 52, 0.4)",
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "linear-gradient(180deg, #07ff72, #05cc5b)",
    borderRadius: "4px",
    "&:hover": {
      background: "linear-gradient(180deg, #05cc5b, #07ff72)",
    },
  },
}));

const PhaseCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.08) 0%, 
    rgba(5, 204, 91, 0.05) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
  marginBottom: theme.spacing(3),
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 4px 16px rgba(7, 255, 114, 0.1)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    boxShadow: "0 0 8px rgba(7, 255, 114, 0.5)",
  },
}));

const PhaseHeader = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.1) 0%, 
    rgba(5, 204, 91, 0.05) 100%)`,
  padding: theme.spacing(1, 2),
  borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
}));

const PhaseTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",
}));

const PhaseBadge = styled(Chip)(
  ({ theme, variant: chipVariant = "default" }) => {
    const variants = {
      default: {
        bg: "rgba(7, 255, 114, 0.2)",
        color: "#07ff72",
        border: "rgba(7, 255, 114, 0.4)",
      },
      success: {
        bg: "rgba(7, 255, 114, 0.2)",
        color: "#07ff72",
        border: "rgba(7, 255, 114, 0.4)",
      },
      warning: {
        bg: "rgba(255, 152, 0, 0.2)",
        color: "#ff9800",
        border: "rgba(255, 152, 0, 0.4)",
      },
      error: {
        bg: "rgba(244, 67, 54, 0.2)",
        color: "#f44336",
        border: "rgba(244, 67, 54, 0.4)",
      },
    };

    const colors = variants[chipVariant];

    return {
      backgroundColor: colors.bg,
      color: colors.color,
      border: `1px solid ${colors.border}`,
      fontWeight: 700,
      fontSize: "0.75rem",
      textTransform: "uppercase",
      height: "32px",
      borderRadius: "16px",
      backdropFilter: "blur(10px)",

      "& .MuiChip-label": {
        padding: "0 12px",
        display: "flex",
        alignItems: "center",
        gap: "6px",
      },
    };
  }
);

const DetailsGrid = styled(Grid)(({ theme }) => ({
  padding: theme.spacing(1),
}));

const DetailItem = styled(Paper)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.6) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "16px",
  padding: theme.spacing(1, 2),
  marginBottom: theme.spacing(2),
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.3s ease",
  cursor: "pointer",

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
    transform: "translateY(-3px)",
    boxShadow: "0 8px 25px rgba(7, 255, 114, 0.2)",

    "&::before": {
      left: "100%",
    },
  },
}));

const DetailLabel = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
}));

const DetailIcon = styled(Box)(({ theme }) => ({
  width: "35px",
  height: "35px",
  borderRadius: "10px",
  background: "rgba(7, 255, 114, 0.2)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#07ff72",
  fontSize: "1rem",
}));

const DetailText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.8rem",
}));

const DetailValue = styled(Typography)(
  ({ theme, variant: valueVariant = "default" }) => {
    const variants = {
      default: "#07ff72",
      success: "#07ff72",
      warning: "#ff9800",
      error: "#f44336",
      unlimited: "#03a9f4",
    };

    return {
      color: variants[valueVariant],
      fontWeight: 700,
      fontSize: "0.8rem",
      display: "flex",
      alignItems: "center",
      gap: theme.spacing(0.5),
    };
  }
);

const NavigationButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(2),
  borderTop: "1px solid rgba(7, 255, 114, 0.2)",
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.03) 0%, 
    rgba(5, 204, 91, 0.02) 100%)`,
}));

const NavButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: "linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)",
        color: "#122034",
        hoverBg: "linear-gradient(135deg, #05cc5b 0%, #07ff72 100%)",
        shadow: "0 6px 20px rgba(7, 255, 114, 0.4)",
      },
      secondary: {
        bg: "transparent",
        color: "#ffffff",
        border: "2px solid rgba(7, 255, 114, 0.4)",
        hoverBg: "rgba(7, 255, 114, 0.1)",
        shadow: "0 6px 20px rgba(0, 0, 0, 0.2)",
      },
    };

    const style = variants[buttonVariant];

    return {
      background: style.bg,
      color: style.color,
      border: style.border || "none",
      fontWeight: 700,
      fontSize: "0.8rem",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      borderRadius: "14px",
      padding: theme.spacing(1, 2),
      minWidth: "140px",
      minHeight: "48px",
      boxShadow: style.shadow,
      transition: "all 0.4s ease",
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
        transform: "translateY(-3px)",
        boxShadow:
          buttonVariant === "primary"
            ? "0 8px 30px rgba(7, 255, 114, 0.6)"
            : "0 8px 30px rgba(7, 255, 114, 0.3)",

        "&::before": {
          left: "100%",
        },
      },

      "&:disabled": {
        background: "rgba(158, 158, 158, 0.2)",
        color: "rgba(255, 255, 255, 0.5)",
        boxShadow: "none",
        transform: "none",

        "&::before": {
          display: "none",
        },
      },
    };
  }
);

const PhaseProgress = styled(Box)(({ theme }) => ({
  textAlign: "center",
  color: "#ffffff",
  fontSize: "0.875rem",
  fontWeight: 600,
  opacity: 0.8,
}));

// Obtener icono para cada tipo de detalle
const getDetailIcon = (key) => {
  const iconMap = {
    "Tiempo Máximo": faStopwatch,
    "Tiempo Mínimo": faCalendarAlt,
    Objetivo: faBullseye,
    Drawdown: faShield,
    "Pérdida Diaria": faExclamationTriangle,
    "Pérdida Máxima": faChartLine,
    Apalancamiento: faBolt,
    Reembolso: faWallet,
  };
  return iconMap[key] || faGem;
};

// Obtener variante de color para los valores
const getValueVariant = (key, value) => {
  if (value === "Ilimitado" || value === "Total") return "unlimited";
  if (key === "Objetivo") return "success";
  if (key.includes("Pérdida") || key === "Drawdown") return "error";
  if (key.includes("Tiempo")) return "warning";
  return "default";
};

const ChallengeDetails = ({ data, capital }) => {
  const [currentPhase, setCurrentPhase] = useState(0);

  const handleNext = () => {
    setCurrentPhase((prevPhase) => (prevPhase + 1) % phases.length);
  };

  const handlePrevious = () => {
    setCurrentPhase(
      (prevPhase) => (prevPhase - 1 + phases.length) % phases.length
    );
  };

  const transformarArray = (arrayOriginal) => {
    return arrayOriginal?.map((item, index) => ({
      title: `Fase ${index + 1}`,
      data: {
        "Tiempo Máximo":
          item.maximumtime === 0 ? "Ilimitado" : `${item.maximumtime} DÍAS`,
        "Tiempo Mínimo": `${item.minimumtime} DÍA`,
        Objetivo: formatter.format(capital * item.objective),
        Drawdown: formatter.format(capital * item.maximumdrawdown),
        "Pérdida Diaria": formatter.format(capital * item.dailyloss),
        "Pérdida Máxima": formatter.format(capital * item.totalloss),
      },
    }));
  };

  const allPhases = transformarArray(data);
  const phases = allPhases?.slice(0, -1) || [];

  const currentPhaseData = phases[currentPhase];

  if (!phases || phases.length === 0) {
    return null;
  }

  return (
    <StyledModal>
      <Fade in={open} timeout={500}>
        <ModalContainer>
          {/* Header */}
          <ModalHeader>
            <HeaderIcon>
              <FontAwesomeIcon icon={faTrophy} />
            </HeaderIcon>

            <ModalTitle>{currentPhaseData.title}</ModalTitle>

            <PhaseSubtitle>
              Conoce todos los detalles y requisitos de esta fase
            </PhaseSubtitle>

            {/* Phase Stepper - Solo si hay más de una fase */}
            {phases.length > 1 && (
              <PhaseStepper>
                {phases.map((_, index) => (
                  <PhaseStep
                    key={index}
                    active={index === currentPhase}
                    completed={index < currentPhase}
                    onClick={() => setCurrentPhase(index)}
                  />
                ))}
              </PhaseStepper>
            )}
          </ModalHeader>

          <ModalContent>
            <Slide in direction="left" timeout={400} key={currentPhase}>
              <PhaseCard>
                <PhaseHeader>
                  <PhaseTitle>
                    Requisitos de la {currentPhaseData.title}
                  </PhaseTitle>
                  <PhaseBadge
                    variant="default"
                    label={
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <FontAwesomeIcon
                          icon={faStar}
                          style={{ fontSize: "0.8rem" }}
                        />
                        {phases.length > 1
                          ? `${currentPhase + 1} de ${phases.length}`
                          : "Única fase"}
                      </Box>
                    }
                  />
                </PhaseHeader>

                <DetailsGrid container spacing={0}>
                  {Object.entries(currentPhaseData.data).map(
                    ([key, value], index) => (
                      <Grid item xs={12} key={key}>
                        <Zoom
                          in
                          timeout={600}
                          style={{ transitionDelay: `${index * 100}ms` }}
                        >
                          <DetailItem elevation={0}>
                            <DetailLabel>
                              <DetailIcon>
                                <FontAwesomeIcon icon={getDetailIcon(key)} />
                              </DetailIcon>
                              <DetailText>{key}:</DetailText>
                            </DetailLabel>
                            <DetailValue variant={getValueVariant(key, value)}>
                              {value === "Ilimitado" && (
                                <FontAwesomeIcon
                                  icon={faInfinity}
                                  style={{ fontSize: "0.8rem" }}
                                />
                              )}
                              {value === "Total" && (
                                <FontAwesomeIcon
                                  icon={faCheckCircle}
                                  style={{ fontSize: "0.8rem" }}
                                />
                              )}
                              {value}
                            </DetailValue>
                          </DetailItem>
                        </Zoom>
                      </Grid>
                    )
                  )}
                </DetailsGrid>
              </PhaseCard>
            </Slide>
          </ModalContent>

          {/* Navigation - Solo mostrar si hay más de una fase */}
          {phases.length > 1 && (
            <NavigationButtons>
              <NavButton
                variant="secondary"
                onClick={handlePrevious}
                disabled={currentPhase === 0}
                startIcon={
                  <FontAwesomeIcon
                    icon={faChevronLeft}
                    style={{ fontSize: "14px" }}
                  />
                }
              >
                Anterior
              </NavButton>

              <PhaseProgress>
                Fase {currentPhase + 1} de {phases.length}
              </PhaseProgress>

              <NavButton
                variant="primary"
                onClick={handleNext}
                disabled={currentPhase === phases.length - 1}
                endIcon={
                  <FontAwesomeIcon
                    icon={faChevronRight}
                    style={{ fontSize: "14px" }}
                  />
                }
              >
                Siguiente
              </NavButton>
            </NavigationButtons>
          )}
        </ModalContainer>
      </Fade>
    </StyledModal>
  );
};

export default ChallengeDetails;
