"use client";
import { useEffect, useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Link,
  LinearProgress,
  InputAdornment,
  IconButton,
  Fade,
  Zoom,
  CircularProgress,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  Lock,
  CheckCircle,
  Cancel,
  Security,
} from "@mui/icons-material";

import { useParams, useRouter } from "next/navigation";

import {
  resetAdminPasswordController,
  verifyPasswordController,
} from "@/controllers/users.controller";

import Swal from "sweetalert2";

const ResetPassword = () => {
  const searchParams = useParams();
  const code = searchParams.code;

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [statusVerify, setStatusVerify] = useState(undefined);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordStrength, setPasswordStrength] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const router = useRouter();

  // 🔥 Fuerza de contraseña adaptada al estilo Veltrix
  const calculatePasswordStrength = (pwd) => {
    let strength = 0;
    if (pwd.length >= 8) strength += 25;
    if (pwd.match(/[a-z]+/)) strength += 25;
    if (pwd.match(/[A-Z]+/)) strength += 25;
    if (pwd.match(/[0-9]+/)) strength += 25;
    return strength;
  };

  const getStrengthColor = (strength) => {
    if (strength < 50) return "#ff4d4d"; // rojo suave
    if (strength < 75) return "#ffcc00";
    return "#07ff72"; // neon Veltrix
  };

  const getStrengthText = (strength) => {
    if (strength < 25) return "Muy débil";
    if (strength < 50) return "Débil";
    if (strength < 75) return "Moderada";
    return "Fuerte";
  };

  // 🔥 Restablecer Contraseña
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");
    setIsSubmitting(true);

    // Validaciones
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      setIsSubmitting(false);
      return;
    }

    if (password.length < 8) {
      setError("La contraseña debe tener mínimo 8 caracteres.");
      setIsSubmitting(false);
      return;
    }

    const dataResult = separateString(code);

    const result = await resetAdminPasswordController({
      user: dataResult.userid,
      password,
      cnfPassword: confirmPassword,
    });

    if (result.status) {
      Swal.fire({
        text: "¡Contraseña actualizada con éxito!",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
        width: 300,
      }).then(() => router.replace("/auth/auth1/login"));
    } else {
      Swal.fire({
        text: "No fue posible restablecer la contraseña. Intenta nuevamente.",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
        width: 300,
      });
    }

    setIsSubmitting(false);
  };

  function separateString(input) {
    const verificationCode = input.slice(-10);
    const userid = input.slice(0, -10);
    return { userid, verificationCode };
  }

  const verifyPassword = async () => {
    const data = separateString(code);
    const result = await verifyPasswordController(data);
    setStatusVerify(result.status);
    setTimeout(() => setShowContent(true), 300);
  };

  useEffect(() => {
    if (code) verifyPassword();
  }, [code]);

  useEffect(() => {
    setPasswordStrength(calculatePasswordStrength(password));
  }, [password]);

  return (
    <Container
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        backgroundColor: "#122034",
        backgroundImage:
          "radial-gradient(circle at 30% 70%, rgba(7,255,114,0.1) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(7,255,114,0.1) 0%, transparent 50%)",
      }}
    >
      {/* =========================================
        🔥 ESTADO CUANDO EL CÓDIGO ES VÁLIDO
      ========================================== */}
      {statusVerify ? (
        <Fade in={showContent} timeout={800}>
          <Box
            sx={{
              maxWidth: 480,
              width: "100%",
              padding: 4,
              backgroundColor: "#16273d",
              border: "2px solid #07ff72",
              borderRadius: 4,
              boxShadow: "0 20px 40px rgba(7,255,114,0.25)",
              position: "relative",
              overflow: "hidden",

              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(135deg, rgba(7,255,114,0.05), rgba(38,38,39,0.15))",
                borderRadius: 4,
              },
            }}
          >
            <Zoom in={showContent} timeout={1000}>
              <Box sx={{ textAlign: "center", mb: 4 }}>
                <Security
                  sx={{
                    fontSize: 60,
                    color: "#07ff72",
                    mb: 2,
                    filter: "drop-shadow(0 4px 8px rgba(7,255,114,0.4))",
                  }}
                />

                <Typography
                  variant="h4"
                  sx={{
                    color: "#ffffff",
                    fontWeight: 700,
                    textShadow: "0 2px 4px rgba(0,0,0,0.3)",
                  }}
                >
                  Restablecer Contraseña
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.85)",
                    mt: 1,
                  }}
                >
                  Crea una nueva contraseña segura para continuar.
                </Typography>
              </Box>
            </Zoom>

            {/* ALERTAS */}
            {error && (
              <Alert
                severity="error"
                sx={{
                  mb: 2,
                  backgroundColor: "rgba(255,77,77,0.12)",
                  border: "1px solid #ff4d4d",
                  color: "#ffffff",
                  "& .MuiAlert-icon": { color: "#ff4d4d" },
                }}
              >
                {error}
              </Alert>
            )}

            {successMessage && (
              <Alert
                severity="success"
                sx={{
                  mb: 2,
                  backgroundColor: "rgba(7,255,114,0.12)",
                  border: "1px solid #07ff72",
                  color: "#ffffff",
                  "& .MuiAlert-icon": { color: "#07ff72" },
                }}
              >
                {successMessage}
              </Alert>
            )}

            {/* FORMULARIO */}
            <form onSubmit={handleSubmit}>
              {/* CAMPO contraseña */}
              <TextField
                label="Nueva Contraseña"
                type={showPassword ? "text" : "password"}
                fullWidth
                margin="normal"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: "#07ff72" }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        sx={{ color: "#07ff72" }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "rgba(255,255,255,0.05)",
                    "& fieldset": {
                      borderColor: "#07ff72",
                    },
                    "&:hover fieldset": {
                      borderColor: "#25ffa1",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#07ff72",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root": {
                    color: "#ffffff",
                    "&.Mui-focused": { color: "#07ff72" },
                  },
                  "& .MuiOutlinedInput-input": { color: "#ffffff" },
                }}
              />

              {/* FUERZA DE CONTRASEÑA */}
              {password && (
                <Box sx={{ mt: 1, mb: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Typography
                      variant="caption"
                      sx={{ color: "#ffffff", minWidth: 80 }}
                    >
                      Seguridad: {getStrengthText(passwordStrength)}
                    </Typography>

                    <LinearProgress
                      variant="determinate"
                      value={passwordStrength}
                      sx={{
                        flex: 1,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: "rgba(255,255,255,0.1)",
                        "& .MuiLinearProgress-bar": {
                          backgroundColor: getStrengthColor(passwordStrength),
                          borderRadius: 3,
                        },
                      }}
                    />
                  </Box>
                </Box>
              )}

              {/* CAMPO confirmar contraseña */}
              <TextField
                label="Confirmar Contraseña"
                type={showConfirmPassword ? "text" : "password"}
                fullWidth
                margin="normal"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      {confirmPassword && password === confirmPassword ? (
                        <CheckCircle sx={{ color: "#07ff72" }} />
                      ) : confirmPassword && password !== confirmPassword ? (
                        <Cancel sx={{ color: "#ff4d4d" }} />
                      ) : (
                        <Lock sx={{ color: "#07ff72" }} />
                      )}
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        sx={{ color: "#07ff72" }}
                      >
                        {showConfirmPassword ? (
                          <VisibilityOff />
                        ) : (
                          <Visibility />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "rgba(255,255,255,0.05)",
                    "& fieldset": {
                      borderColor:
                        confirmPassword && password === confirmPassword
                          ? "#07ff72"
                          : confirmPassword && password !== confirmPassword
                          ? "#ff4d4d"
                          : "#07ff72",
                    },
                    "&:hover fieldset": {
                      borderColor: "#25ffa1",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#07ff72",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root": {
                    color: "#ffffff",
                    "&.Mui-focused": { color: "#07ff72" },
                  },
                  "& .MuiOutlinedInput-input": { color: "#ffffff" },
                }}
              />

              {/* BOTÓN ENVIAR */}
              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={
                  isSubmitting ||
                  password !== confirmPassword ||
                  password.length < 8
                }
                sx={{
                  mt: 3,
                  backgroundColor: "#07ff72",
                  color: "#122034",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  py: 1.5,
                  borderRadius: 3,
                  textTransform: "none",
                  boxShadow: "0 6px 20px rgba(7,255,114,0.4)",
                  "&:hover": {
                    backgroundColor: "#25ffa1",
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 25px rgba(7,255,114,0.5)",
                  },
                  "&:disabled": {
                    backgroundColor: "rgba(7,255,114,0.3)",
                    color: "#122034",
                  },
                }}
              >
                {isSubmitting ? (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <CircularProgress size={20} sx={{ color: "#122034" }} />
                    Procesando...
                  </Box>
                ) : (
                  "Restablecer Contraseña"
                )}
              </Button>
            </form>
          </Box>
        </Fade>
      ) : statusVerify === false ? (
        /* =========================================
           ❌ ESTADO CUANDO EL CÓDIGO ES INVÁLIDO
        ========================================== */
        <Fade in={showContent} timeout={800}>
          <Box
            sx={{
              maxWidth: 480,
              width: "100%",
              padding: 4,
              backgroundColor: "#16273d",
              border: "2px solid #ff4d4d",
              borderRadius: 4,
              textAlign: "center",
              boxShadow: "0 20px 40px rgba(255,77,77,0.25)",
            }}
          >
            <Zoom in={showContent} timeout={1000}>
              <Box sx={{ mb: 4 }}>
                <Cancel
                  sx={{
                    fontSize: 80,
                    color: "#ff4d4d",
                    mb: 2,
                    filter: "drop-shadow(0 4px 8px rgba(255,77,77,0.4))",
                  }}
                />

                <Typography
                  variant="h4"
                  sx={{
                    color: "#ffffff",
                    fontWeight: 700,
                    mb: 2,
                  }}
                >
                  Enlace Inválido
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.85)",
                    maxWidth: 400,
                    margin: "0 auto",
                    lineHeight: 1.6,
                  }}
                >
                  El enlace para restablecer tu contraseña no es válido o ha
                  expirado. Solicita uno nuevo para continuar.
                </Typography>
              </Box>
            </Zoom>

            <Button
              href="/auth/auth1/forgot-password"
              variant="contained"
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
              Solicitar Nuevo Enlace
            </Button>
          </Box>
        </Fade>
      ) : (
        // ===================================
        // 🔄 CARGANDO
        // ===================================
        <Box sx={{ textAlign: "center" }}>
          <CircularProgress
            size={60}
            sx={{
              color: "#07ff72",
              filter: "drop-shadow(0 4px 8px rgba(7,255,114,0.4))",
            }}
          />
          <Typography
            sx={{
              color: "#ffffff",
              mt: 2,
              opacity: 0.8,
              animation: "fadeInOut 2s infinite",
            }}
          >
            Validando enlace...
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default ResetPassword;
