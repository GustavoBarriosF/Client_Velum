"use client";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Logo from "@/app/Dashboard/layout/shared/logo/Logo";
import PageContainer from "@/app/components/container/PageContainer";
import AuthForgotPassword from "../../authForms/AuthForgotPassword";
import Image from "next/image";

export default function ForgotPassword() {
  return (
    <PageContainer
      title="Olvidaste tu contraseña"
      description="this is Sample page"
    >
      <Grid
        container
        justifyContent="center"
        spacing={0}
        sx={{
          height: "100vh",
          backgroundColor: "#0b0f19", // Fondo oscuro base
        }}
      >
        <Grid
          item
          xs={12}
          sm={12}
          lg={7}
          xl={8}
          sx={{
            position: "relative",
            backgroundColor: "#0b0f19", // Fondo oscuro
            "&:before": {
              content: '""',
              background:
                "radial-gradient(circle at 30% 50%, rgba(7, 255, 114, 0.15) 0%, rgba(42, 136, 146, 0.08) 35%, rgba(18, 32, 52, 0) 70%)",
              backgroundSize: "100% 100%",
              position: "absolute",
              height: "100%",
              width: "100%",
              opacity: "1",
              zIndex: 1,
            },
          }}
        >
          <Box position="relative" sx={{ zIndex: 2 }}>
            {/* <Box px={3}>
              <Logo />
            </Box> */}
            <Box
              alignItems="flex-end"
              justifyContent="flex-end"
              sx={{
                display: {
                  xs: "none",
                  lg: "flex",
                },
              }}
            >
              <Image
                src="/veltrix/Inicio.svg"
                alt="bg"
                width={900}
                height={900}
                style={{
                  width: "100vw",
                  height: "100vh",
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "cover",
                  opacity: 0.6,
                }}
              />
            </Box>
          </Box>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          lg={5}
          xl={4}
          display="flex"
          justifyContent="center"
          alignItems="center"
          sx={{
            backgroundColor: "#111827", // Fondo del panel derecho
          }}
        >
          <Box p={4} sx={{ width: "100%", maxWidth: "500px" }}>
            <Typography variant="h4" fontWeight="700" color="#ffffff">
              ¿Olvidaste tu contraseña?
            </Typography>

            <Typography
              color="rgba(255,255,255,0.7)"
              variant="subtitle2"
              fontWeight="400"
              mt={2}
            >
              Por favor ingrese la dirección de correo electrónico asociada con
              su cuenta y nosotros le enviaremos por correo electrónico un
              enlace para restablecer su contraseña.
            </Typography>
            <AuthForgotPassword />
          </Box>
        </Grid>
      </Grid>
    </PageContainer>
  );
}
