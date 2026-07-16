import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Button,
  Divider,
  IconButton,
  Tooltip,
  Card,
  CardContent,
  Grid,
  Fade,
  Zoom,
  Slide,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLink,
  faShare,
  faCopy,
  faRocket,
  faPercentage,
  faCode,
  faGlobe,
  faStar,
  faStarOfLife as faSparkles,
  faGem,
  faCrown,
  faFire,
  faMagic,
  faHandshake,
  faUsers,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faWhatsapp,
  faTelegram,
  faTwitter,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import Swal from "sweetalert2";
import { formatPercentage } from "@/utils/formatDate";

// Styled Components con tema moderno tech - Nueva paleta RESPONSIVE
const PromotionCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "20px",
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.4),
    0 4px 16px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,

  [theme.breakpoints.down("sm")]: {
    borderRadius: "16px",
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5c 50%, 
      #07ff72 100%)`,
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",

    [theme.breakpoints.down("sm")]: {
      borderRadius: "16px 16px 0 0",
    },
  },
}));

const CardHeader = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  padding: theme.spacing(3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.3)",

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2.5),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },
}));

const HeaderTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.5rem",
  lineHeight: 1.3,
  textTransform: "uppercase",
  letterSpacing: "1px",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",

  [theme.breakpoints.down("lg")]: {
    fontSize: "1.35rem",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1.25rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.1rem",
    letterSpacing: "0.5px",
    flexDirection: "column",
    gap: theme.spacing(0.5),
    alignItems: "flex-start",
  },

  [theme.breakpoints.down(480)]: {
    fontSize: "1rem",
  },
}));

const ContentSection = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2.5),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },
}));

const SectionContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  "&:last-child": {
    marginBottom: 0,
  },

  [theme.breakpoints.down("md")]: {
    marginBottom: theme.spacing(3),
  },

  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(2.5),
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1.1rem",
  marginBottom: theme.spacing(2),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",

  [theme.breakpoints.down("md")]: {
    fontSize: "1rem",
    marginBottom: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.9rem",
    marginBottom: theme.spacing(1),
    flexDirection: "column",
    alignItems: "flex-start",
    gap: theme.spacing(0.5),
  },
}));

const LinkContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  background: "rgba(7, 255, 114, 0.08)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "12px",
  transition: "all 0.3s ease",

  "&:hover": {
    background: "rgba(7, 255, 114, 0.15)",
    borderColor: "#07ff72",
    transform: "translateY(-2px)",
    boxShadow: `0 4px 12px rgba(7, 255, 114, 0.3),
                0 0 20px rgba(7, 255, 114, 0.2)`,

    [theme.breakpoints.down("sm")]: {
      transform: "none",
    },
  },

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(1.5),
    gap: theme.spacing(1.5),
    borderRadius: "10px",
  },

  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: theme.spacing(1),
    padding: theme.spacing(1.5),
  },
}));

const LinkText = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 600,
  fontSize: "0.875rem",
  wordBreak: "break-all",
  flex: 1,
  padding: theme.spacing(1),
  background: "rgba(7, 255, 114, 0.08)",
  borderRadius: "8px",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.8rem",
    padding: theme.spacing(0.75),
  },

  [theme.breakpoints.down("sm")]: {
    textAlign: "center",
    fontSize: "0.75rem",
    flex: "none",
    borderRadius: "6px",
  },
}));

const CopyButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  color: "#122034",
  fontWeight: 600,
  fontSize: "0.875rem",
  textTransform: "none",
  borderRadius: "10px",
  padding: theme.spacing(1, 2),
  minWidth: "120px",
  boxShadow: `0 4px 12px rgba(7, 255, 114, 0.4),
              0 0 20px rgba(7, 255, 114, 0.2)`,
  transition: "all 0.3s ease",

  "&:hover": {
    background: `linear-gradient(135deg, #05cc5c, #07ff72)`,
    transform: "translateY(-2px)",
    boxShadow: `0 6px 20px rgba(7, 255, 114, 0.5),
                0 0 30px rgba(7, 255, 114, 0.3)`,

    [theme.breakpoints.down("sm")]: {
      transform: "none",
    },
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "0.8rem",
    minWidth: "100px",
    padding: theme.spacing(0.75, 1.5),
  },

  [theme.breakpoints.down("sm")]: {
    minWidth: "100%",
    fontSize: "0.75rem",
    borderRadius: "8px",
  },
}));

const SocialButtonsGrid = styled(Grid)(({ theme }) => ({
  gap: theme.spacing(2),

  [theme.breakpoints.down("md")]: {
    gap: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

const SocialButton = styled(Button)(({ theme, platform }) => {
  const platformColors = {
    facebook: {
      bg: "linear-gradient(135deg, #1877F2, #166FE5)",
      hover: "linear-gradient(135deg, #166FE5, #1877F2)",
      shadow: "rgba(24, 119, 242, 0.4)",
    },
    whatsapp: {
      bg: "linear-gradient(135deg, #25D366, #20BA5A)",
      hover: "linear-gradient(135deg, #20BA5A, #25D366)",
      shadow: "rgba(37, 211, 102, 0.4)",
    },
    telegram: {
      bg: "linear-gradient(135deg, #0088cc, #006BB3)",
      hover: "linear-gradient(135deg, #006BB3, #0088cc)",
      shadow: "rgba(0, 136, 204, 0.4)",
    },
    twitter: {
      bg: "linear-gradient(135deg, #1DA1F2, #1991DB)",
      hover: "linear-gradient(135deg, #1991DB, #1DA1F2)",
      shadow: "rgba(29, 161, 242, 0.4)",
    },
    linkedin: {
      bg: "linear-gradient(135deg, #0077B5, #005885)",
      hover: "linear-gradient(135deg, #005885, #0077B5)",
      shadow: "rgba(0, 119, 181, 0.4)",
    },
  };

  const colors = platformColors[platform] || platformColors.facebook;

  return {
    background: colors.bg,
    color: "#ffffff",
    fontWeight: 600,
    fontSize: "0.875rem",
    textTransform: "none",
    borderRadius: "10px",
    padding: theme.spacing(1.5, 2),
    minHeight: "48px",
    boxShadow: `0 4px 12px ${colors.shadow},
                0 0 15px ${colors.shadow}`,
    transition: "all 0.3s ease",

    "&:hover": {
      background: colors.hover,
      transform: "translateY(-2px)",
      boxShadow: `0 6px 20px ${colors.shadow},
                  0 0 25px ${colors.shadow}`,

      [theme.breakpoints.down("sm")]: {
        transform: "none",
      },
    },

    [theme.breakpoints.down("lg")]: {
      fontSize: "0.8rem",
      padding: theme.spacing(1.25, 1.75),
      minHeight: "44px",
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "0.75rem",
      padding: theme.spacing(1, 1.5),
      minHeight: "42px",
      borderRadius: "8px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.7rem",
      padding: theme.spacing(1, 1.25),
      minHeight: "40px",
    },
  };
});

const InfoGrid = styled(Grid)(({ theme }) => ({
  gap: theme.spacing(3),

  [theme.breakpoints.down("md")]: {
    gap: theme.spacing(2),
  },

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1.5),
  },
}));

const InfoCard = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.12) 0%, 
    rgba(7, 255, 114, 0.06) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "16px",
  padding: theme.spacing(3),
  textAlign: "center",
  transition: "all 0.3s ease",
  position: "relative",
  overflow: "hidden",
  boxShadow: `0 4px 16px rgba(7, 255, 114, 0.15),
              inset 0 1px 0 rgba(7, 255, 114, 0.1)`,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #07ff72, #05cc5c)`,
    borderRadius: "16px 16px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },

  "&:hover": {
    transform: "translateY(-4px)",
    borderColor: "#07ff72",
    boxShadow: `0 8px 24px rgba(7, 255, 114, 0.3),
                inset 0 1px 0 rgba(7, 255, 114, 0.2)`,

    "& .info-icon": {
      transform: "scale(1.1) rotate(5deg)",
      filter: "drop-shadow(0 0 15px rgba(7, 255, 114, 0.5))",
    },

    "& .info-value": {
      background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      textShadow: "0 0 20px rgba(7, 255, 114, 0.4)",
    },

    [theme.breakpoints.down("sm")]: {
      transform: "translateY(-2px)",
    },
  },

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2.5),
    borderRadius: "14px",

    "&::before": {
      borderRadius: "14px 14px 0 0",
    },
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
    borderRadius: "12px",

    "&::before": {
      borderRadius: "12px 12px 0 0",
    },
  },
}));

const InfoIcon = styled(Box)(({ theme }) => ({
  fontSize: "2.5rem",
  color: "#07ff72",
  marginBottom: theme.spacing(1),
  transition: "all 0.3s ease",
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",

  [theme.breakpoints.down("md")]: {
    fontSize: "2.2rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "2rem",
    marginBottom: theme.spacing(0.75),
  },
}));

const InfoLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  fontWeight: 600,
  opacity: 0.85,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  marginBottom: theme.spacing(1),

  [theme.breakpoints.down("md")]: {
    fontSize: "0.8rem",
    marginBottom: theme.spacing(0.75),
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.75rem",
    marginBottom: theme.spacing(0.5),
    letterSpacing: "0.25px",
  },
}));

const InfoValue = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.5rem",
  fontWeight: 800,
  transition: "all 0.3s ease",

  [theme.breakpoints.down("lg")]: {
    fontSize: "1.35rem",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1.25rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.1rem",
  },
}));

const CodeContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  background: "rgba(7, 255, 114, 0.08)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "12px",
  transition: "all 0.3s ease",

  "&:hover": {
    background: "rgba(7, 255, 114, 0.15)",
    borderColor: "#07ff72",
    transform: "translateY(-2px)",
    boxShadow: `0 4px 12px rgba(7, 255, 114, 0.3),
                0 0 20px rgba(7, 255, 114, 0.2)`,

    [theme.breakpoints.down("sm")]: {
      transform: "none",
    },
  },

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(1.5),
    gap: theme.spacing(1.5),
    borderRadius: "10px",
  },

  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: theme.spacing(1),
    padding: theme.spacing(1.5),
    borderRadius: "8px",
  },
}));

const CodeText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "1.25rem",
  fontFamily: "monospace",
  letterSpacing: "2px",
  padding: theme.spacing(1),
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",

  [theme.breakpoints.down("lg")]: {
    fontSize: "1.15rem",
    letterSpacing: "1.5px",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1.1rem",
    letterSpacing: "1px",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1rem",
    textAlign: "center",
    letterSpacing: "0.5px",
  },
}));

const CopyIconButton = styled(IconButton)(({ theme }) => ({
  background: `linear-gradient(135deg, rgba(7, 255, 114, 0.15), rgba(7, 255, 114, 0.08))`,
  border: "1px solid rgba(7, 255, 114, 0.4)",
  color: "#07ff72",
  width: "48px",
  height: "48px",
  transition: "all 0.3s ease",

  "&:hover": {
    background: `linear-gradient(135deg, rgba(7, 255, 114, 0.25), rgba(7, 255, 114, 0.15))`,
    borderColor: "#07ff72",
    transform: "scale(1.1)",
    boxShadow: `0 4px 12px rgba(7, 255, 114, 0.4),
                0 0 20px rgba(7, 255, 114, 0.3)`,

    [theme.breakpoints.down("sm")]: {
      transform: "none",
    },
  },

  [theme.breakpoints.down("md")]: {
    width: "44px",
    height: "44px",
  },

  [theme.breakpoints.down("sm")]: {
    alignSelf: "center",
    width: "40px",
    height: "40px",
  },
}));

// Configuración personalizada para SweetAlert2 - TEMA MODERNO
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

// Inyectar estilos CSS personalizados para SweetAlert2
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    .custom-swal-popup-dark {
      border-radius: 16px !important;
      background: #122034 !important;
      border: 1px solid rgba(7, 255, 114, 0.3) !important;
      font-family: inherit !important;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 30px rgba(7, 255, 114, 0.2) !important;
    }
    .custom-swal-title-dark {
      color: #ffffff !important;
      font-weight: 600 !important;
    }
    .custom-swal-content-dark {
      color: #ffffff !important;
    }
    .custom-swal-confirm-dark {
      background: linear-gradient(135deg, #07ff72 0%, #05cc5c 100%) !important;
      color: #122034 !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
      margin: 0 8px !important;
      box-shadow: 0 4px 12px rgba(7, 255, 114, 0.4) !important;
    }
    .custom-swal-confirm-dark:hover {
      box-shadow: 0 6px 20px rgba(7, 255, 114, 0.5) !important;
    }
  `;
  document.head.appendChild(style);
}

export default function PromotionLink({ data }) {
  const [referralLink, setReferralLink] = useState("");
  const referralCode = data.codReferente;

  const showSuccessAlert = (message) => {
    Swal.fire({
      ...swalConfig,
      text: message,
      icon: "success",
      color: "#ffffff",
      showConfirmButton: false,
      timer: 2000,
    });
  };

  const showErrorAlert = (message) => {
    Swal.fire({
      ...swalConfig,
      text: message,
      icon: "error",
      color: "#ffffff",
      showConfirmButton: false,
      timer: 2000,
    });
  };

  const handleCopyLink = () => {
    navigator.clipboard
      .writeText(referralLink)
      .then(() => {
        showSuccessAlert("¡Enlace copiado al portapapeles!");
      })
      .catch(() => {
        showErrorAlert("Error al copiar el enlace");
      });
  };

  const handleCopyCode = () => {
    navigator.clipboard
      .writeText(referralCode)
      .then(() => {
        showSuccessAlert("¡Código de referidos copiado al portapapeles!");
      })
      .catch(() => {
        showErrorAlert("Error al copiar el código");
      });
  };

  const shareOnFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      referralLink
    )}`;
    window.open(url, "_blank", "width=600,height=400");
  };

  const shareOnWhatsApp = () => {
    const message = `🚀 ¡Únete a Veltrix Funding y comienza tu carrera como trader profesional!\n\n✨ Regístrate con mi enlace de referidos y obtén beneficios exclusivos:\n${referralLink}\n\n💰 Planes de financiamiento desde $5,000 hasta $100,000\n🎯 Spreads competitivos y comisiones bajas\n📈 Plataforma profesional de trading\n\n¡No pierdas esta oportunidad!`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  const shareOnTelegram = () => {
    const message = `🚀 ¡Únete a Veltrix Funding!\n\nRegístrate con mi enlace de referidos: ${referralLink}`;
    const url = `https://t.me/share/url?url=${encodeURIComponent(
      referralLink
    )}&text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const shareOnTwitter = () => {
    const message = `🚀 ¡Únete a Veltrix Funding con mi enlace de referidos! 💰 #Trading #Forex #VeltrixFunding`;
    const url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
      referralLink
    )}&text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const shareOnLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      referralLink
    )}`;
    window.open(url, "_blank");
  };

  useEffect(() => {
    const currentUrl = window.location.origin;
    setReferralLink(`${currentUrl}/auth/auth1/register?ref=${referralCode}`);
  }, [referralCode]);

  return (
    <Fade in timeout={800}>
      <PromotionCard>
        {/* Header */}
        <CardHeader>
          <HeaderTitle>
            <FontAwesomeIcon icon={faRocket} />
            Promociona tu Enlace
          </HeaderTitle>
        </CardHeader>

        <ContentSection>
          {/* Enlace de referencia */}
          <Slide in direction="up" timeout={600}>
            <SectionContainer>
              <SectionTitle>
                <FontAwesomeIcon icon={faLink} />
                Tu Enlace de Referencia
              </SectionTitle>

              <LinkContainer>
                <LinkText>{referralLink}</LinkText>
                <CopyButton
                  onClick={handleCopyLink}
                  startIcon={
                    <FontAwesomeIcon
                      icon={faCopy}
                      style={{ fontSize: "14px" }}
                    />
                  }
                >
                  Copiar Enlace
                </CopyButton>
              </LinkContainer>
            </SectionContainer>
          </Slide>

          {/* Información de referidos */}
          <Slide in direction="up" timeout={800}>
            <SectionContainer>
              <SectionTitle>
                <FontAwesomeIcon icon={faChartLine} />
                Información de Referidos
              </SectionTitle>

              <InfoGrid container spacing={{ xs: 2, sm: 2, md: 3 }}>
                <Grid item xs={12} sm={6}>
                  <Zoom in timeout={600} style={{ transitionDelay: "200ms" }}>
                    <InfoCard>
                      <InfoIcon className="info-icon">
                        <FontAwesomeIcon icon={faPercentage} />
                      </InfoIcon>
                      <InfoLabel>Porcentaje de Comisión</InfoLabel>
                      <InfoValue className="info-value">
                        {formatPercentage(data.comision)}
                      </InfoValue>
                    </InfoCard>
                  </Zoom>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Zoom in timeout={600} style={{ transitionDelay: "300ms" }}>
                    <InfoCard>
                      <InfoIcon className="info-icon">
                        <FontAwesomeIcon icon={faCode} />
                      </InfoIcon>
                      <InfoLabel>Tu Código de Referido</InfoLabel>
                      <CodeContainer>
                        <CodeText>{referralCode}</CodeText>
                        <Tooltip
                          title="Copiar código"
                          slotProps={{
                            tooltip: {
                              sx: {
                                bgcolor: "#07ff72",
                                color: "#122034",
                              },
                            },
                          }}
                        >
                          <CopyIconButton onClick={handleCopyCode}>
                            <FontAwesomeIcon
                              icon={faCopy}
                              style={{ fontSize: "16px" }}
                            />
                          </CopyIconButton>
                        </Tooltip>
                      </CodeContainer>
                    </InfoCard>
                  </Zoom>
                </Grid>
              </InfoGrid>
            </SectionContainer>
          </Slide>

          {/* Redes sociales */}
          <Slide in direction="up" timeout={1000}>
            <SectionContainer>
              <SectionTitle>
                <FontAwesomeIcon icon={faShare} />
                Comparte en Redes Sociales
              </SectionTitle>

              <SocialButtonsGrid container spacing={{ xs: 1, sm: 1.5, md: 2 }}>
                <Grid item xs={12} sm={6} md={2}>
                  <Zoom in timeout={600} style={{ transitionDelay: "400ms" }}>
                    <SocialButton
                      platform="facebook"
                      onClick={shareOnFacebook}
                      startIcon={
                        <FontAwesomeIcon
                          icon={faFacebook}
                          style={{ fontSize: "16px" }}
                        />
                      }
                      fullWidth
                    >
                      Facebook
                    </SocialButton>
                  </Zoom>
                </Grid>

                <Grid item xs={12} sm={6} md={2}>
                  <Zoom in timeout={600} style={{ transitionDelay: "500ms" }}>
                    <SocialButton
                      platform="whatsapp"
                      onClick={shareOnWhatsApp}
                      startIcon={
                        <FontAwesomeIcon
                          icon={faWhatsapp}
                          style={{ fontSize: "16px" }}
                        />
                      }
                      fullWidth
                    >
                      WhatsApp
                    </SocialButton>
                  </Zoom>
                </Grid>

                <Grid item xs={12} sm={6} md={2}>
                  <Zoom in timeout={600} style={{ transitionDelay: "600ms" }}>
                    <SocialButton
                      platform="telegram"
                      onClick={shareOnTelegram}
                      startIcon={
                        <FontAwesomeIcon
                          icon={faTelegram}
                          style={{ fontSize: "16px" }}
                        />
                      }
                      fullWidth
                    >
                      Telegram
                    </SocialButton>
                  </Zoom>
                </Grid>

                <Grid item xs={12} sm={6} md={2}>
                  <Zoom in timeout={600} style={{ transitionDelay: "700ms" }}>
                    <SocialButton
                      platform="twitter"
                      onClick={shareOnTwitter}
                      startIcon={
                        <FontAwesomeIcon
                          icon={faTwitter}
                          style={{ fontSize: "16px" }}
                        />
                      }
                      fullWidth
                    >
                      Twitter
                    </SocialButton>
                  </Zoom>
                </Grid>

                <Grid item xs={12} sm={6} md={2}>
                  <Zoom in timeout={600} style={{ transitionDelay: "800ms" }}>
                    <SocialButton
                      platform="linkedin"
                      onClick={shareOnLinkedIn}
                      startIcon={
                        <FontAwesomeIcon
                          icon={faLinkedin}
                          style={{ fontSize: "16px" }}
                        />
                      }
                      fullWidth
                    >
                      LinkedIn
                    </SocialButton>
                  </Zoom>
                </Grid>
              </SocialButtonsGrid>
            </SectionContainer>
          </Slide>
        </ContentSection>
      </PromotionCard>
    </Fade>
  );
}
