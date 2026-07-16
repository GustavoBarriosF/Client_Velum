"use client";
import PageContainer from "@/app/components/container/PageContainer";
import Logo from "@/app/Dashboard/layout/shared/logo/Logo";
import Image from "next/image";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useRouter } from "next/navigation";

export default function ForeignRegistration() {
  const router = useRouter();
  return (
    <PageContainer title="Login Page" description="this is Sample page">
      <Grid
        container
        spacing={0}
        justifyContent="center"
        sx={{ height: "100vh" }}
      >
        <Grid
          item
          xs={12}
          sm={12}
          lg={7}
          xl={8}
          sx={{
            position: "relative",
            "&:before": {
              content: '""',
              background: "radial-gradient(#d2f1df, #d3d7fa, #bad8f4)",
              backgroundSize: "400% 400%",
              animation: "gradient 15s ease infinite",
              position: "absolute",
              height: "100%",
              width: "100%",
              opacity: "0.3",
            },
          }}
        >
          <Box position="relative">
            <Box px={3}>
              <Logo />
            </Box>
            <Box
              alignItems="center"
              justifyContent="center"
              height={"calc(100vh - 75px)"}
              sx={{
                display: {
                  xs: "none",
                  lg: "flex",
                },
              }}
            >
              <Image
                src="/Kingsfunded/BannerInicio.svg"
                alt="bg"
                width={700}
                height={700}
                style={{
                  width: "100%",
                  maxWidth: "700px",
                  maxHeight: "700px",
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
        >
          <Box p={4}>
            <Container
              maxWidth="md"
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100vh",
                textAlign: "center",
              }}
            >
              {/* Logo */}
              <img
                src="/svg/estatua-de-la-libertad.svg"
                alt="Logo Empresa"
                style={{ width: "150px", marginBottom: "20px" }}
              />

              {/* Mensaje de error */}
              <Typography variant="h2" gutterBottom>
                No es posible completar su registro
              </Typography>

              <Typography
                variant="body1"
                color="textSecondary"
                sx={{ marginBottom: "20px", marginTop: "20px" }}
              >
                Gracias por su interés en Veltrix Funding! Como usted es
                ciudadano de los EE. UU., no podemos continuar con su registro.
              </Typography>

              {/* Botón de Acceso */}
              <Stack direction="row" spacing={2} mt={4}>
                <Button
                  variant="outlined"
                  color="primary"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => {
                    router.push("/auth/auth1/login");
                  }}
                >
                  Iniciar Sesion
                </Button>
              </Stack>
            </Container>
          </Box>
        </Grid>
      </Grid>
    </PageContainer>
  );
}
