import React from "react";
import {
  Modal,
  Box,
  IconButton,
  Typography,
  Card,
  CardContent,
  Fade,
  Zoom,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faGraduationCap, faPlay, faShield, faStarOfLife, faTimes, faUniversity, faVideo } from "@fortawesome/free-solid-svg-icons";

// Styled Components con tema moderno tech - Nueva paleta
const StyledModal = styled(Modal)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1300,

  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(18, 32, 52, 0.95)",
    backdropFilter: "blur(16px)",
  },
}));

const ModalContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "90%",
  maxWidth: "1000px",
  maxHeight: "90vh",
  borderRadius: "24px",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(18, 32, 52, 0.95) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.8),
    0 10px 30px rgba(7, 255, 114, 0.2),
    inset 0 1px 0 rgba(7, 255, 114, 0.2)
  `,
  outline: "none",
  overflow: "hidden",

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
  },

  [theme.breakpoints.down("md")]: {
    width: "95%",
    maxWidth: "800px",
  },

  [theme.breakpoints.down("sm")]: {
    width: "98%",
    margin: theme.spacing(1),
  },
}));

const ModalHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(135deg, 
    rgba(3, 169, 244, 0.15) 0%, 
    rgba(1, 87, 155, 0.08) 100%)`,
  padding: theme.spacing(2.5),
  borderBottom: "1px solid rgba(3, 169, 244, 0.3)",
}));

const HeaderContent = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const HeaderIcon = styled(Box)(({ theme }) => ({
  width: "56px",
  height: "56px",
  borderRadius: "16px",
  background: `linear-gradient(135deg, #03a9f4, #0277bd)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#ffffff",
  fontSize: "24px",
  fontWeight: "bold",
  boxShadow: `0 8px 24px rgba(3, 169, 244, 0.4),
              0 0 20px rgba(3, 169, 244, 0.3)`,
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

  [theme.breakpoints.down("sm")]: {
    width: "48px",
    height: "48px",
    fontSize: "20px",
  },
}));

const HeaderText = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const ModalTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #03a9f4, #0277bd)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.5rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.5),
  textTransform: "uppercase",
  letterSpacing: "1px",
  filter: "drop-shadow(0 0 10px rgba(3, 169, 244, 0.3))",

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.25rem",
  },
}));

const ModalSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.85,
  fontSize: "0.875rem",
  fontWeight: 500,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.8rem",
  },
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(2),
  right: theme.spacing(2),
  color: "#ffffff",
  backgroundColor: "rgba(244, 67, 54, 0.15)",
  border: "1px solid rgba(244, 67, 54, 0.4)",
  width: "48px",
  height: "48px",
  zIndex: 10,
  transition: "all 0.3s ease",
  zIndex: 10,

  "&:hover": {
    backgroundColor: "rgba(244, 67, 54, 0.25)",
    borderColor: "#f44336",
    transform: "scale(1.1)",
    boxShadow: `0 6px 16px rgba(244, 67, 54, 0.4),
                0 0 20px rgba(244, 67, 54, 0.3)`,
  },

  [theme.breakpoints.down("sm")]: {
    width: "40px",
    height: "40px",
    top: theme.spacing(1.5),
    right: theme.spacing(1.5),
  },
}));

const VideoContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  height: "0",
  paddingBottom: "56.25%", // 16:9 aspect ratio
  backgroundColor: "rgba(0, 0, 0, 0.9)",
  borderRadius: "0 0 20px 20px",
  overflow: "hidden",
}));

const StyledVideo = styled("video")(({ theme }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  borderRadius: "0 0 20px 20px",
}));

const VideoOverlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  background: `linear-gradient(transparent, rgba(18, 32, 52, 0.95))`,
  padding: theme.spacing(2),
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "space-between",
  zIndex: 5,
}));

const PlayButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "80px",
  height: "80px",
  backgroundColor: "rgba(7, 255, 114, 0.9)",
  color: "#122034",
  fontSize: "32px",
  zIndex: 10,
  transition: "all 0.3s ease",
  boxShadow: `0 8px 24px rgba(7, 255, 114, 0.4),
              0 0 30px rgba(7, 255, 114, 0.3)`,

  "&:hover": {
    backgroundColor: "#07ff72",
    transform: "translate(-50%, -50%) scale(1.1)",
    boxShadow: `0 12px 32px rgba(7, 255, 114, 0.6),
                0 0 40px rgba(7, 255, 114, 0.4)`,
  },

  [theme.breakpoints.down("sm")]: {
    width: "60px",
    height: "60px",
    fontSize: "24px",
  },
}));

const VideoInfo = styled(Box)(({ theme }) => ({
  color: "#ffffff",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const InfoSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.05) 0%, 
    rgba(7, 255, 114, 0.02) 100%)`,
}));

const InfoGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: theme.spacing(2),
}));

const InfoCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.08) 0%, 
    rgba(7, 255, 114, 0.03) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "16px",
  transition: "all 0.3s ease",
  boxShadow: `0 4px 16px rgba(7, 255, 114, 0.1),
              inset 0 1px 0 rgba(7, 255, 114, 0.1)`,

  "&:hover": {
    borderColor: "rgba(7, 255, 114, 0.5)",
    transform: "translateY(-2px)",
    boxShadow: `0 8px 24px rgba(7, 255, 114, 0.2),
                inset 0 1px 0 rgba(7, 255, 114, 0.15)`,
  },
}));

const InfoCardContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2.5),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const InfoCardIcon = styled(Box)(({ theme, color = "#07ff72" }) => ({
  width: "48px",
  height: "48px",
  borderRadius: "12px",
  background: `${color}20`,
  border: `2px solid ${color}60`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: color,
  fontSize: "20px",
  flexShrink: 0,
  boxShadow: `0 0 15px ${color}40`,
}));

const InfoCardText = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const InfoCardTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "0.95rem",
  marginBottom: theme.spacing(0.5),
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
}));

const InfoCardDescription = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  opacity: 0.85,
  lineHeight: 1.4,
}));

const TutorialHighlights = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(2),
  padding: theme.spacing(2),
  background: "rgba(3, 169, 244, 0.12)",
  border: "1px solid rgba(3, 169, 244, 0.3)",
  borderRadius: "12px",
  boxShadow: `0 4px 16px rgba(3, 169, 244, 0.15),
              inset 0 1px 0 rgba(3, 169, 244, 0.1)`,
}));

const HighlightTitle = styled(Typography)(({ theme }) => ({
  color: "#03a9f4",
  fontWeight: 700,
  fontSize: "1rem",
  marginBottom: theme.spacing(1),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textShadow: "0 0 10px rgba(3, 169, 244, 0.3)",
}));

const HighlightList = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
}));

const HighlightItem = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  color: "#ffffff",
  fontSize: "0.875rem",
  opacity: 0.85,
}));

const ModalVideo = ({ open, onClose }) => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const videoRef = React.useRef(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
  };

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    onClose();
  };

  return (
    <StyledModal
      open={open}
      onClose={handleClose}
      closeAfterTransition
      aria-labelledby="video-modal-title"
      aria-describedby="video-modal-description"
    >
      <Fade in={open} timeout={400}>
        <ModalContainer>
          {/* Header */}
          <ModalHeader>
            <CloseButton onClick={handleClose}>
              <FontAwesomeIcon icon={faTimes} style={{ fontSize: "20px" }} />
            </CloseButton>

            <HeaderContent>
              <HeaderIcon>
                <FontAwesomeIcon icon={faGraduationCap} />
              </HeaderIcon>
              <HeaderText>
                <ModalTitle>Tutorial de Depósitos</ModalTitle>
                <ModalSubtitle>
                  <FontAwesomeIcon icon={faShield} />
                  Aprende a depositar de forma segura en tu billetera
                </ModalSubtitle>
              </HeaderText>
            </HeaderContent>
          </ModalHeader>

          {/* Video Container */}
          <Zoom in={open} timeout={600}>
            <VideoContainer>
              <StyledVideo
                ref={videoRef}
                onEnded={handleVideoEnd}
                controls={isPlaying}
                playsInline
                preload="metadata"
              >
                <source src="/videos/comoDepositar.mp4" type="video/mp4" />
                Tu navegador no soporta el elemento de video.
              </StyledVideo>

              {!isPlaying && (
                <PlayButton onClick={handlePlayPause}>
                  <FontAwesomeIcon icon={faPlay} />
                </PlayButton>
              )}

              <VideoOverlay>
                <VideoInfo>
                  <FontAwesomeIcon
                    icon={faVideo}
                    style={{ fontSize: "16px", color: "#07ff72" }}
                  />
                  <Typography variant="body2" fontWeight="600">
                    Tutorial Oficial Veltrix Funding
                  </Typography>
                </VideoInfo>
                <VideoInfo>
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    Duración: 3:45 min
                  </Typography>
                </VideoInfo>
              </VideoOverlay>
            </VideoContainer>
          </Zoom>

          {/* Information Section */}
          <InfoSection>
            <InfoGrid>
              <InfoCard>
                <InfoCardContent>
                  <InfoCardIcon color="#4caf50">
                    <FontAwesomeIcon icon={faShield} />
                  </InfoCardIcon>
                  <InfoCardText>
                    <InfoCardTitle>Seguridad Garantizada</InfoCardTitle>
                    <InfoCardDescription>
                      Proceso 100% seguro con encriptación bancaria y
                      verificación automática
                    </InfoCardDescription>
                  </InfoCardText>
                </InfoCardContent>
              </InfoCard>

              <InfoCard>
                <InfoCardContent>
                  <InfoCardIcon color="#03a9f4">
                    <FontAwesomeIcon icon={faCheckCircle} />
                  </InfoCardIcon>
                  <InfoCardText>
                    <InfoCardTitle>Proceso Simplificado</InfoCardTitle>
                    <InfoCardDescription>
                      Deposita en pocos pasos con nuestra interfaz intuitiva y
                      moderna
                    </InfoCardDescription>
                  </InfoCardText>
                </InfoCardContent>
              </InfoCard>

              <InfoCard>
                <InfoCardContent>
                  <InfoCardIcon color="#ff9800">
                    <FontAwesomeIcon icon={faUniversity} />
                  </InfoCardIcon>
                  <InfoCardText>
                    <InfoCardTitle>Cumplimiento Bancario</InfoCardTitle>
                    <InfoCardDescription>
                      Cumplimos con todos los estándares bancarios
                      internacionales
                    </InfoCardDescription>
                  </InfoCardText>
                </InfoCardContent>
              </InfoCard>
            </InfoGrid>

            <TutorialHighlights>
              <HighlightTitle>
                <FontAwesomeIcon icon={faStarOfLife} />
                ¿Qué aprenderás en este tutorial?
              </HighlightTitle>

              <HighlightList>
                <HighlightItem>
                  <FontAwesomeIcon
                    icon={faCheckCircle}
                    style={{ color: "#4caf50", fontSize: "14px" }}
                  />
                  Cómo acceder al sistema de depósitos
                </HighlightItem>
                <HighlightItem>
                  <FontAwesomeIcon
                    icon={faCheckCircle}
                    style={{ color: "#4caf50", fontSize: "14px" }}
                  />
                  Calcular comisiones y fees de red
                </HighlightItem>
                <HighlightItem>
                  <FontAwesomeIcon
                    icon={faCheckCircle}
                    style={{ color: "#4caf50", fontSize: "14px" }}
                  />
                  Proceso de verificación y confirmación
                </HighlightItem>
                <HighlightItem>
                  <FontAwesomeIcon
                    icon={faCheckCircle}
                    style={{ color: "#4caf50", fontSize: "14px" }}
                  />
                  Tiempos de procesamiento y notificaciones
                </HighlightItem>
                <HighlightItem>
                  <FontAwesomeIcon
                    icon={faCheckCircle}
                    style={{ color: "#4caf50", fontSize: "14px" }}
                  />
                  Mejores prácticas de seguridad
                </HighlightItem>
              </HighlightList>
            </TutorialHighlights>
          </InfoSection>
        </ModalContainer>
      </Fade>
    </StyledModal>
  );
};

export default ModalVideo;
