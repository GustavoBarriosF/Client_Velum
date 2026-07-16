import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Link from "next/link";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import InputAdornment from "@mui/material/InputAdornment";
import Box from "@mui/material/Box";

import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
import CustomFormLabel from "@/app/components/forms/theme-elements/CustomFormLabel";
import { useState } from "react";
import { resetPasswordController } from "@/controllers/users.controller";
import Swal from "sweetalert2";

// Iconos
import EmailIcon from "@mui/icons-material/Email";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";

// Colores directamente definidos para evitar problemas de importación
const COLORS = {
  primary: "#07ff72",
  primary_light: "#b5ffd5",
  primary_dark: "#048039",
  secondary: "#2a8892",
  black: "#122034",
  red: "#ff4757",
};

// Styled components con tema oscuro usando la paleta oficial de Veltrix Funding
const StyledPrimaryButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primary_dark} 100%)`,
  color: COLORS.black,
  fontWeight: 600,
  fontSize: "1rem",
  textTransform: "none",
  borderRadius: 12,
  padding: "14px 28px",
  boxShadow: `0 4px 20px rgba(7, 255, 114, 0.3)`,
  border: "none",
  transition: "all 0.3s ease",
  "&:hover": {
    background: `linear-gradient(135deg, ${COLORS.primary_dark} 0%, ${COLORS.primary} 100%)`,
    boxShadow: `0 6px 25px rgba(7, 255, 114, 0.4)`,
    transform: "translateY(-2px)",
  },
  "&:active": {
    transform: "translateY(0)",
  },
  "&:disabled": {
    background: `rgba(7, 255, 114, 0.3)`,
    color: `rgba(18, 32, 52, 0.5)`,
    boxShadow: "none",
  },
}));

const StyledSecondaryButton = styled(Button)(({ theme }) => ({
  color: COLORS.primary,
  fontWeight: 500,
  fontSize: "0.95rem",
  textTransform: "none",
  borderRadius: 12,
  padding: "12px 24px",
  border: `2px solid rgba(7, 255, 114, 0.25)`,
  backgroundColor: "transparent",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: `rgba(7, 255, 114, 0.1)`,
    borderColor: COLORS.primary,
    transform: "translateY(-1px)",
  },
  "&:active": {
    transform: "translateY(0)",
  },
}));

const StyledTextField = styled(CustomTextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 12,
    transition: "all 0.3s ease",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    color: "#ffffff",
    "& fieldset": {
      borderColor: `rgba(7, 255, 114, 0.4)`,
    },
    "&:hover fieldset": {
      borderColor: COLORS.primary,
    },
    "&.Mui-focused fieldset": {
      borderColor: COLORS.primary,
      borderWidth: 2,
    },
    "&.Mui-error fieldset": {
      borderColor: COLORS.red,
    },
    "& input": {
      color: "#ffffff",
    },
    "& input::placeholder": {
      color: "rgba(255, 255, 255, 0.6)",
    },
  },
  "& .MuiInputLabel-root": {
    color: "#ffffff",
    fontWeight: 500,
    "&.Mui-focused": {
      color: COLORS.primary,
    },
    "&.Mui-error": {
      color: COLORS.red,
    },
  },
  "& .MuiFormHelperText-root": {
    marginLeft: 0,
    marginTop: theme.spacing(1),
    fontSize: "0.875rem",
    color: "#ffffff",
    opacity: 0.8,
    "&.Mui-error": {
      color: COLORS.red,
      opacity: 1,
    },
  },
}));

const StyledFormLabel = styled(CustomFormLabel)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  marginBottom: theme.spacing(1),
  fontSize: "1rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const SuccessMessage = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: "12px",
  background: `rgba(7, 255, 114, 0.15)`,
  border: `1px solid rgba(7, 255, 114, 0.3)`,
  marginBottom: theme.spacing(2),
  textAlign: "center",
}));

const StepsContainer = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(3),
  padding: theme.spacing(2),
  background: `rgba(7, 255, 114, 0.08)`,
  borderRadius: "12px",
  border: `1px solid rgba(7, 255, 114, 0.2)`,
}));

const StepItem = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(1),
  "&:last-child": {
    marginBottom: 0,
  },
}));

const StepNumber = styled(Box)(({ theme }) => ({
  minWidth: "24px",
  height: "24px",
  borderRadius: "50%",
  background: COLORS.primary,
  color: COLORS.black,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "0.75rem",
  fontWeight: 600,
  marginTop: "2px",
}));

// Configuración personalizada para SweetAlert2 con tema oscuro
const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-dark",
    title: "custom-swal-title-dark",
    content: "custom-swal-content-dark",
    confirmButton: "custom-swal-confirm-dark",
  },
  buttonsStyling: false,
};

// Inyectar estilos CSS personalizados para SweetAlert2 con tema oscuro
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    .custom-swal-popup-dark {
      border-radius: 16px !important;
      font-family: inherit !important;
      background: ${COLORS.black} !important;
      border: 1px solid rgba(7, 255, 114, 0.3) !important;
    }
    .custom-swal-title-dark {
      color: #ffffff !important;
      font-weight: 600 !important;
    }
    .custom-swal-content-dark {
      color: #ffffff !important;
    }
    .custom-swal-confirm-dark {
      background: linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primary_dark} 100%) !important;
      color: ${COLORS.black} !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
      margin: 0 8px !important;
    }
  `;
  document.head.appendChild(style);
}

export default function AuthForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const showSwalSuccess = (message) => {
    Swal.fire({
      ...swalConfig,
      title: "¡Correo Enviado!",
      text: message,
      color: "#ffffff",
      icon: "success",
      confirmButtonText: "Entendido",
      width: 450,
    });
  };

  const showSwalError = (message) => {
    Swal.fire({
      ...swalConfig,
      title: "Error",
      text: message,
      color: "#ffffff",
      icon: "error",
      confirmButtonText: "Intentar de nuevo",
      width: 400,
    });
  };

  const handleSubmit = async () => {
    if (!email.trim()) {
      setError("Por favor, ingresa tu dirección de correo electrónico.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Por favor, introduce un correo electrónico válido.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const result = await resetPasswordController({ email });

      if (result.status) {
        setIsSuccess(true);
        showSwalSuccess(
          "Se envió un correo electrónico con un enlace para restablecer tu contraseña. Revisa tu bandeja de entrada y spam."
        );
      } else {
        throw new Error(result.message || "Error al enviar el correo");
      }
    } catch (err) {
      showSwalError(
        "No se pudo enviar el correo de recuperación. Verifica que el email esté registrado e intenta nuevamente."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSubmit();
    }
  };

  if (isSuccess) {
    return (
      <Stack spacing={3}>
        <SuccessMessage>
          <Typography
            variant="h6"
            color={COLORS.primary}
            fontWeight={600}
            mb={1}
          >
            ✅ ¡Correo Enviado!
          </Typography>
          <Typography
            variant="body2"
            color={COLORS.primary_light}
            lineHeight={1.6}
          >
            Revisa tu bandeja de entrada y sigue las instrucciones para
            restablecer tu contraseña.
          </Typography>
        </SuccessMessage>

        <StepsContainer>
          <Typography
            variant="subtitle2"
            color="#ffffff"
            fontWeight={600}
            mb={2}
          >
            Próximos pasos:
          </Typography>

          <StepItem>
            <StepNumber>1</StepNumber>
            <Typography variant="body2" color="#ffffff" sx={{ opacity: 0.9 }}>
              Revisa tu bandeja de entrada (y carpeta de spam)
            </Typography>
          </StepItem>

          <StepItem>
            <StepNumber>2</StepNumber>
            <Typography variant="body2" color="#ffffff" sx={{ opacity: 0.9 }}>
              Haz clic en el enlace de restablecimiento
            </Typography>
          </StepItem>

          <StepItem>
            <StepNumber>3</StepNumber>
            <Typography variant="body2" color="#ffffff" sx={{ opacity: 0.9 }}>
              Crea una nueva contraseña segura
            </Typography>
          </StepItem>
        </StepsContainer>

        <StyledSecondaryButton
          size="large"
          fullWidth
          component={Link}
          href="/auth/auth1/login"
          startIcon={<ArrowBackIcon />}
        >
          Volver a Iniciar Sesión
        </StyledSecondaryButton>
      </Stack>
    );
  }

  return (
    <Stack spacing={3} mt={2}>
      <Box>
        <StyledFormLabel htmlFor="reset-email">
          <EmailIcon sx={{ color: COLORS.primary, fontSize: "1.2rem" }} />
          Dirección de Correo Electrónico
        </StyledFormLabel>
        <StyledTextField
          id="reset-email"
          placeholder="ejemplo@correo.com"
          variant="outlined"
          fullWidth
          type="email"
          error={!!error}
          helperText={error}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value.toLowerCase().trim());
            if (error) setError(""); // Limpiar error al escribir
          }}
          onKeyPress={handleKeyPress}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailIcon
                  sx={{ color: error ? COLORS.red : COLORS.primary }}
                />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <StyledPrimaryButton
        variant="contained"
        size="large"
        fullWidth
        onClick={handleSubmit}
        disabled={isLoading}
        startIcon={isLoading ? null : <SendIcon />}
      >
        {isLoading ? "Enviando..." : "Enviar Enlace de Recuperación"}
      </StyledPrimaryButton>

      <StyledSecondaryButton
        size="large"
        fullWidth
        component={Link}
        href="/auth/auth1/login"
        startIcon={<ArrowBackIcon />}
      >
        Volver a Iniciar Sesión
      </StyledSecondaryButton>

      {/* Información adicional */}
      <Box
        textAlign="center"
        mt={2}
        sx={{
          padding: "12px",
          background: `rgba(7, 255, 114, 0.08)`,
          borderRadius: "8px",
          border: `1px solid rgba(7, 255, 114, 0.2)`,
        }}
      >
        <Typography
          variant="caption"
          color="#ffffff"
          sx={{
            opacity: 0.8,
            fontSize: "0.8rem",
            lineHeight: 1.5,
          }}
        >
          💡 Si no recibes el correo en 5 minutos, revisa tu carpeta de spam o
          contacta al soporte de Veltrix Funding.
        </Typography>
      </Box>
    </Stack>
  );
}
