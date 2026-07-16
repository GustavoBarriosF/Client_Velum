import * as React from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  IconButton,
  Card,
  CardContent,
  Alert,
  Fade,
  Zoom,
  Slide,
  CircularProgress,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState, useRef, useEffect } from "react";
import Cookies from "js-cookie";
import { verifyTwoFactorAuth } from "@/controllers/users.controller";
import Loading from "../../myComponents/Loading";
import Swal from "sweetalert2";
import { useUser } from "@/hooks/useUser";
import { twoFactorAuthValidationController } from "@/controllers/twoFactorAuthentication.controller";
import { useClient } from "@/hooks/useClient";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTimes,
  faShield,
  faFingerprint,
  faLock,
  faKey,
  faCheckCircle,
  faExclamationTriangle,
  faInfoCircle,
  faMobile,
  faEnvelope,
  faUserShield,
  faCrown,
  faGem,
  faStarOfLife,
  faBolt,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con tema corporativo bancario Veltrix Funding
const StyledModal = styled(Modal)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 2,

  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(18, 32, 52, 0.8)",
    backdropFilter: "blur(12px)",
  },
}));

const ModalContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  maxWidth: "500px",
  borderRadius: "24px",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(18, 32, 52, 0.95) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 117, 0.3)",
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.6),
    0 10px 30px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.2)
  `,
  outline: "none",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #07ff72 50%, 
      #07ff72 100%)`,
    borderRadius: "24px 24px 0 0",
  },

  [theme.breakpoints.down("sm")]: {
    margin: theme.spacing(2),
    maxWidth: "calc(100% - 32px)",
  },
}));

const ModalHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(135deg, 
    rgba(7, 255, 117, 0.15) 0%, 
    rgba(18, 32, 52, 0.1) 100%)`,
  padding: theme.spacing(3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
  textAlign: "center",
}));

const HeaderIcon = styled(Box)(({ theme }) => ({
  width: "80px",
  height: "80px",
  borderRadius: "20px",
  background: `linear-gradient(135deg, #07ff72, #07ff72)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#0c0901",
  fontSize: "32px",
  fontWeight: "bold",
  margin: "0 auto",
  marginBottom: theme.spacing(2),
  boxShadow: "0 8px 24px rgba(7, 255, 114, 0.3)",
  position: "relative",

  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: "20px",
    background: `linear-gradient(135deg, rgba(255, 255, 255, 0.3), transparent)`,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },

  "&:hover::after": {
    opacity: 1,
  },
}));

const ModalTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #07ff72)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.5rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",
}));

const ModalSubtitle = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  opacity: 0.9,
  fontSize: "0.95rem",
  fontWeight: 500,
  lineHeight: 1.5,
  maxWidth: "320px",
  margin: "0 auto",
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(2),
  right: theme.spacing(2),
  color: "#f7f7f7",
  backgroundColor: "rgba(18, 32, 52, 0.1)",
  border: "1px solid rgba(244, 67, 54, 0.3)",
  width: "40px",
  height: "40px",
  transition: "all 0.3s ease",

  "&:hover": {
    backgroundColor: "rgba(244, 67, 54, 0.2)",
    borderColor: "#f44336",
    transform: "scale(1.1)",
    boxShadow: "0 4px 12px rgba(244, 67, 54, 0.3)",
  },
}));

const ModalContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  textAlign: "center",
}));

const AuthTypeCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(228, 188, 85, 0.08) 0%, 
    rgba(177, 129, 36, 0.05) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "16px",
  marginBottom: theme.spacing(3),
  overflow: "hidden",
  position: "relative",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #07ff72, #07ff72)`,
  },
}));

const AuthTypeContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2.5),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const AuthTypeIcon = styled(Box)(({ theme, authType }) => {
  const colors = {
    app: { bg: "#4caf50", color: "#ffffff" },
    email: { bg: "#03a9f4", color: "#ffffff" },
  };

  const typeColor = colors[authType] || colors.app;

  return {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    background: typeColor.bg,
    color: typeColor.color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    fontWeight: "bold",
    flexShrink: 0,
    boxShadow: `0 4px 12px ${typeColor.bg}40`,
  };
});

const AuthTypeText = styled(Box)(({ theme }) => ({
  flex: 1,
  textAlign: "left",
}));

const AuthTypeTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1rem",
  marginBottom: theme.spacing(0.5),
}));

const AuthTypeDescription = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  fontSize: "0.875rem",
  opacity: 0.9,
}));

const CodeSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

const CodeTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1.1rem",
  marginBottom: theme.spacing(1),
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",
}));

const CodeDescription = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  fontSize: "0.875rem",
  opacity: 0.8,
  marginBottom: theme.spacing(3),
}));

const CodeInputContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(3),

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

const CodeInput = styled(TextField)(
  ({ theme, hasValue, isActive, isError }) => ({
    width: "56px",
    height: "64px",
    height: 45,
    "& .MuiOutlinedInput-root": {
      width: "56px",
      height: "64px",
      borderRadius: "12px",
      fontSize: "1.5rem",
      fontWeight: "bold",
      textAlign: "center",
      color: "#f7f7f7",
      backgroundColor: hasValue
        ? "rgba(228, 188, 85, 0.1)"
        : "rgba(228, 188, 85, 0.05)",
      border: isError
        ? "2px solid #f44336"
        : isActive
        ? "2px solid #07ff72"
        : hasValue
        ? "2px solid rgba(7, 255, 114, 0.6)"
        : "2px solid rgba(7, 255, 114, 0.2)",
      transition: "all 0.3s ease",
      transform: isActive
        ? "scale(1.05)"
        : hasValue
        ? "scale(1.02)"
        : "scale(1)",
      boxShadow: isError
        ? "0 0 0 3px rgba(244, 67, 54, 0.2)"
        : isActive
        ? "0 0 0 3px rgba(7, 255, 114, 0.3), 0 4px 12px rgba(7, 255, 114, 0.2)"
        : hasValue
        ? "0 2px 8px rgba(76, 175, 80, 0.2)"
        : "none",

      "& fieldset": {
        border: "none",
      },

      "& input": {
        textAlign: "center",
        padding: 0,
        fontFamily: "monospace",
        caretColor: "#07ff72",
      },

      "&:hover": {
        borderColor: isError ? "#f44336" : "#07ff72",
        backgroundColor: "rgba(228, 188, 85, 0.08)",
        transform: "scale(1.02)",
      },

      "&.Mui-focused": {
        borderColor: isError ? "#f44336" : "#07ff72",
        backgroundColor: "rgba(228, 188, 85, 0.1)",
      },
    },

    [theme.breakpoints.down("sm")]: {
      width: "48px",
      height: "56px",

      "& .MuiOutlinedInput-root": {
        width: "48px",
        height: "56px",
        fontSize: "1.25rem",
      },
    },
  })
);

const ValidationMessage = styled(Box)(({ theme, type = "error" }) => {
  const colors = {
    error: {
      bg: "rgba(244, 67, 54, 0.1)",
      border: "rgba(244, 67, 54, 0.3)",
      color: "#f44336",
    },
    success: {
      bg: "rgba(76, 175, 80, 0.1)",
      border: "rgba(76, 175, 80, 0.3)",
      color: "#4caf50",
    },
    info: {
      bg: "rgba(3, 169, 244, 0.1)",
      border: "rgba(3, 169, 244, 0.3)",
      color: "#03a9f4",
    },
  };

  const typeColor = colors[type];

  return {
    padding: theme.spacing(1, 2),
    backgroundColor: typeColor.bg,
    border: `1px solid ${typeColor.border}`,
    borderRadius: "8px",
    color: typeColor.color,
    fontSize: "0.875rem",
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
    marginBottom: theme.spacing(2),
    minHeight: "40px",
  };
});

const ActionButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "center",
}));

const ActionButton = styled(Button)(
  ({
    theme,
    variant: buttonVariant = "primary",
    disabled: isDisabled = false,
  }) => {
    const variants = {
      primary: {
        bg: isDisabled
          ? "rgba(158, 158, 158, 0.2)"
          : "linear-gradient(135deg, #07ff72 0%, #07ff72 100%)",
        color: isDisabled ? "rgba(247, 247, 247, 0.3)" : "#0c0901",
        hoverBg: isDisabled
          ? "rgba(158, 158, 158, 0.2)"
          : "linear-gradient(135deg, #07ff72 0%, #07ff72 100%)",
        shadow: isDisabled ? "none" : "0 4px 15px rgba(7, 255, 114, 0.4)",
      },
      secondary: {
        bg: isDisabled ? "rgba(158, 158, 158, 0.1)" : "transparent",
        color: isDisabled ? "rgba(247, 247, 247, 0.3)" : "#f44336",
        border: isDisabled
          ? "2px solid rgba(158, 158, 158, 0.2)"
          : "2px solid rgba(244, 67, 54, 0.4)",
        hoverBg: isDisabled
          ? "rgba(158, 158, 158, 0.1)"
          : "rgba(244, 67, 54, 0.1)",
        shadow: isDisabled ? "none" : "0 4px 15px rgba(244, 67, 54, 0.2)",
      },
    };

    const style = variants[buttonVariant];

    return {
      background: style.bg,
      color: style.color,
      border: style.border || "none",
      fontWeight: 600,
      fontSize: "1rem",
      textTransform: "none",
      borderRadius: "12px",
      padding: theme.spacing(1.5, 3),
      minWidth: "120px",
      minHeight: "48px",
      boxShadow: style.shadow,
      transition: "all 0.3s ease",
      cursor: isDisabled ? "not-allowed" : "pointer",

      "&:hover": {
        background: style.hoverBg,
        transform: isDisabled ? "none" : "translateY(-2px)",
        boxShadow: isDisabled
          ? style.shadow
          : buttonVariant === "primary"
          ? "0 6px 20px rgba(7, 255, 114, 0.5)"
          : "0 6px 20px rgba(244, 67, 54, 0.3)",
      },

      "&:active": {
        transform: isDisabled ? "none" : "translateY(0)",
      },

      "&:disabled": {
        background: "rgba(158, 158, 158, 0.2)",
        color: "rgba(7, 255, 114, 0.3)",
        boxShadow: "none",
        transform: "none",
      },
    };
  }
);

const LoadingOverlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(12, 9, 1, 0.8)",
  backdropFilter: "blur(4px)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(2),
  zIndex: 10,
}));

const LoadingSpinner = styled(CircularProgress)(({ theme }) => ({
  color: "#07ff72",
  "& .MuiCircularProgress-circle": {
    strokeLinecap: "round",
  },
}));

// Configuración SweetAlert2 corporativa
const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-dark",
    title: "custom-swal-title-dark",
    content: "custom-swal-content-dark",
    confirmButton: "custom-swal-confirm-dark",
    cancelButton: "custom-swal-cancel-dark",
  },
  buttonsStyling: false,
};

export default function Modal2FA({ open, handleClose, callBack, type }) {
  const user = useUser();
  const { client, loading, error } = useClient();
  const token = Cookies.get("token");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [process, setProcess] = useState(false);
  const [validationMessage, setValidationMessage] = useState({
    type: "",
    message: "",
  });
  const inputRefs = useRef([]);

  const isAppAuth = user?.auth2FAisActive;
  const authType = isAppAuth ? "app" : "email";

  useEffect(() => {
    if (open && inputRefs.current[0]) {
      setTimeout(() => {
        inputRefs.current[0].focus();
      }, 300);
    }
  }, [open]);

  const handleInputChange = (index, value) => {
    // Solo permitir números
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value.slice(-1); // Solo último carácter
    setCode(newCode);
    setValidationMessage({ type: "", message: "" });

    // Mover al siguiente input si hay valor
    if (value && index < 5) {
      setActiveIndex(index + 1);
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    // Backspace - mover al input anterior
    if (event.key === "Backspace" && !code[index] && index > 0) {
      setActiveIndex(index - 1);
      inputRefs.current[index - 1]?.focus();
    }

    // Arrow keys navigation
    if (event.key === "ArrowLeft" && index > 0) {
      setActiveIndex(index - 1);
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < 5) {
      setActiveIndex(index + 1);
      inputRefs.current[index + 1]?.focus();
    }

    // Enter para validar si el código está completo
    if (event.key === "Enter" && code.every((digit) => digit !== "")) {
      handleValidate();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pastedData = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (pastedData.length > 0) {
      const newCode = [...code];
      for (let i = 0; i < pastedData.length && i < 6; i++) {
        newCode[i] = pastedData[i];
      }
      setCode(newCode);

      const nextIndex = Math.min(pastedData.length, 5);
      setActiveIndex(nextIndex);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleValidate = async () => {
    const fullCode = code.join("");

    if (fullCode.length !== 6) {
      setValidationMessage({
        type: "error",
        message: "Por favor, ingresa el código completo de 6 dígitos",
      });
      return;
    }

    setProcess(true);
    setValidationMessage({ type: "info", message: "Verificando código..." });

    try {
      if (isAppAuth) {
        const resultValidate = await verifyTwoFactorAuth(
          user._id,
          token,
          fullCode
        );

        if (resultValidate.status === "success") {
          setValidationMessage({
            type: "success",
            message: "Código verificado correctamente",
          });
          setTimeout(() => {
            handleClose();
            callBack();
          }, 1000);
        } else {
          throw new Error("Código inválido");
        }
      } else {
        const resultValidate = await twoFactorAuthValidationController({
          idCliente: client._id,
          verificationCode: fullCode,
        });

        if (resultValidate.status) {
          setValidationMessage({
            type: "success",
            message: "Código verificado correctamente",
          });
          setTimeout(() => {
            handleClose();
            callBack();
          }, 1000);
        } else {
          throw new Error("Código inválido");
        }
      }
    } catch (error) {
      setValidationMessage({
        type: "error",
        message:
          "Código de autenticación inválido. Verifica e intenta nuevamente.",
      });
      // Limpiar código y enfocar primer input
      setCode(["", "", "", "", "", ""]);
      setActiveIndex(0);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }

    setProcess(false);
  };

  const handleReset = () => {
    setCode(["", "", "", "", "", ""]);
    setActiveIndex(0);
    setValidationMessage({ type: "", message: "" });
    inputRefs.current[0]?.focus();
  };

  const closeModal = () => {
    setCode(["", "", "", "", "", ""]);
    setActiveIndex(0);
    setValidationMessage({ type: "", message: "" });
    handleClose();
  };

  const isCodeComplete = code.every((digit) => digit !== "");
  const hasError = validationMessage.type === "error";

  return (
    <StyledModal
      open={open}
      onClose={closeModal}
      closeAfterTransition
      aria-labelledby="2fa-modal-title"
    >
      <Fade in={open} timeout={400}>
        <ModalContainer>
          {process && (
            <LoadingOverlay>
              <LoadingSpinner size={50} thickness={4} />
              <Typography color="#07ff72" fontWeight={600}>
                Verificando código...
              </Typography>
            </LoadingOverlay>
          )}

          {/* Header */}
          <ModalHeader>
            <CloseButton onClick={closeModal}>
              <FontAwesomeIcon icon={faTimes} style={{ fontSize: "16px" }} />
            </CloseButton>

            <Zoom in={open} timeout={600}>
              <HeaderIcon>
                <FontAwesomeIcon icon={faShield} />
              </HeaderIcon>
            </Zoom>

            <ModalTitle>Autenticación 2FA</ModalTitle>
            <ModalSubtitle>
              Ingresa el código de verificación para confirmar tu identidad de
              forma segura
            </ModalSubtitle>
          </ModalHeader>

          <ModalContent>
            {/* Tipo de autenticación */}
            <Slide in direction="up" timeout={800}>
              <AuthTypeCard>
                <AuthTypeContent>
                  <AuthTypeIcon authType={authType}>
                    <FontAwesomeIcon icon={isAppAuth ? faMobile : faEnvelope} />
                  </AuthTypeIcon>
                  <AuthTypeText>
                    <AuthTypeTitle>
                      {isAppAuth
                        ? "Aplicación Autenticadora"
                        : "Código por Email"}
                    </AuthTypeTitle>
                    <AuthTypeDescription>
                      {isAppAuth
                        ? `Código ${
                            type || "que genera tu aplicación de autenticación"
                          }`
                        : `Código ${
                            type || "que hemos enviado a tu correo electrónico"
                          }`}
                    </AuthTypeDescription>
                  </AuthTypeText>
                </AuthTypeContent>
              </AuthTypeCard>
            </Slide>

            {/* Sección del código */}
            <Fade in timeout={1000}>
              <CodeSection>
                <CodeTitle>
                  <FontAwesomeIcon icon={faKey} />
                  Código de Verificación
                </CodeTitle>
                <CodeDescription>
                  Ingresa los 6 dígitos del código de autenticación
                </CodeDescription>

                <CodeInputContainer>
                  {code.map((digit, index) => (
                    <CodeInput
                      key={index}
                      value={digit}
                      onChange={(e) => handleInputChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={index === 0 ? handlePaste : undefined}
                      onFocus={() => setActiveIndex(index)}
                      inputRef={(ref) => (inputRefs.current[index] = ref)}
                      hasValue={digit !== ""}
                      isActive={activeIndex === index}
                      isError={hasError}
                      inputProps={{
                        maxLength: 1,
                        pattern: "[0-9]*",
                        inputMode: "numeric",
                      }}
                    />
                  ))}
                </CodeInputContainer>

                {/* Mensaje de validación */}
                {validationMessage.message && (
                  <Zoom in timeout={300}>
                    <ValidationMessage type={validationMessage.type}>
                      <FontAwesomeIcon
                        icon={
                          validationMessage.type === "success"
                            ? faCheckCircle
                            : validationMessage.type === "error"
                            ? faExclamationTriangle
                            : faInfoCircle
                        }
                      />
                      {validationMessage.message}
                    </ValidationMessage>
                  </Zoom>
                )}
              </CodeSection>
            </Fade>

            {/* Botones de acción */}
            <Slide in direction="up" timeout={1200}>
              <ActionButtons>
                <ActionButton
                  variant="secondary"
                  startIcon={<FontAwesomeIcon icon={faTimes} />}
                  onClick={closeModal}
                >
                  Cancelar
                </ActionButton>

                <ActionButton
                  variant="primary"
                  startIcon={<FontAwesomeIcon icon={faCheckCircle} />}
                  onClick={handleValidate}
                  disabled={!isCodeComplete || process}
                >
                  {process ? "Verificando..." : "Verificar"}
                </ActionButton>
              </ActionButtons>
            </Slide>

            {/* Opciones adicionales */}
            {hasError && (
              <Fade in timeout={600}>
                <Box mt={2}>
                  <Button
                    variant="text"
                    size="small"
                    onClick={handleReset}
                    sx={{
                      color: "#07ff72",
                      textTransform: "none",
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      "&:hover": {
                        backgroundColor: "rgba(18, 32, 52, 0.1)",
                      },
                    }}
                  >
                    Limpiar código e intentar nuevamente
                  </Button>
                </Box>
              </Fade>
            )}
          </ModalContent>
        </ModalContainer>
      </Fade>
    </StyledModal>
  );
}
