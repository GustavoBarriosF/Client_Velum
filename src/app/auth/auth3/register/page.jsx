"use client";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { styled } from "@mui/material/styles";
import Logo from "@/app/Dashboard/layout/shared/logo/Logo";
import PageContainer from "@/app/components/container/PageContainer";
import AuthRegister from "../../authForms/AuthRegister";
import ParticlesComponent from "@/app/components/myComponents/ParticlesComponent";

// Styled components con tema oscuro usando la paleta de Veltrix Funding
const BackgroundContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  minHeight: "100vh",
  background: `linear-gradient(135deg, 
    #0c0901 0%, 
    rgba(228, 188, 85, 0.03) 25%, 
    rgba(177, 129, 36, 0.02) 50%, 
    rgba(228, 188, 85, 0.03) 75%, 
    #0c0901 100%)`,
  "&:before": {
    content: '""',
    background: `radial-gradient(ellipse at 30% 70%, 
      rgba(228, 188, 85, 0.08) 0%, 
      transparent 50%), 
      radial-gradient(ellipse at 70% 30%, 
      rgba(177, 129, 36, 0.06) 0%, 
      transparent 50%), 
      radial-gradient(ellipse at 50% 50%, 
      rgba(228, 188, 85, 0.04) 0%, 
      transparent 50%)`,
    backgroundSize: "600% 600%",
    animation: "gradientFlow 25s ease infinite",
    position: "absolute",
    height: "100%",
    width: "100%",
    opacity: 1,
    zIndex: 0,
  },
  "@keyframes gradientFlow": {
    "0%": {
      backgroundPosition: "0% 50%",
    },
    "33%": {
      backgroundPosition: "100% 0%",
    },
    "66%": {
      backgroundPosition: "0% 100%",
    },
    "100%": {
      backgroundPosition: "0% 50%",
    },
  },
}));

const StyledCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(4),
  zIndex: 1,
  width: "100%",
  maxWidth: "800px",
  borderRadius: "24px",
  background: `linear-gradient(145deg, 
    rgba(12, 9, 1, 0.98) 0%, 
    rgba(12, 9, 1, 0.95) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(228, 188, 85, 0.2)",
  boxShadow: `
    0 25px 50px rgba(0, 0, 0, 0.3),
    0 15px 30px rgba(0, 0, 0, 0.2),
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
  [theme.breakpoints.down("md")]: {
    margin: theme.spacing(2),
    borderRadius: "20px",
    padding: theme.spacing(3),
    maxWidth: "100%",
  },
}));

const HeaderSection = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(4),
  position: "relative",
  zIndex: 2,
  padding: theme.spacing(1, 0),
  minHeight: "auto",
  overflow: "visible",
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

const WelcomeTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #e4bc55, #b18124)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  marginBottom: theme.spacing(2),
  fontSize: "2.25rem",
  lineHeight: 1.2,
  paddingTop: theme.spacing(0.5),
  paddingBottom: theme.spacing(0.5),
  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
    lineHeight: 1.3,
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.75rem",
    lineHeight: 1.4,
  },
}));

const WelcomeSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.9,
  fontWeight: 500,
  marginBottom: theme.spacing(1),
  fontSize: "1.1rem",
}));

const WelcomeDescription = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.8,
  fontSize: "0.95rem",
  maxWidth: "500px",
  margin: "0 auto",
  lineHeight: 1.6,
}));

const FloatingElement = styled(Box)(({ theme }) => ({
  position: "absolute",
  borderRadius: "50%",
  background: `linear-gradient(135deg, 
    rgba(228, 188, 85, 0.06), 
    rgba(177, 129, 36, 0.03))`,
  animation: "float 8s ease-in-out infinite",
  "&.element-1": {
    width: "120px",
    height: "120px",
    top: "8%",
    left: "8%",
    animationDelay: "0s",
  },
  "&.element-2": {
    width: "80px",
    height: "80px",
    top: "15%",
    right: "12%",
    animationDelay: "2.5s",
  },
  "&.element-3": {
    width: "100px",
    height: "100px",
    bottom: "12%",
    left: "15%",
    animationDelay: "5s",
  },
  "&.element-4": {
    width: "60px",
    height: "60px",
    bottom: "20%",
    right: "20%",
    animationDelay: "7.5s",
  },
  "&.element-5": {
    width: "90px",
    height: "90px",
    top: "50%",
    left: "5%",
    animationDelay: "1.5s",
  },
  "@keyframes float": {
    "0%, 100%": {
      transform: "translateY(0px) rotate(0deg)",
      opacity: 0.4,
    },
    "25%": {
      transform: "translateY(-15px) rotate(90deg)",
      opacity: 0.6,
    },
    "50%": {
      transform: "translateY(-25px) rotate(180deg)",
      opacity: 0.8,
    },
    "75%": {
      transform: "translateY(-10px) rotate(270deg)",
      opacity: 0.6,
    },
  },
}));

const LoginLink = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  textDecoration: "none",
  color: "#e4bc55",
  transition: "all 0.3s ease",
  position: "relative",
  "&:hover": {
    color: "#b18124",
    transform: "translateY(-1px)",
  },
  "&:after": {
    content: '""',
    position: "absolute",
    bottom: "-2px",
    left: 0,
    width: "0%",
    height: "2px",
    background: "#b18124",
    transition: "width 0.3s ease",
  },
  "&:hover:after": {
    width: "100%",
  },
}));

const ProgressIndicator = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "20px",
  right: "20px",
  background: "rgba(228, 188, 85, 0.15)",
  borderRadius: "12px",
  padding: "8px 16px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  [theme.breakpoints.down("sm")]: {
    top: "10px",
    right: "10px",
    padding: "6px 12px",
  },
}));

const StepDot = styled(Box)(({ theme, active }) => ({
  width: "8px",
  height: "8px",
  borderRadius: "50%",
  background: active ? "#e4bc55" : "rgba(228, 188, 85, 0.4)",
  transition: "all 0.3s ease",
}));

export default function Register2() {
  return (
    <PageContainer
      title="Veltrix Funding - Crear Cuenta"
      description="Únete a Veltrix Funding y comienza tu viaje hacia el éxito financiero"
    >
      <ParticlesComponent>
        {/* Elementos flotantes decorativos */}
        {/* <FloatingElement className="element-1" />
        <FloatingElement className="element-2" />
        <FloatingElement className="element-3" />
        <FloatingElement className="element-4" />
        <FloatingElement className="element-5" /> */}

        <Grid
          container
          spacing={0}
          justifyContent="center"
          sx={{
            minHeight: "100vh",
            position: "relative",
            zIndex: 1,
            py: 3,
          }}
        >
          <Grid
            item
            xs={12}
            sm={12}
            lg={10}
            xl={8}
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <StyledCard>
              {/* Indicador de progreso */}
              <ProgressIndicator>
                <Typography
                  variant="caption"
                  color="#ffffff"
                  sx={{ opacity: 0.8, fontSize: "0.75rem" }}
                >
                  Paso 1 de 1
                </Typography>
                <StepDot active={true} />
              </ProgressIndicator>

              <HeaderSection>
                <LogoContainer>
                  <Logo />
                </LogoContainer>

                <WelcomeTitle variant="h3">
                  Únete a Veltrix Funding
                </WelcomeTitle>

                <WelcomeSubtitle variant="h6">
                  Crea tu cuenta y comienza tu viaje
                </WelcomeSubtitle>

                <WelcomeDescription variant="body2">
                  Completa el formulario para crear tu cuenta segura y acceder a
                  todas las herramientas de inversión de Veltrix Funding
                </WelcomeDescription>
              </HeaderSection>

              <AuthRegister
                title=""
                subtext=""
                subtitle={
                  <Stack
                    direction="row"
                    spacing={1}
                    justifyContent="center"
                    mt={4}
                    flexWrap="wrap"
                    sx={{ gap: 1 }}
                  >
                    <Typography
                      color="#ffffff"
                      variant="body2"
                      sx={{ opacity: 0.8 }}
                    >
                      ¿Ya tienes una cuenta en Veltrix Funding?
                    </Typography>
                    <LoginLink
                      component={Link}
                      href="/auth/auth1/login"
                      variant="body2"
                    >
                      Inicia sesión
                    </LoginLink>
                  </Stack>
                }
              />

              {/* Indicador de seguridad */}
              <Box
                textAlign="center"
                mt={3}
                sx={{
                  padding: "16px",
                  background: "rgba(228, 188, 85, 0.1)",
                  borderRadius: "16px",
                  border: "1px solid rgba(228, 188, 85, 0.2)",
                }}
              >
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
                  🔒 Tus datos están protegidos con encriptación de nivel
                  bancario en Veltrix Funding
                </Typography>
              </Box>
            </StyledCard>
          </Grid>
        </Grid>
      </ParticlesComponent>
    </PageContainer>
  );
}
