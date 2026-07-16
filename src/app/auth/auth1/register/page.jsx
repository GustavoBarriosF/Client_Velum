"use client";
import Link from "next/link";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import PageContainer from "@/app/components/container/PageContainer";
import Logo from "@/app/Dashboard/layout/shared/logo/Logo";
import { styled } from "@mui/material/styles";
import AuthRegister from "../../authForms/AuthRegister";
import Image from "next/image";

// Styled Grid con paleta de Veltrix Funding
const StyledGrid = styled(Grid)(({ theme }) => ({
  position: "relative",
  "&:before": {
    content: '""',
    background: `linear-gradient(135deg, 
      rgba(7, 255, 114, 0.08) 0%, 
      rgba(18, 32, 52, 0.12) 50%, 
      rgba(7, 255, 114, 0.08) 100%)`,
    backgroundSize: "400% 400%",
    animation: "gradient 20s ease infinite",
    position: "absolute",
    height: "100%",
    width: "100%",
    opacity: "0.5",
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

export default function Register() {
  return (
    <PageContainer
      title="Veltrix Funding - Registro"
      description="Crea tu cuenta en Veltrix Funding"
    >
      <Grid
        container
        spacing={0}
        justifyContent="center"
        sx={{
          overflow: "hidden",
          background: "linear-gradient(135deg, #262627 0%, #122034 100%)",
          minHeight: "100vh",
        }}
      >
        <StyledGrid item xs={12} sm={12} lg={7} xl={8}>
          <Box position="relative">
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
                src="/veltrix/Registro.svg"
                alt="Veltrix Funding - Registro"
                width={900}
                height={900}
                style={{
                  width: "100vw",
                  height: "100vh",
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "cover",
                }}
                priority
              />
              <Box
                sx={{
                  position: "absolute",
                  top: 32,
                  left: 32,
                  zIndex: 3,
                  borderRadius: 2,
                  padding: 2,
                }}
              >
                <Logo />
              </Box>
            </Box>
          </Box>
        </StyledGrid>

        <Grid
          item
          xs={12}
          sm={12}
          lg={5}
          xl={4}
          display="flex"
          justifyContent={{ xs: "center", sm: "flex-start" }}
          alignItems={{ xs: "center", sm: "flex-start" }}
          sx={{
            height: { xs: "auto", sm: "100vh" },
            overflowY: "auto",
            background: "#122034",
          }}
        >
          <Box p={4}>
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

            <AuthRegister
              title="Bienvenido a Veltrix Funding"
              subtext={
                <Typography
                  variant="subtitle1"
                  color="#ffffff"
                  mb={1}
                  sx={{ opacity: 0.8 }}
                >
                  Su Panel de Control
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
                    variant="h6"
                    fontWeight="400"
                    sx={{ opacity: 0.7 }}
                  >
                    ¿Ya tienes una cuenta?
                  </Typography>
                  <Typography
                    component={Link}
                    href="/auth/auth1/login"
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
                    Iniciar Sesión
                  </Typography>
                </Stack>
              }
            />
          </Box>
        </Grid>
      </Grid>
    </PageContainer>
  );
}
