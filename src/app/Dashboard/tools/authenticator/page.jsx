"use client";
import PageContainer from "@/app/components/container/PageContainer";
import TwoFactorAuth from "@/app/components/tools/authenticator/TwoFactorAuth";
import React, { useEffect } from "react";
import {
  Box,
  Typography,
  Container,
  Fade,
  Card,
  CardContent,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved as faShieldCheck,
  faLock,
  faUserShield,
  faKey,
  faFingerprint,
  faMobile,
} from "@fortawesome/free-solid-svg-icons";
import { useClient } from "@/hooks/useClient";
import { useUser } from "@/hooks/useUser";

// Paleta corporativa CapitalFunded / Veltrix
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark Veltrix Funding / CapitalFunded
const AuthenticatorContainer = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  position: "relative",
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(4),

  "&::before": {
    content: '""',
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 20% 50%, rgba(7, 255, 114, 0.12) 0%, transparent 50%),
                 radial-gradient(circle at 80% 20%, rgba(7, 255, 114, 0.08) 0%, transparent 50%),
                 radial-gradient(circle at 40% 80%, rgba(7, 255, 114, 0.06) 0%, transparent 55%)`,
    pointerEvents: "none",
    zIndex: -1,
  },
}));

const PageHeader = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(4),
  position: "relative",
  zIndex: 2,
}));

const BreadcrumbCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg,
    rgba(18, 32, 52, 0.9) 0%,
    rgba(38, 38, 39, 0.95) 100%)`,
  backdropFilter: "blur(20px)",
  border: `1px solid rgba(7, 255, 114, 0.35)`,
  borderRadius: "20px",
  marginBottom: theme.spacing(4),
  position: "relative",
  overflow: "hidden",
  boxShadow: `
    0 16px 40px rgba(0, 0, 0, 0.6),
    0 0 30px rgba(7, 255, 114, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.04)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, ${SECONDARY}, #35ff99)`,
    borderRadius: "20px 20px 0 0",
  },
}));

const BreadcrumbContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
  textAlign: "center",
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${SECONDARY} 0%, #35ff99 50%, ${SECONDARY} 100%)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "2.5rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(2),
  paddingTop: "8px",
  paddingBottom: "8px",
  textShadow: "0 0 30px rgba(7, 255, 114, 0.45)",
  letterSpacing: "2px",
  textTransform: "uppercase",
  position: "relative",
  overflow: "visible",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(2),

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-8px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "140px",
    height: "3px",
    background: `linear-gradient(90deg, ${SECONDARY}, #35ff99)`,
    borderRadius: "999px",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
    lineHeight: 1.3,
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.6rem",
    lineHeight: 1.4,
    flexDirection: "column",
    gap: theme.spacing(1),
  },
}));

const PageTitleIcon = styled(Box)(({ theme }) => ({
  width: "60px",
  height: "60px",
  borderRadius: "16px",
  background: `radial-gradient(circle at 30% 0%, #ffffff 0%, ${SECONDARY} 45%, #0b1a2e 100%)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: PRIMARY,
  fontSize: "28px",
  boxShadow: `
    0 12px 30px rgba(7, 255, 114, 0.5),
    0 0 25px rgba(7, 255, 114, 0.6)
  `,
  animation: "pulse 2s ease-in-out infinite",

  "@keyframes pulse": {
    "0%, 100%": {
      transform: "scale(1)",
      boxShadow: `
        0 12px 30px rgba(7, 255, 114, 0.5),
        0 0 25px rgba(7, 255, 114, 0.6)
      `,
    },
    "50%": {
      transform: "scale(1.05)",
      boxShadow: `
        0 18px 40px rgba(7, 255, 114, 0.7),
        0 0 35px rgba(7, 255, 114, 0.8)
      `,
    },
  },

  [theme.breakpoints.down("sm")]: {
    width: "50px",
    height: "50px",
    fontSize: "24px",
  },
}));

const PageSubtitle = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "1.1rem",
  fontWeight: 400,
  opacity: 0.9,
  maxWidth: "620px",
  margin: "0 auto",
  lineHeight: 1.6,
  marginTop: theme.spacing(2),

  [theme.breakpoints.down("md")]: {
    fontSize: "1rem",
  },
}));

const SecurityFeaturesContainer = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: theme.spacing(2.5),
  marginBottom: theme.spacing(4),
  maxWidth: "1000px",
  margin: "0 auto",

  [theme.breakpoints.down("lg")]: {
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: theme.spacing(2),
  },

  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
    gap: theme.spacing(2),
  },
}));

const FeatureCard = styled(Card)(({ theme, delay = 0 }) => ({
  background: `linear-gradient(145deg,
    rgba(18, 32, 52, 0.9) 0%,
    rgba(38, 38, 39, 0.96) 100%)`,
  backdropFilter: "blur(18px)",
  border: `1px solid rgba(7, 255, 114, 0.28)`,
  borderRadius: "16px",
  padding: theme.spacing(1.8),
  textAlign: "center",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  cursor: "pointer",
  animation: `slideInUp 0.8s ease-out ${delay}s both`,
  boxShadow: `
    0 10px 30px rgba(0, 0, 0, 0.5),
    0 0 18px rgba(7, 255, 114, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.03)
  `,
  minHeight: "140px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",

  "&:hover": {
    transform: "translateY(-4px) scale(1.02)",
    borderColor: SECONDARY,
    boxShadow: `
      0 16px 40px rgba(0, 0, 0, 0.6),
      0 0 26px rgba(7, 255, 114, 0.28),
      inset 0 1px 0 rgba(255, 255, 255, 0.05)
    `,

    "& .feature-icon": {
      transform: "scale(1.12) rotate(4deg)",
      color: SECONDARY,
      boxShadow: `0 0 16px rgba(7, 255, 114, 0.65)`,
    },
  },

  "@keyframes slideInUp": {
    "0%": {
      opacity: 0,
      transform: "translateY(30px)",
    },
    "100%": {
      opacity: 1,
      transform: "translateY(0)",
    },
  },

  [theme.breakpoints.down("lg")]: {
    minHeight: "120px",
    padding: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    minHeight: "110px",
    padding: theme.spacing(1.3),
  },
}));

const FeatureIcon = styled(Box)(({ theme }) => ({
  width: "42px",
  height: "42px",
  borderRadius: "12px",
  background: `radial-gradient(circle at 30% 0%, rgba(255,255,255,0.8) 0%, rgba(7,255,114,0.9) 40%, rgba(7,255,114,0.2) 100%)`,
  border: `1px solid rgba(7, 255, 114, 0.6)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto",
  marginBottom: theme.spacing(1.2),
  fontSize: "20px",
  color: PRIMARY,
  transition: "all 0.3s ease",
  boxShadow: `0 6px 16px rgba(7, 255, 114, 0.45)`,
}));

const FeatureTitle = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 600,
  fontSize: "1rem",
  marginBottom: theme.spacing(0.8),
}));

const FeatureDescription = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.85rem",
  opacity: 0.8,
  lineHeight: 1.4,
}));

const FloatingDecoration = styled(Box)(
  ({ theme, position = "top-left", delay = 0 }) => ({
    position: "absolute",
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    background: `radial-gradient(circle, rgba(7, 255, 114, 0.15), transparent)`,
    animation: `float 6s ease-in-out infinite ${delay}s`,
    zIndex: 0,
    opacity: 0.7,

    ...(position === "top-left" && { top: "10%", left: "5%" }),
    ...(position === "top-right" && { top: "15%", right: "8%" }),
    ...(position === "bottom-left" && { bottom: "20%", left: "3%" }),
    ...(position === "bottom-right" && { bottom: "10%", right: "5%" }),

    "@keyframes float": {
      "0%, 100%": {
        transform: "translateY(0px) scale(1)",
      },
      "50%": {
        transform: "translateY(-20px) scale(1.08)",
      },
    },

    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  }),
);

export default function Authenticator() {
  const { client } = useClient();
  const user = useUser();

  useEffect(() => {
    console.log(user);
  }, [user]);

  const securityFeatures = [
    {
      icon: faShieldCheck,
      title: "Protección Avanzada",
      description: "Capa adicional de seguridad para tu cuenta.",
      delay: 0.1,
    },
    {
      icon: faMobile,
      title: "Fácil de Usar",
      description: "Compatible con las principales apps de autenticación.",
      delay: 0.2,
    },
    {
      icon: faFingerprint,
      title: "Acceso Seguro",
      description: "Solo tú puedes aprobar el acceso a tu cuenta.",
      delay: 0.3,
    },
    {
      icon: faKey,
      title: "Códigos Únicos",
      description: "Códigos temporales que se renuevan cada 30 segundos.",
      delay: 0.4,
    },
  ];

  return (
    <PageContainer
      title="2FA Autenticador"
      description="Autenticador de 2 Factores"
    >
      <AuthenticatorContainer>
        {/* Decoraciones flotantes */}
        <FloatingDecoration position="top-left" delay={0} />
        <FloatingDecoration position="top-right" delay={2} />
        <FloatingDecoration position="bottom-left" delay={4} />
        <FloatingDecoration position="bottom-right" delay={1} />

        <Container maxWidth="lg">
          {/* Header personalizado */}
          <Fade in timeout={1000}>
            <PageHeader>
              <BreadcrumbCard>
                <BreadcrumbContent>
                  <PageTitle>
                    <PageTitleIcon>
                      <FontAwesomeIcon icon={faUserShield} />
                    </PageTitleIcon>
                    Autenticador 2FA
                  </PageTitle>
                  <PageSubtitle>
                    Activa la autenticación de dos factores para mantener tu
                    cuenta protegida con una capa adicional de seguridad,
                    alineada con el estándar profesional de CapitalFunded.
                  </PageSubtitle>
                </BreadcrumbContent>
              </BreadcrumbCard>
            </PageHeader>
          </Fade>

          {/* Características de seguridad */}
          <Box sx={{ pb: 3 }}>
            <SecurityFeaturesContainer>
              {securityFeatures.map((feature, index) => (
                <FeatureCard key={index} delay={feature.delay}>
                  <FeatureIcon className="feature-icon">
                    <FontAwesomeIcon icon={feature.icon} />
                  </FeatureIcon>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureDescription>{feature.description}</FeatureDescription>
                </FeatureCard>
              ))}
            </SecurityFeaturesContainer>
          </Box>

          {/* Componente principal */}
          <Fade in timeout={1200} style={{ transitionDelay: "600ms" }}>
            <Box>
              <TwoFactorAuth />
            </Box>
          </Fade>
        </Container>
      </AuthenticatorContainer>
    </PageContainer>
  );
}
