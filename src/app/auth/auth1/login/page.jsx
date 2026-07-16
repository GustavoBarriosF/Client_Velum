"use client";
import Link from "next/link";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import PageContainer from "@/app/components/container/PageContainer";
import Logo from "@/app/Dashboard/layout/shared/logo/Logo";
import AuthLogin from "../../authForms/AuthLogin";
import Image from "next/image";
import { styled } from "@mui/material/styles";

// Styled components con la nueva paleta de Veltrix Funding
const StyledGrid = styled(Grid)(({ theme }) => ({
  position: "relative",
  "&:before": {
    content: '""',
    background: "#122034",
    backgroundSize: "400% 400%",
    animation: "gradient 20s ease infinite",
    position: "absolute",
    height: "100%",
    width: "100%",
    zIndex: 1,
  },
  "&:after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(ellipse at center, 
      transparent 0%, 
      rgba(18, 32, 52, 0.05) 100%)`,
    zIndex: 2,
  },
  "@keyframes gradient": {
    "0%": {
      backgroundPosition: "0% 50%",
    },
    "50%": {
      backgroundPosition: "100% 50%",
    },
    "100%": {
      backgroundPosition: "0% 50%",
    },
  },
}));

const ImageContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 3,
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "#122034",
    zIndex: 1,
  },
}));

const LoginContainer = styled(Box)(({ theme }) => ({
  background: "#122034",
  borderRadius: "24px 0 0 24px",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "#122034",
    borderRadius: "24px 0 0 24px",
    zIndex: 0,
  },
  [theme.breakpoints.down("lg")]: {
    borderRadius: "24px 24px 0 0",
    "&::before": {
      borderRadius: "24px 24px 0 0",
    },
  },
  [theme.breakpoints.down("sm")]: {
    borderRadius: 0,
    "&::before": {
      borderRadius: 0,
    },
  },
}));

const WelcomeText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #04cc5a)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  marginBottom: theme.spacing(1),
  textAlign: "center",
  fontSize: "2.5rem",
  height: "3rem",
  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
  },
}));

const BrandText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  textAlign: "center",
  marginBottom: theme.spacing(3),
  opacity: 0.9,
}));

export default function Login() {
  return (
    <PageContainer
      title="Veltrix Funding - Iniciar Sesión"
      description="Accede a tu panel de control de Veltrix Funding"
    >
      <Grid
        container
        spacing={0}
        sx={{
          height: "100vh",
          background: "#122034",
        }}
      >
        <StyledGrid item xs={12} sm={12} lg={7} xl={8}>
          <ImageContainer>
            <Box
              sx={{
                display: {
                  xs: "none",
                  lg: "flex",
                },
                alignItems: "center",
                justifyContent: "center",
                height: "100vh",
                position: "relative",
                zIndex: 2,
              }}
            >
              <Image
                src="/veltrix/Inicio.svg"
                alt="Veltrix Funding - Panel de Control"
                width={900}
                height={900}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                priority
              />
              {/* Logo overlay */}
              <Box
                sx={{
                  position: "absolute",
                  top: 32,
                  left: 32,
                  zIndex: 3,
                  background: "rgba(18, 32, 52, 0.95)",
                  borderRadius: 2,
                  padding: 2,
                  backdropFilter: "blur(10px)",
                }}
              >
                <Logo />
              </Box>
            </Box>
          </ImageContainer>
        </StyledGrid>

        <Grid item xs={12} sm={12} lg={5} xl={4} sx={{ position: "relative" }}>
          <LoginContainer>
            <Box
              p={4}
              sx={{
                position: "relative",
                zIndex: 1,
                width: "100%",
                maxWidth: 400,
              }}
            >
              {/* Logo para móvil */}
              <Box
                sx={{
                  display: {
                    xs: "flex",
                    lg: "none",
                  },
                  justifyContent: "center",
                  mb: 3,
                }}
              >
                <Logo />
              </Box>

              <WelcomeText variant="h3">Bienvenido</WelcomeText>
              <BrandText variant="h6">A Veltrix Funding</BrandText>

              <AuthLogin
                title=""
                subtext={
                  <Typography
                    variant="body1"
                    color="#ffffff"
                    mb={3}
                    textAlign="center"
                    sx={{ opacity: 0.8 }}
                  >
                    Accede a tu panel de control
                  </Typography>
                }
                subtitle={
                  <Stack
                    direction="row"
                    spacing={1}
                    mt={3}
                    justifyContent="center"
                  >
                    <Typography
                      color="#ffffff"
                      variant="body2"
                      sx={{ opacity: 0.7 }}
                    >
                      ¿Nuevo en VeltrixFunding?
                    </Typography>
                    <Typography
                      component={Link}
                      href="/auth/auth1/register"
                      fontWeight="600"
                      sx={{
                        textDecoration: "none",
                        color: "#07ff72",
                        transition: "color 0.3s ease",
                        "&:hover": {
                          color: "#04cc5a",
                        },
                      }}
                    >
                      Crea una cuenta
                    </Typography>
                  </Stack>
                }
              />
            </Box>
          </LoginContainer>
        </Grid>
      </Grid>
    </PageContainer>
  );
}
