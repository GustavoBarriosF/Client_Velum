"use client";
import {
  Box,
  Button,
  Container,
  Typography,
  IconButton,
  Fade,
  Zoom,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import HomeIcon from "@mui/icons-material/Home";
import { useRouter, useParams } from "next/navigation";
import { emailValidationController } from "@/controllers/users.controller";
import { useUser } from "@/hooks/useUser";
import { useEffect, useState } from "react";
import Loading from "@/app/loading";

const EmailValidation = () => {
  const router = useRouter();
  const params = useParams();
  const user = useUser();
  const [statusValidate, setStatusValidate] = useState(undefined);
  const [showContent, setShowContent] = useState(false);
  const code = params.code;

  const handleEmailValidation = async () => {
    const result = await emailValidationController({
      email: user.email,
      verificationCode: code,
    });
    if (result.status) {
      setStatusValidate(result.status);
      setTimeout(() => setShowContent(true), 300);
    }
  };

  const handleGoHome = () => {
    router.push("/");
  };

  useEffect(() => {
    if (user) {
      handleEmailValidation();
    }
  }, [user]);

  return (
    <Box
      justifyContent="center"
      alignItems="center"
      display="flex"
      width="100%"
      height="100vh"
      sx={{
        backgroundColor: "#122034",
        backgroundImage:
          "radial-gradient(circle at 20% 80%, rgba(7,255,114,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(7,255,114,0.06) 0%, transparent 50%)",
      }}
    >
      {statusValidate ? (
        <Fade in={showContent} timeout={800}>
          <Container
            maxWidth="sm"
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "500px",
              textAlign: "center",
              backgroundColor: "#16273d",
              borderRadius: 4,
              border: "2px solid #07ff72",
              boxShadow: "0 20px 40px rgba(7, 255, 114, 0.15)",
              p: 6,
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
                  "linear-gradient(135deg, rgba(7,255,114,0.07) 0%, rgba(38,38,39,0.2) 100%)",
                borderRadius: 4,
              },
            }}
          >
            <Zoom
              in={showContent}
              timeout={1000}
              style={{ transitionDelay: "200ms" }}
            >
              <Box sx={{ mb: 4 }}>
                <CheckCircleIcon
                  sx={{
                    fontSize: 120,
                    color: "#07ff72",
                    filter: "drop-shadow(0 4px 8px rgba(7,255,114,0.4))",
                    animation: "pulse 2s infinite",
                    "@keyframes pulse": {
                      "0%": { transform: "scale(1)" },
                      "50%": { transform: "scale(1.05)" },
                      "100%": { transform: "scale(1)" },
                    },
                  }}
                />
              </Box>
            </Zoom>

            <Fade
              in={showContent}
              timeout={800}
              style={{ transitionDelay: "400ms" }}
            >
              <Typography
                variant="h3"
                gutterBottom
                sx={{
                  color: "#ffffff",
                  fontWeight: 700,
                  mb: 2,
                  textShadow: "0 2px 4px rgba(0,0,0,0.3)",
                }}
              >
                ¡Correo confirmado!
              </Typography>
            </Fade>

            <Fade
              in={showContent}
              timeout={800}
              style={{ transitionDelay: "600ms" }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 4,
                  maxWidth: "400px",
                  lineHeight: 1.6,
                }}
              >
                Tu correo ha sido verificado exitosamente. Ya puedes acceder a
                todas las funcionalidades de tu cuenta.
              </Typography>
            </Fade>

            <Fade
              in={showContent}
              timeout={800}
              style={{ transitionDelay: "800ms" }}
            >
              <Box mt={2}>
                <Button
                  variant="contained"
                  startIcon={<HomeIcon />}
                  onClick={handleGoHome}
                  sx={{
                    backgroundColor: "#07ff72",
                    color: "#122034",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    textTransform: "none",
                    boxShadow: "0 6px 20px rgba(7,255,114,0.4)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "#25ffa1",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 25px rgba(7,255,114,0.5)",
                    },
                  }}
                >
                  Volver al inicio
                </Button>
              </Box>
            </Fade>
          </Container>
        </Fade>
      ) : statusValidate === false ? (
        <Fade in={showContent} timeout={800}>
          <Container
            maxWidth="sm"
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "500px",
              textAlign: "center",
              backgroundColor: "#16273d",
              borderRadius: 4,
              border: "2px solid #ff4d4d",
              boxShadow: "0 20px 40px rgba(255,77,77,0.2)",
              p: 6,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Zoom
              in={showContent}
              timeout={1000}
              style={{ transitionDelay: "200ms" }}
            >
              <Box sx={{ mb: 4 }}>
                <ErrorIcon
                  sx={{
                    fontSize: 120,
                    color: "#ff4d4d",
                    filter: "drop-shadow(0 4px 8px rgba(255,77,77,0.4))",
                    animation: "shake 0.5s ease-in-out",
                    "@keyframes shake": {
                      "0%,100%": { transform: "translateX(0)" },
                      "25%": { transform: "translateX(-5px)" },
                      "75%": { transform: "translateX(5px)" },
                    },
                  }}
                />
              </Box>
            </Zoom>

            <Fade
              in={showContent}
              timeout={800}
              style={{ transitionDelay: "400ms" }}
            >
              <Typography
                variant="h3"
                gutterBottom
                sx={{
                  color: "#ffffff",
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                Error de validación
              </Typography>
            </Fade>

            <Fade
              in={showContent}
              timeout={800}
              style={{ transitionDelay: "600ms" }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mb: 4,
                  maxWidth: "400px",
                  lineHeight: 1.6,
                }}
              >
                El enlace no es válido o el código ha expirado. Solicita un
                nuevo enlace de verificación. Si no has iniciado sesión, accede
                a tu cuenta e inténtalo nuevamente.
              </Typography>
            </Fade>

            <Fade
              in={showContent}
              timeout={800}
              style={{ transitionDelay: "800ms" }}
            >
              <Button
                variant="contained"
                startIcon={<HomeIcon />}
                onClick={handleGoHome}
                sx={{
                  backgroundColor: "#07ff72",
                  color: "#122034",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  px: 4,
                  py: 1.5,
                  borderRadius: 3,
                  textTransform: "none",
                  boxShadow: "0 6px 20px rgba(7,255,114,0.4)",
                  "&:hover": {
                    backgroundColor: "#25ffa1",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Volver al inicio
              </Button>
            </Fade>
          </Container>
        </Fade>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
          }}
        >
          <Loading />
          <Typography
            variant="h6"
            sx={{
              color: "#ffffff",
              opacity: 0.8,
              animation: "fadeInOut 2s infinite",
              "@keyframes fadeInOut": {
                "0%,100%": { opacity: 0.8 },
                "50%": { opacity: 0.4 },
              },
            }}
          >
            Verificando tu código...
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default EmailValidation;
