"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { Fade, Zoom, Slide } from "@mui/material";
import { Home, ArrowBack } from "@mui/icons-material";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const Error = () => {
  const [showContent, setShowContent] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      display="flex"
      flexDirection="column"
      height="100vh"
      textAlign="center"
      justifyContent="center"
      sx={{
        // Fondo principal adaptado a la nueva paleta
        backgroundColor: "#122034",
        backgroundImage: `
          radial-gradient(circle at 20% 80%, rgba(7, 255, 114, 0.12) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(7, 255, 114, 0.08) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(7, 255, 114, 0.05) 0%, transparent 50%)
        `,
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(135deg, rgba(18, 32, 52, 0.6) 0%, rgba(38, 38, 39, 0.6) 100%)",
        },
      }}
    >
      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
        {/* Imagen con animación */}
        <Zoom
          in={showContent && imageLoaded}
          timeout={1000}
          style={{ transitionDelay: "200ms" }}
        >
          <Box
            sx={{
              mb: 4,
              position: "relative",
              animation: showContent ? "float 6s ease-in-out infinite" : "none",
              "@keyframes float": {
                "0%, 100%": { transform: "translateY(0px)" },
                "50%": { transform: "translateY(-20px)" },
              },
            }}
          >
            <Image
              src={"/images/logos/logoVerticalDorado.svg"}
              alt="404 Error"
              width={200}
              height={200}
              style={{
                width: "100%",
                maxWidth: "400px",
                maxHeight: "400px",
                filter: "brightness(1.1) contrast(1.05)",
                dropShadow: "0 10px 30px rgba(7, 255, 114, 0.25)",
              }}
              onLoad={() => setImageLoaded(true)}
            />

            {/* Efecto de brillo sutil con el color secundario */}
            <Box
              sx={{
                position: "absolute",
                top: "20%",
                left: "20%",
                width: "60%",
                height: "60%",
                background:
                  "radial-gradient(circle, rgba(7, 255, 114, 0.15) 0%, transparent 70%)",
                animation: "pulse 4s ease-in-out infinite",
                "@keyframes pulse": {
                  "0%, 100%": { opacity: 0.3 },
                  "50%": { opacity: 0.7 },
                },
              }}
            />
          </Box>
        </Zoom>

        {/* Título principal */}
        <Slide
          direction="up"
          in={showContent}
          timeout={800}
          style={{
            transitionDelay: "400ms",
            height: 80,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography
            align="center"
            variant="h3"
            sx={{
              mb: 3,
              color: "#ffffff",
              fontWeight: 800,
              fontSize: { xs: "3rem", md: "4rem" },
              textShadow: "0 4px 8px rgba(0,0,0,0.5)",
              background:
                "linear-gradient(135deg, #ffffff 0%, #07ff72 50%, #ffffff 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer 3s ease-in-out infinite",
              "@keyframes shimmer": {
                "0%": { backgroundPosition: "0% 50%" },
                "50%": { backgroundPosition: "100% 50%" },
                "100%": { backgroundPosition: "0% 50%" },
              },
              backgroundSize: "200% 200%",
            }}
          >
            ¡Oops!
          </Typography>
        </Slide>

        {/* Código de error */}
        <Fade
          in={showContent}
          timeout={800}
          style={{ transitionDelay: "600ms" }}
        >
          <Typography
            align="center"
            variant="h2"
            sx={{
              mb: 2,
              color: "#07ff72",
              fontWeight: 700,
              fontSize: { xs: "2rem", md: "3rem" },
              textShadow: "0 2px 4px rgba(7, 255, 114, 0.4)",
              letterSpacing: "0.1em",
            }}
          >
            404
          </Typography>
        </Fade>

        {/* Mensaje descriptivo */}
        <Fade
          in={showContent}
          timeout={800}
          style={{ transitionDelay: "800ms" }}
        >
          <Typography
            align="center"
            variant="h5"
            sx={{
              mb: 5,
              color: "#ffffff",
              opacity: 0.9,
              maxWidth: "600px",
              margin: "0 auto 2rem auto",
              lineHeight: 1.6,
              fontSize: { xs: "1.2rem", md: "1.5rem" },
            }}
          >
            La página que buscas no pudo ser encontrada. Puede que haya sido
            movida o eliminada.
          </Typography>
        </Fade>

        {/* Botones de acción */}
        <Slide
          direction="up"
          in={showContent}
          timeout={800}
          style={{ transitionDelay: "1000ms" }}
        >
          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {/* Botón principal - Ir al inicio */}
            <Button
              variant="contained"
              component={Link}
              href="/"
              startIcon={<Home />}
              sx={{
                backgroundColor: "#07ff72",
                color: "#122034",
                fontSize: "1.1rem",
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: 3,
                textTransform: "none",
                boxShadow: "0 8px 25px rgba(7, 255, 114, 0.4)",
                transition: "all 0.3s ease",
                position: "relative",
                overflow: "hidden",
                "&:hover": {
                  backgroundColor: "#05cc5b",
                  transform: "translateY(-3px)",
                  boxShadow: "0 12px 30px rgba(7, 255, 114, 0.55)",
                },
                "&:active": {
                  transform: "translateY(-1px)",
                },
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: "-100%",
                  width: "100%",
                  height: "100%",
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                  transition: "left 0.5s ease",
                },
                "&:hover::before": {
                  left: "100%",
                },
              }}
            >
              Volver al inicio
            </Button>

            {/* Botón secundario - Ir atrás */}
            <Button
              variant="outlined"
              startIcon={<ArrowBack />}
              onClick={() => window.history.back()}
              sx={{
                borderColor: "#07ff72",
                color: "#ffffff",
                fontSize: "1.1rem",
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: 3,
                textTransform: "none",
                borderWidth: 2,
                transition: "all 0.3s ease",
                "&:hover": {
                  borderColor: "#07ff72",
                  backgroundColor: "rgba(7, 255, 114, 0.08)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 20px rgba(7, 255, 114, 0.35)",
                },
              }}
            >
              Ir atrás
            </Button>
          </Box>
        </Slide>

        {/* Mensaje adicional */}
        <Fade
          in={showContent}
          timeout={800}
          style={{ transitionDelay: "1200ms" }}
        >
          <Typography
            align="center"
            variant="body2"
            sx={{
              mt: 4,
              color: "#ffffff",
              opacity: 0.6,
              fontSize: "0.9rem",
            }}
          >
            Si crees que esto es un error, por favor contacta al soporte
            técnico.
          </Typography>
        </Fade>
      </Container>

      {/* Partículas flotantes decorativas */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
          "&::before": {
            content: '""',
            position: "absolute",
            top: "10%",
            left: "10%",
            width: "4px",
            height: "4px",
            backgroundColor: "#07ff72",
            borderRadius: "50%",
            animation: "float1 4s ease-in-out infinite",
            "@keyframes float1": {
              "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
              "33%": { transform: "translateY(-10px) translateX(5px)" },
              "66%": { transform: "translateY(5px) translateX(-3px)" },
            },
          },
          "&::after": {
            content: '""',
            position: "absolute",
            top: "70%",
            right: "15%",
            width: "6px",
            height: "6px",
            backgroundColor: "#07ff72",
            borderRadius: "50%",
            animation: "float2 5s ease-in-out infinite",
            "@keyframes float2": {
              "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
              "50%": { transform: "translateY(-15px) translateX(-8px)" },
            },
          },
        }}
      />
    </Box>
  );
};

export default Error;
