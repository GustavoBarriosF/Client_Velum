"use client";
import Link from "next/link";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

// components
import Logo from "@/app/Dashboard/layout/shared/logo/Logo";
import PageContainer from "@/app/components/container/PageContainer";
import AuthLogin from "../../authForms/AuthLogin";
import ParticlesComponent from "@/app/components/myComponents/ParticlesComponent";

// Styled components con tema oscuro usando la paleta de Veltrix Funding
// const BackgroundContainer = styled(Box)(({ theme }) => ({
//   position: "relative",
//   minHeight: "100vh",
//   background: `linear-gradient(135deg,
//     #0c0901 0%,
//     rgba(228, 188, 85, 0.05) 25%,
//     rgba(177, 129, 36, 0.03) 50%,
//     rgba(228, 188, 85, 0.05) 75%,
//     #0c0901 100%)`,
//   "&:before": {
//     content: '""',
//     background: `radial-gradient(ellipse at 20% 80%,
//       rgba(228, 188, 85, 0.1) 0%,
//       transparent 50%),
//       radial-gradient(ellipse at 80% 20%,
//       rgba(177, 129, 36, 0.08) 0%,
//       transparent 50%),
//       radial-gradient(ellipse at 40% 40%,
//       rgba(228, 188, 85, 0.06) 0%,
//       transparent 50%)`,
//     backgroundSize: "400% 400%",
//     animation: "gradientShift 20s ease infinite",
//     position: "absolute",
//     height: "100%",
//     width: "100%",
//     opacity: 1,
//     zIndex: 0,
//   },
//   "@keyframes gradientShift": {
//     "0%": {
//       backgroundPosition: "0% 50%",
//     },
//     "50%": {
//       backgroundPosition: "100% 50%",
//     },
//     "100%": {
//       backgroundPosition: "0% 50%",
//     },
//   },
// }));

const StyledCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(5),
  zIndex: 1,
  width: "100%",
  maxWidth: "480px",
  borderRadius: "24px",
  background: `linear-gradient(145deg, 
    rgba(12, 9, 1, 0.95) 0%, 
    rgba(12, 9, 1, 0.98) 100%)`,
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
    width: "60px",
    height: "3px",
    background: `linear-gradient(90deg, 
      transparent 0%, 
      #e4bc55 50%, 
      transparent 100%)`,
    borderRadius: "2px",
  },
}));

const WelcomeSection = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(4),
}));

const WelcomeTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff !important",
  fontWeight: "700 !important",
  marginBottom: theme.spacing(1),
  fontSize: "2rem !important",
  textShadow: "0 2px 4px rgba(0,0,0,0.5) !important",
  "-webkit-text-fill-color": "#ffffff !important",
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.75rem !important",
  },
}));

const WelcomeSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.9,
  fontWeight: 500,
  marginBottom: theme.spacing(2),
}));

const FloatingElement = styled(Box)(({ theme }) => ({
  position: "absolute",
  borderRadius: "50%",
  background: `linear-gradient(135deg, 
    rgba(228, 188, 85, 0.08), 
    rgba(177, 129, 36, 0.04))`,
  animation: "float 6s ease-in-out infinite",
  "&.element-1": {
    width: "100px",
    height: "100px",
    top: "10%",
    left: "10%",
    animationDelay: "0s",
  },
  "&.element-2": {
    width: "60px",
    height: "60px",
    top: "20%",
    right: "15%",
    animationDelay: "2s",
  },
  "&.element-3": {
    width: "80px",
    height: "80px",
    bottom: "15%",
    left: "20%",
    animationDelay: "4s",
  },
  "&.element-4": {
    width: "120px",
    height: "120px",
    bottom: "10%",
    right: "10%",
    animationDelay: "1s",
  },
  "@keyframes float": {
    "0%, 100%": {
      transform: "translateY(0px) rotate(0deg)",
    },
    "33%": {
      transform: "translateY(-20px) rotate(120deg)",
    },
    "66%": {
      transform: "translateY(-10px) rotate(240deg)",
    },
  },
}));

const CreateAccountLink = styled(Typography)(({ theme }) => ({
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

export default function Login() {
  return (
    <PageContainer
      title="Veltrix Funding - Acceso Seguro"
      description="Inicia sesión de forma segura en tu panel de control de Veltrix Funding"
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
            lg={6}
            xl={5}
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <StyledCard>
              <LogoContainer>
                <Logo />
              </LogoContainer>

              <WelcomeSection>
                {/* <WelcomeTitle
                  variant="h3"
                  style={{ color: "#ffffff !important" }}
                >
                  Bienvenido Trader
                </WelcomeTitle> */}
                <WelcomeSubtitle
                  variant="body1"
                  style={{ color: "#ffffff !important" }}
                >
                  Accede al panel de control Veltrix Funding
                </WelcomeSubtitle>
              </WelcomeSection>

              <AuthLogin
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
                      ¿Nuevo en Veltrix Funding?
                    </Typography>
                    <CreateAccountLink
                      component={Link}
                      href="/auth/auth1/register"
                      variant="body2"
                    >
                      Crea una cuenta
                    </CreateAccountLink>
                  </Stack>
                }
              />

              {/* Indicador de seguridad */}
              <Box
                textAlign="center"
                mt={3}
                sx={{
                  padding: "12px",
                  background: "rgba(228, 188, 85, 0.1)",
                  borderRadius: "12px",
                  border: "1px solid rgba(228, 188, 85, 0.3)",
                }}
              >
                <Typography
                  variant="caption"
                  color="#ffffff"
                  sx={{
                    opacity: 0.9,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                  }}
                >
                  🔒 Conexión segura y cifrada
                </Typography>
              </Box>
            </StyledCard>
          </Grid>
        </Grid>
      </ParticlesComponent>
    </PageContainer>
  );
}
