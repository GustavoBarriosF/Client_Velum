import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
  Alert,
  IconButton,
  Fade,
  Slide,
  Zoom,
  Collapse,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDownload,
  faCheckCircle,
  faExpand,
  faCompress,
  faExternalLinkAlt,
  faFileAlt,
  faClock,
  faEye,
  faShieldHalved as faShieldCheck,
  faGem,
  faCrown,
  faStarOfLife as faSparkles,
  faRocket,
  faStar,
  faBookOpen,
  faScroll,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const PDFContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "24px",
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.5),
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

const PDFHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(5, 204, 91, 0.1) 100%)`,
  padding: theme.spacing(4, 3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
}));

const HeaderContent = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

const HeaderIcon = styled(Box)(({ theme }) => ({
  width: "60px",
  height: "60px",
  borderRadius: "16px",
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#122034",
  fontSize: "24px",
  fontWeight: "bold",
  boxShadow: "0 8px 24px rgba(7, 255, 114, 0.3)",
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

const PDFTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.1rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.5),
  paddingTop: "4px",
  paddingBottom: "4px",
  textTransform: "uppercase",
  letterSpacing: "1px",
  overflow: "visible",
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",

  [theme.breakpoints.down("md")]: {
    fontSize: "1.5rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.25rem",
  },
}));

const PDFSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.9,
  fontSize: "0.8rem",
  fontWeight: 500,
}));

const StatsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(3),
  marginBottom: theme.spacing(2),
  flexWrap: "wrap",

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(2),
    justifyContent: "center",
  },
}));

const StatItem = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1, 1.5),
  background: "rgba(7, 255, 114, 0.1)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
  color: "#07ff72",
  fontSize: "0.875rem",
  fontWeight: 600,
  transition: "all 0.3s ease",

  "&:hover": {
    background: "rgba(7, 255, 114, 0.15)",
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.2)",
  },
}));

const InstructionText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  opacity: 0.8,
  fontStyle: "italic",
  textAlign: "center",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
}));

const ControlsBar = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(2, 3),
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.05) 0%, 
    rgba(5, 204, 91, 0.03) 100%)`,
  borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
}));

const ControlsTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 600,
  fontSize: "1rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const ControlsGroup = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
}));

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  color: "#ffffff",
  backgroundColor: "rgba(7, 255, 114, 0.1)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  width: "40px",
  height: "40px",
  borderRadius: "10px",
  transition: "all 0.3s ease",

  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.2)",
    borderColor: "#07ff72",
    color: "#07ff72",
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",
  },

  "&:active": {
    transform: "translateY(0)",
  },
}));

const PDFViewer = styled(Box)(({ theme }) => ({
  height: "600px",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.8) 0%, 
    rgba(38, 38, 39, 0.6) 100%)`,
  padding: theme.spacing(2),
  display: "flex",
  justifyContent: "center",
  position: "relative",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 50% 50%, rgba(7, 255, 114, 0.03) 0%, transparent 50%)`,
    pointerEvents: "none",
  },
}));

const StyledIframe = styled("iframe")(({ theme }) => ({
  width: "100%",
  height: "100%",
  border: "2px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "16px",
  backgroundColor: "#ffffff",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
  transition: "all 0.3s ease",

  "&:hover": {
    borderColor: "#07ff72",
    boxShadow: "0 12px 40px rgba(7, 255, 114, 0.2)",
  },
}));

const PDFFooter = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4, 3),
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.03) 0%, 
    rgba(5, 204, 91, 0.02) 100%)`,
  borderTop: "1px solid rgba(7, 255, 114, 0.2)",
}));

const AcceptanceContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(3),
}));

const StyledFormControlLabel = styled(FormControlLabel)(({ theme }) => ({
  "& .MuiCheckbox-root": {
    color: "rgba(7, 255, 114, 0.5)",
    transform: "scale(1.2)",
    transition: "all 0.3s ease",

    "&.Mui-checked": {
      color: "#07ff72",
    },
    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.1)",
    },
  },

  "& .MuiFormControlLabel-label": {
    color: "#ffffff",
    fontSize: "1.1rem",
    fontWeight: 600,
    marginLeft: theme.spacing(1),
    transition: "all 0.3s ease",
  },

  "&:hover .MuiFormControlLabel-label": {
    color: "#07ff72",
  },
}));

const SuccessAlert = styled(Alert)(({ theme }) => ({
  width: "100%",
  maxWidth: "600px",
  backgroundColor: "rgba(7, 255, 114, 0.1)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  color: "#07ff72",
  borderRadius: "16px",
  backdropFilter: "blur(10px)",
  boxShadow: "0 8px 24px rgba(7, 255, 114, 0.2)",

  "& .MuiAlert-icon": {
    color: "#07ff72",
    fontSize: "20px",
  },

  "& .MuiAlert-message": {
    fontWeight: 600,
    fontSize: "0.95rem",
  },
}));

const TimeDisplay = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1, 2),
  background: "rgba(7, 255, 114, 0.1)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "20px",
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "0.7rem",
  animation: "pulse 2s ease-in-out infinite",

  "@keyframes pulse": {
    "0%, 100%": {
      opacity: 1,
    },
    "50%": {
      opacity: 0.8,
    },
  },
}));

const PDFTermsReader = ({
  pdfUrl,
  onTermsAccepted,
  title = "Términos y Condiciones",
  termsAccepted,
  setTermsAccepted,
}) => {
  // Estados
  const [timeSpent, setTimeSpent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Referencias
  const startTime = useRef(Date.now());
  const iframeRef = useRef(null);

  // Timer para tiempo total
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSpent(Date.now() - startTime.current);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Aceptación de términos
  const handleTermsChange = (event) => {
    const accepted = event.target.checked;
    setTermsAccepted(accepted);

    onTermsAccepted(accepted, {
      timeSpent: timeSpent,
      timestamp: new Date().toISOString(),
    });
  };

  // Descargar PDF
  const downloadPDF = () => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "terminos-y-condiciones.pdf";
    link.click();
  };

  // Fullscreen
  const toggleFullscreen = async () => {
    try {
      if (!isFullscreen) {
        if (iframeRef.current?.requestFullscreen) {
          await iframeRef.current.requestFullscreen();
          setIsFullscreen(true);
        }
      } else {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
          setIsFullscreen(false);
        }
      }
    } catch (error) {
      console.log("Fullscreen no disponible:", error);
      window.open(pdfUrl, "_blank");
    }
  };

  // Escuchar eventos de fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Abrir en nueva ventana
  const openInNewWindow = () => {
    window.open(`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1`, "_blank");
  };

  const formatTime = (ms) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return minutes > 0 ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
  };

  return (
    <Fade in timeout={800}>
      <PDFContainer>
        {/* Header */}
        <PDFHeader>
          <HeaderContent>
            <HeaderIcon>
              <FontAwesomeIcon icon={faScroll} />
            </HeaderIcon>
            <HeaderText>
              <PDFTitle>{title}</PDFTitle>
            </HeaderText>
          </HeaderContent>
        </PDFHeader>

        {/* Controles */}
        <Slide in direction="down" timeout={600}>
          <ControlsBar>
            <ControlsTitle>
              <FontAwesomeIcon icon={faFileAlt} style={{ fontSize: "16px" }} />
              Documento PDF
            </ControlsTitle>

            <ControlsGroup>
              <StyledIconButton
                onClick={openInNewWindow}
                title="Abrir en nueva ventana"
              >
                <FontAwesomeIcon
                  icon={faExternalLinkAlt}
                  style={{ fontSize: "14px" }}
                />
              </StyledIconButton>
              <StyledIconButton
                onClick={toggleFullscreen}
                title="Pantalla completa"
              >
                <FontAwesomeIcon
                  icon={isFullscreen ? faCompress : faExpand}
                  style={{ fontSize: "14px" }}
                />
              </StyledIconButton>
              <StyledIconButton onClick={downloadPDF} title="Descargar PDF">
                <FontAwesomeIcon
                  icon={faDownload}
                  style={{ fontSize: "14px" }}
                />
              </StyledIconButton>
            </ControlsGroup>
          </ControlsBar>
        </Slide>

        {/* Visor PDF */}
        <Slide in direction="up" timeout={800}>
          <PDFViewer>
            <StyledIframe
              ref={iframeRef}
              src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
              title={title}
            />
          </PDFViewer>
        </Slide>

        {/* Footer - Aceptación */}
        <PDFFooter>
          <AcceptanceContainer>
            <Zoom in timeout={1000}>
              <StyledFormControlLabel
                control={
                  <Checkbox
                    checked={termsAccepted}
                    onChange={handleTermsChange}
                    size="large"
                  />
                }
                label="He leído y acepto los términos y condiciones"
              />
            </Zoom>
          </AcceptanceContainer>
        </PDFFooter>
      </PDFContainer>
    </Fade>
  );
};

export default PDFTermsReader;
