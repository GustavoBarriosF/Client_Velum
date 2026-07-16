"use client";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import Logo from "@/app/Dashboard/layout/shared/logo/Logo";
import PageContainer from "@/app/components/container/PageContainer";
import AuthForgotPassword from "../../authForms/AuthForgotPassword";
import ParticlesComponent from "@/app/components/myComponents/ParticlesComponent";

// Styled components con tema oscuro usando la paleta de Veltrix Funding
const BackgroundContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  minHeight: "100vh",
  background: `linear-gradient(135deg, 
    #0c0901 0%, 
    rgba(228, 188, 85, 0.04) 25%, 
    rgba(177, 129, 36, 0.02) 50%, 
    rgba(228, 188, 85, 0.04) 75%, 
    #0c0901 100%)`,
  "&:before": {
    content: '""',
    background: `radial-gradient(ellipse at 25% 75%, 
      rgba(228, 188, 85, 0.08) 0%, 
      transparent 50%), 
      radial-gradient(ellipse at 75% 25%, 
      rgba(177, 129, 36, 0.06) 0%, 
      transparent 50%), 
      radial-gradient(ellipse at 50% 50%, 
      rgba(228, 188, 85, 0.04) 0%, 
      transparent 50%)`,
    backgroundSize: "500% 500%",
    animation: "gradientPulse 18s ease infinite",
    position: "absolute",
    height: "100%",
    width: "100%",
    opacity: 1,
    zIndex: 0,
  },
  "@keyframes gradientPulse": {
    "0%": {
      backgroundPosition: "0% 50%",
      opacity: 0.8,
    },
    "50%": {
      backgroundPosition: "100% 50%",
      opacity: 1,
    },
    "100%": {
      backgroundPosition: "0% 50%",
      opacity: 0.8,
    },
  },
}));

const StyledCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(5),
  zIndex: 1,
  width: "100%",
  maxWidth: "520px",
  borderRadius: "24px",
  background: `linear-gradient(145deg, 
    rgba(12, 9, 1, 0.98) 0%, 
    rgba(12, 9, 1, 0.95) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(228, 188, 85, 0.3)",
  boxShadow: `
    0 20px 40px rgba(0, 0, 0, 0.3),
    0 10px 20px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(228, 188, 85, 0.1)
  `,
  transition: "all 0.3s ease",
  position: "relative",
  overflow: "hidden",
  "&:before": {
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
    zIndex: 1,
  },
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: `
      0 25px 50px rgba(0, 0, 0, 0.4),
      0 15px 30px rgba(228, 188, 85, 0.1),
      inset 0 1px 0 rgba(228, 188, 85, 0.15)
    `,
  },
  [theme.breakpoints.down("sm")]: {
    margin: theme.spacing(2),
    borderRadius: "20px",
    padding: theme.spacing(4),
  },
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(3),
  position: "relative",
  "&:after": {
    content: '""',
    position: "absolute",
    bottom: "-12px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "80px",
    height: "3px",
    background: `linear-gradient(90deg, 
      transparent 0%, 
      #e4bc55 50%, 
      transparent 100%)`,
    borderRadius: "2px",
  },
}));

const HeaderSection = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(4),
  position: "relative",
  zIndex: 2,
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #e4bc55, #b18124)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  marginBottom: theme.spacing(2),
  fontSize: "2rem",
  lineHeight: 1.2,
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.75rem",
  },
}));

const SubTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.9,
  fontWeight: 500,
  marginBottom: theme.spacing(2),
  fontSize: "1rem",
  lineHeight: 1.6,
}));

const DescriptionText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.8,
  fontSize: "0.9rem",
  lineHeight: 1.6,
  textAlign: "center",
  marginBottom: theme.spacing(1),
}));

const FloatingElement = styled(Box)(({ theme }) => ({
  position: "absolute",
  borderRadius: "50%",
  background: `linear-gradient(135deg, 
    rgba(228, 188, 85, 0.06), 
    rgba(177, 129, 36, 0.03))`,
  animation: "float 7s ease-in-out infinite",
  "&.element-1": {
    width: "80px",
    height: "80px",
    top: "15%",
    left: "15%",
    animationDelay: "0s",
  },
  "&.element-2": {
    width: "60px",
    height: "60px",
    top: "25%",
    right: "20%",
    animationDelay: "2s",
  },
  "&.element-3": {
    width: "100px",
    height: "100px",
    bottom: "20%",
    left: "10%",
    animationDelay: "4s",
  },
  "&.element-4": {
    width: "70px",
    height: "70px",
    bottom: "15%",
    right: "15%",
    animationDelay: "1s",
  },
  "@keyframes float": {
    "0%, 100%": {
      transform: "translateY(0px) rotate(0deg)",
      opacity: 0.4,
    },
    "33%": {
      transform: "translateY(-15px) rotate(120deg)",
      opacity: 0.7,
    },
    "66%": {
      transform: "translateY(-8px) rotate(240deg)",
      opacity: 0.5,
    },
  },
}));

const SecurityBadge = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginTop: theme.spacing(3),
  padding: "12px 16px",
  background: "rgba(228, 188, 85, 0.1)",
  borderRadius: "12px",
  border: "1px solid rgba(228, 188, 85, 0.3)",
}));

export default function ForgotPassword2() {
  return (
    <PageContainer
      title="Veltrix Funding - Recuperar Contraseña"
      description="Recupera el acceso a tu cuenta de Veltrix Funding de forma segura"
    >
      <ParticlesComponent>
        {/* Elementos flotantes decorativos */}
        {/* <FloatingElement className="element-1" />
        <FloatingElement className="element-2" />
        <FloatingElement className="element-3" />
        <FloatingElement className="element-4" /> */}

        <Grid
          container
          spacing={0}
          justifyContent="center"
          alignItems="center"
          sx={{ minHeight: "100vh", position: "relative", zIndex: 1 }}
        >
          <Grid
            item
            xs={12}
            sm={12}
            lg={5}
            xl={4}
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <StyledCard>
              <HeaderSection>
                <LogoContainer>
                  <Logo />
                </LogoContainer>

                <MainTitle variant="h3">¿Olvidaste tu Contraseña?</MainTitle>

                <SubTitle variant="h6">No te preocupes, te ayudamos</SubTitle>

                <DescriptionText variant="body2">
                  Ingresa la dirección de correo electrónico asociada con tu
                  cuenta de Veltrix Funding y te enviaremos un enlace seguro
                  para restablecer tu contraseña.
                </DescriptionText>
              </HeaderSection>

              <AuthForgotPassword />

              <SecurityBadge>
                <Typography
                  variant="caption"
                  color="#ffffff"
                  sx={{
                    opacity: 0.8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                    fontSize: "0.85rem",
                  }}
                >
                  🛡️ Proceso de recuperación seguro y verificado
                </Typography>
              </SecurityBadge>
            </StyledCard>
          </Grid>
        </Grid>
      </ParticlesComponent>
    </PageContainer>
  );
}
