import { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Alert,
  AlertTitle,
  Stack,
  Fade,
  Slide,
  Zoom,
  Chip,
  Divider,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  setupTwoFactorAuthController,
  userUpdate,
  verifyTwoFactorAuth,
} from "@/controllers/users.controller";
import { useUser } from "@/hooks/useUser";
import Cookies from "js-cookie";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved as faShieldCheck,
  faQrcode,
  faKey,
  faLock,
  faMobile,
  faCheckCircle,
  faExclamationTriangle,
  faRefresh,
  faCopy,
  faUnlock,
  faShieldAlt,
  faUserShield,
  faCog,
  faInfo,
  faMagic,
  faRocket,
  faGem,
} from "@fortawesome/free-solid-svg-icons";

// Paleta corporativa CapitalFunded / Veltrix
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark CapitalFunded / Veltrix
const TwoFactorContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `radial-gradient(circle at 0% 0%, rgba(7, 255, 114, 0.14) 0%, transparent 40%),
               radial-gradient(circle at 100% 0%, rgba(7, 255, 114, 0.1) 0%, transparent 45%),
               linear-gradient(145deg, ${PRIMARY} 0%, ${DARK} 50%, ${PRIMARY} 100%)`,
  borderRadius: "24px",
  overflow: "hidden",
  border: `1px solid rgba(7, 255, 114, 0.35)`,
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.7),
    0 0 40px rgba(7, 255, 114, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.04)
  `,
  maxWidth: "600px",
  margin: "0 auto",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 20% 30%, rgba(7, 255, 114, 0.15) 0%, transparent 50%),
                 radial-gradient(circle at 80% 70%, rgba(7, 255, 114, 0.08) 0%, transparent 50%)`,
    pointerEvents: "none",
    zIndex: 0,
  },
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, ${SECONDARY}, #35ff99, ${SECONDARY})`,
    borderRadius: "24px 24px 0 0",
    zIndex: 1,
  },
}));

const SectionHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  background: `linear-gradient(135deg,
    rgba(18, 32, 52, 0.9) 0%,
    rgba(38, 38, 39, 0.95) 100%)`,
  backdropFilter: "blur(20px)",
  padding: theme.spacing(4),
  borderBottom: "1px solid rgba(7, 255, 114, 0.35)",
  textAlign: "center",
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${SECONDARY} 0%, #35ff99 50%, ${SECONDARY} 100%)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "2rem",
  lineHeight: 1.3,
  paddingTop: "4px",
  paddingBottom: "4px",
  textTransform: "uppercase",
  letterSpacing: "1px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(2),
  overflow: "visible",
  marginBottom: theme.spacing(2),
  textShadow: "0 0 28px rgba(7, 255, 114, 0.55)",
  [theme.breakpoints.down("md")]: {
    fontSize: "1.5rem",
  },
}));

const SectionIcon = styled(Box)(({ theme }) => ({
  width: "60px",
  height: "60px",
  borderRadius: "16px",
  background: `radial-gradient(circle at 30% 0%, #ffffff 0%, ${SECONDARY} 40%, #0b1a2e 100%)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: PRIMARY,
  fontSize: "28px",
  boxShadow: `
    0 12px 30px rgba(7, 255, 114, 0.6),
    0 0 22px rgba(7, 255, 114, 0.8)
  `,
}));

const SectionDescription = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "1.05rem",
  opacity: 0.9,
  lineHeight: 1.6,
  maxWidth: "500px",
  margin: "0 auto",
}));

const ContentCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg,
    rgba(18, 32, 52, 0.95) 0%,
    rgba(38, 38, 39, 0.98) 100%)`,
  backdropFilter: "blur(20px)",
  border: `1px solid rgba(7, 255, 114, 0.32)`,
  borderRadius: "20px",
  margin: theme.spacing(3),
  position: "relative",
  zIndex: 2,
  overflow: "hidden",
  boxShadow: `
    0 12px 36px rgba(0, 0, 0, 0.7),
    0 0 26px rgba(7, 255, 114, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.04)
  `,
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, ${SECONDARY}, #35ff99)`,
    borderRadius: "20px 20px 0 0",
  },
}));

const QRSection = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(4),
}));

const QRContainer = styled(Box)(({ theme }) => ({
  background: "#ffffff",
  borderRadius: "20px",
  padding: theme.spacing(2),
  display: "inline-block",
  marginBottom: theme.spacing(3),
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.45)",
  border: `3px solid ${SECONDARY}`,
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: "-6px",
    borderRadius: "24px",
    padding: "6px",
    background: `linear-gradient(45deg, ${SECONDARY}, #35ff99, ${SECONDARY})`,
    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    maskComposite: "subtract",
  },
}));

const QRImage = styled("img")(({ theme }) => ({
  width: "200px",
  height: "200px",
  borderRadius: "12px",
}));

const SecretContainer = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg,
    rgba(7, 255, 114, 0.12) 0%,
    rgba(7, 255, 114, 0.05) 100%)`,
  border: `1px solid rgba(7, 255, 114, 0.45)`,
  borderRadius: "16px",
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
  position: "relative",
  transition: "all 0.3s ease",
  cursor: "pointer",
  "&:hover": {
    background: `linear-gradient(135deg,
      rgba(7, 255, 114, 0.16) 0%,
      rgba(7, 255, 114, 0.08) 100%)`,
    borderColor: SECONDARY,
    transform: "translateY(-2px)",
    boxShadow: "0 8px 24px rgba(7, 255, 114, 0.25)",
  },
}));

const SecretText = styled(Typography)(({ theme }) => ({
  fontFamily: "monospace",
  fontSize: "1.1rem",
  fontWeight: 700,
  color: SECONDARY,
  textAlign: "center",
  letterSpacing: "2px",
  marginBottom: theme.spacing(1),
}));

const StepsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(3),
}));

const StepCard = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  background: `linear-gradient(135deg,
    rgba(18, 32, 52, 0.9) 0%,
    rgba(38, 38, 39, 0.95) 100%)`,
  border: `1px solid rgba(7, 255, 114, 0.28)`,
  borderRadius: "12px",
  transition: "all 0.3s ease",
  "&:hover": {
    background: `linear-gradient(135deg,
      rgba(18, 32, 52, 0.95) 0%,
      rgba(38, 38, 39, 1) 100%)`,
    borderColor: SECONDARY,
    transform: "translateX(8px)",
    boxShadow: "0 8px 24px rgba(7, 255, 114, 0.2)",
  },
}));

const StepNumber = styled(Box)(({ theme }) => ({
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  background: `radial-gradient(circle at 30% 0%, #ffffff 0%, ${SECONDARY} 40%, #0b1a2e 100%)`,
  color: PRIMARY,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 700,
  fontSize: "1.1rem",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.4)",
}));

const StepText = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.9rem",
  lineHeight: 1.5,
}));

const VerificationCodeInput = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1.5),
  justifyContent: "center",
  alignItems: "center",
  marginBottom: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

const DigitInput = styled("input")(({ theme }) => ({
  width: "60px",
  height: "60px",
  fontSize: "1.5rem",
  fontWeight: "700",
  textAlign: "center",
  borderRadius: "12px",
  border: "2px solid rgba(7, 255, 114, 0.4)",
  backgroundColor: "rgba(7, 255, 114, 0.06)",
  color: LIGHT,
  transition: "all 0.3s ease",
  outline: "none",
  fontFamily: "monospace",
  letterSpacing: "0.1em",
  "&::placeholder": {
    color: "rgba(247, 247, 247, 0.35)",
  },
  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.1)",
    borderColor: "rgba(7, 255, 114, 0.6)",
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.25)",
  },
  "&:focus": {
    backgroundColor: "rgba(7, 255, 114, 0.12)",
    borderColor: SECONDARY,
    boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.4)",
    transform: "translateY(-2px) scale(1.05)",
  },
  "&.filled": {
    backgroundColor: "rgba(7, 255, 114, 0.16)",
    borderColor: SECONDARY,
    color: SECONDARY,
    boxShadow: "0 0 20px rgba(7, 255, 114, 0.35)",
  },
  "&.error": {
    borderColor: "#f44336",
    backgroundColor: "rgba(244, 67, 54, 0.1)",
    animation: "shake 0.5s ease-in-out",
  },
  "@keyframes shake": {
    "0%, 100%": { transform: "translateX(0)" },
    "25%": { transform: "translateX(-5px)" },
    "75%": { transform: "translateX(5px)" },
  },
  [theme.breakpoints.down("sm")]: {
    width: "50px",
    height: "50px",
    fontSize: "1.2rem",
  },
}));

const CodeInputContainer = styled(Box)(({ theme }) => ({
  textAlign: "center",
}));

const CodeLabel = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 600,
  fontSize: "1.1rem",
  marginBottom: theme.spacing(2),
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
}));

const CodeHint = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.85rem",
  opacity: 0.7,
  marginTop: theme.spacing(1),
  fontStyle: "italic",
}));

// Componente de código de verificación con inputs separados
const VerificationCode = ({ value, onChange, onComplete, error = false }) => {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  // Sincronizar con el valor externo
  useEffect(() => {
    if (value && value.length <= 6) {
      const newDigits = value
        .split("")
        .concat(Array(6 - value.length).fill(""));
      setDigits(newDigits.slice(0, 6));
    }
  }, [value]);

  // Notificar cambios al componente padre
  useEffect(() => {
    const code = digits.join("");
    onChange(code);

    // Verificar si el código está completo
    if (code.length === 6 && !code.includes("")) {
      onComplete && onComplete(code);
    }
  }, [digits, onChange, onComplete]);

  const handleInputChange = (index, value) => {
    // Solo permitir números
    const numericValue = value.replace(/[^0-9]/g, "");

    if (numericValue.length <= 1) {
      const newDigits = [...digits];
      newDigits[index] = numericValue;
      setDigits(newDigits);

      // Auto-focus al siguiente input si hay un valor
      if (numericValue && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    // Manejar backspace
    if (e.key === "Backspace") {
      if (!digits[index] && index > 0) {
        // Si el campo está vacío, ir al anterior
        inputRefs.current[index - 1]?.focus();
      } else {
        // Limpiar el campo actual
        const newDigits = [...digits];
        newDigits[index] = "";
        setDigits(newDigits);
      }
    }

    // Manejar flechas
    else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/[^0-9]/g, "");

    if (pastedData.length === 6) {
      const newDigits = pastedData.split("");
      setDigits(newDigits);

      // Focus en el último input
      inputRefs.current[5]?.focus();
    }
  };

  const handleFocus = (index) => {
    // Seleccionar todo el contenido al hacer focus
    inputRefs.current[index]?.select();
  };

  return (
    <CodeInputContainer>
      <CodeLabel>
        <FontAwesomeIcon icon={faKey} style={{ color: SECONDARY }} />
        Código de Verificación
      </CodeLabel>

      <VerificationCodeInput>
        {digits.map((digit, index) => (
          <DigitInput
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength="1"
            value={digit}
            onChange={(e) => handleInputChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={() => handleFocus(index)}
            className={`${digit ? "filled" : ""} ${error ? "error" : ""}`}
            placeholder="0"
            autoComplete="off"
          />
        ))}
      </VerificationCodeInput>

      <CodeHint>
        <FontAwesomeIcon
          icon={faInfo}
          style={{ fontSize: "12px", marginRight: "4px" }}
        />
        Pega tu código de 6 dígitos o ingrésalo manualmente
      </CodeHint>
    </CodeInputContainer>
  );
};

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: `linear-gradient(135deg, ${SECONDARY} 0%, #35ff99 100%)`,
        color: PRIMARY,
        hoverBg: `linear-gradient(135deg, #35ff99 0%, ${SECONDARY} 100%)`,
        shadow: "0 8px 24px rgba(7, 255, 114, 0.45)",
      },
      secondary: {
        bg: "linear-gradient(135deg, rgba(18, 32, 52, 0.9) 0%, rgba(38, 38, 39, 0.95) 100%)",
        color: LIGHT,
        border: `2px solid rgba(7, 255, 114, 0.35)`,
        hoverBg: "rgba(7, 255, 114, 0.08)",
        shadow: "0 4px 15px rgba(0, 0, 0, 0.4)",
      },
      success: {
        bg: "linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)",
        color: "#ffffff",
        hoverBg: "linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)",
        shadow: "0 8px 24px rgba(76, 175, 80, 0.4)",
      },
    };

    const style = variants[buttonVariant];

    return {
      background: style.bg,
      color: style.color,
      border: style.border || "none",
      fontWeight: 700,
      fontSize: "1rem",
      textTransform: "none",
      borderRadius: "12px",
      padding: theme.spacing(1.5, 3),
      minWidth: "180px",
      minHeight: "48px",
      boxShadow: style.shadow,
      transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      gap: theme.spacing(1),

      "&:hover": {
        background: style.hoverBg,
        transform: "translateY(-3px)",
        boxShadow:
          buttonVariant === "primary"
            ? "0 12px 32px rgba(7, 255, 114, 0.6)"
            : buttonVariant === "success"
            ? "0 12px 32px rgba(76, 175, 80, 0.5)"
            : "0 8px 24px rgba(7, 255, 114, 0.35)",
      },

      "&:active": {
        transform: "translateY(-1px)",
      },
    };
  }
);

const AlertStyled = styled(Alert)(({ theme, severity }) => {
  const severityColors = {
    success: {
      bg: "rgba(76, 175, 80, 0.1)",
      border: "rgba(76, 175, 80, 0.3)",
      color: "#4caf50",
    },
    info: {
      bg: "rgba(7, 255, 114, 0.07)",
      border: "rgba(7, 255, 114, 0.4)",
      color: SECONDARY,
    },
    warning: {
      bg: "rgba(255, 152, 0, 0.1)",
      border: "rgba(255, 152, 0, 0.3)",
      color: "#ff9800",
    },
  };

  const colors = severityColors[severity] || severityColors.info;

  return {
    backgroundColor: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.color,
    borderRadius: "12px",
    marginBottom: theme.spacing(2),
    backdropFilter: "blur(10px)",
    fontWeight: 600,

    "& .MuiAlert-icon": {
      color: colors.color,
      fontSize: "24px",
    },

    "& .MuiAlert-message": {
      fontSize: "0.9rem",
      lineHeight: 1.5,
    },

    "& .MuiAlertTitle-root": {
      fontWeight: 700,
      fontSize: "1.1rem",
      marginBottom: theme.spacing(0.5),
    },
  };
});

const StatusBadge = styled(Chip)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.2)",
  color: SECONDARY,
  border: "1px solid rgba(7, 255, 114, 0.45)",
  fontWeight: 700,
  fontSize: "0.8rem",
  height: "36px",
  borderRadius: "18px",
  backdropFilter: "blur(10px)",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.25)",
  "& .MuiChip-label": {
    padding: "0 16px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
}));

const FloatingDecoration = styled(Box)(
  ({ theme, position = "top-right", delay = 0 }) => ({
    position: "absolute",
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: `radial-gradient(circle, rgba(7, 255, 114, 0.18), transparent)`,
    animation: `float 6s ease-in-out infinite ${delay}s`,
    zIndex: 0,
    opacity: 0.7,
    ...(position === "top-right" && { top: "100px", right: "50px" }),
    ...(position === "bottom-left" && { bottom: "100px", left: "50px" }),
    "@keyframes float": {
      "0%, 100%": {
        transform: "translateY(0px) scale(1)",
      },
      "50%": {
        transform: "translateY(-15px) scale(1.08)",
      },
    },
    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  })
);

// Configuración personalizada para SweetAlert2 - TEMA DARK CapitalFunded
const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-dark",
    title: "custom-swal-title-dark",
    content: "custom-swal-content-dark",
    confirmButton: "custom-swal-confirm-dark",
  },
  buttonsStyling: false,
};

// Inyectar estilos CSS personalizados para SweetAlert2 - TEMA DARK
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    .custom-swal-popup-dark {
      border-radius: 16px !important;
      background: ${PRIMARY} !important;
      border: 1px solid rgba(7, 255, 114, 0.4) !important;
      font-family: inherit !important;
    }
    .custom-swal-title-dark {
      color: ${LIGHT} !important;
      font-weight: 600 !important;
    }
    .custom-swal-content-dark {
      color: ${LIGHT} !important;
    }
    .custom-swal-confirm-dark {
      background: linear-gradient(135deg, ${SECONDARY} 0%, #35ff99 100%) !important;
      color: ${PRIMARY} !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
    }
  `;
  document.head.appendChild(style);
}

const TwoFactorAuth = () => {
  const user = useUser();
  const userId = Cookies.get("user");
  const token = Cookies.get("token");
  const [auth1FA, setAuth1FA] = useState([]);
  const [keyCode, setKeyCode] = useState("");
  const [codeError, setCodeError] = useState(false);
  const router = useRouter();

  const setupTwoFactorAuthFunction = async () => {
    const result = await setupTwoFactorAuthController(userId, token);
    setAuth1FA(result);
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      Swal.fire({
        ...swalConfig,
        icon: "success",
        title: "¡Copiado!",
        text: "Código secreto copiado al portapapeles",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (err) {
      console.error("Error al copiar:", err);
    }
  };

  const handleCodeChange = (code) => {
    setKeyCode(code);
    setCodeError(false);
  };

  const handleCodeComplete = (code) => {
    // Opcional: validar automáticamente cuando se complete el código
    console.log("Código completo:", code);
  };

  const validatorTwoFactorAuth = async () => {
    if (!keyCode.trim() || keyCode.length !== 6) {
      setCodeError(true);
      Swal.fire({
        ...swalConfig,
        icon: "warning",
        title: "Código incompleto",
        text: "Por favor ingresa un código de 6 dígitos",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    try {
      const result = await verifyTwoFactorAuth(userId, token, keyCode);

      if (result.isActive2FA) {
        const res = await userUpdate(userId, token, {
          auth2FAisActive: true,
        });

        if (res.status === "success") {
          Swal.fire({
            ...swalConfig,
            text: "¡Autenticación de dos factores activada exitosamente!",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then(() => {
            router.refresh();
          });
        } else {
          throw new Error("Error al actualizar usuario");
        }
      } else {
        setCodeError(true);
        Swal.fire({
          ...swalConfig,
          text: "Código de verificación incorrecto. Inténtalo de nuevo.",
          icon: "error",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    } catch (error) {
      setCodeError(true);
      Swal.fire({
        ...swalConfig,
        text: "Error al verificar el código. Inténtalo de nuevo.",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  useEffect(() => {
    if (user) {
      if (!user.auth2FAisActive) {
        setupTwoFactorAuthFunction();
      }
    }
  }, [user]);

  if (user === undefined) {
    return null;
  }

  if (user === undefined) {
    return null;
  }

  return (
    <Fade in timeout={1000}>
      <TwoFactorContainer>
        {/* Decoraciones flotantes */}
        <FloatingDecoration position="top-right" delay={0} />
        <FloatingDecoration position="bottom-left" delay={3} />

        {!user.auth2FAisActive ? (
          // Setup State
          <>
            <SectionHeader>
              <SectionTitle>
                <SectionIcon>
                  <FontAwesomeIcon icon={faShieldCheck} />
                </SectionIcon>
                Configurar 2FA
              </SectionTitle>
              <SectionDescription>
                Activa la autenticación de dos factores para agregar una capa
                adicional de seguridad a tu cuenta
              </SectionDescription>
            </SectionHeader>

            <ContentCard>
              <CardContent sx={{ p: 4 }}>
                {/* Pasos de configuración */}
                <Slide in direction="up" timeout={800}>
                  <StepsContainer>
                    <StepCard>
                      <StepNumber>1</StepNumber>
                      <StepText>
                        Descarga una aplicación de autenticación como Google
                        Authenticator, Authy o Microsoft Authenticator
                      </StepText>
                    </StepCard>
                    <StepCard>
                      <StepNumber>2</StepNumber>
                      <StepText>
                        Escanea el código QR con tu aplicación de autenticación
                      </StepText>
                    </StepCard>
                    <StepCard>
                      <StepNumber>3</StepNumber>
                      <StepText>
                        Ingresa el código de 6 dígitos que aparece en tu
                        aplicación
                      </StepText>
                    </StepCard>
                  </StepsContainer>
                </Slide>

                {/* QR Code Section */}
                <Zoom in timeout={1000} style={{ transitionDelay: "400ms" }}>
                  <QRSection>
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{
                        color: LIGHT,
                        fontWeight: 600,
                        mb: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 1,
                      }}
                    >
                      <FontAwesomeIcon
                        icon={faQrcode}
                        style={{ color: SECONDARY }}
                      />
                      Escanea este código QR
                    </Typography>

                    {auth1FA.qrCode && (
                      <QRContainer>
                        <QRImage
                          src={auth1FA.qrCode}
                          alt="Código QR para 2FA"
                        />
                      </QRContainer>
                    )}

                    <Typography
                      variant="body1"
                      gutterBottom
                      sx={{
                        color: LIGHT,
                        opacity: 0.85,
                        mb: 2,
                      }}
                    >
                      O ingresa manualmente este código secreto:
                    </Typography>

                    {auth1FA.secret && (
                      <SecretContainer
                        onClick={() => copyToClipboard(auth1FA.secret)}
                      >
                        <SecretText>{auth1FA.secret}</SecretText>
                        <Typography
                          variant="caption"
                          sx={{
                            color: LIGHT,
                            opacity: 0.7,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 0.5,
                          }}
                        >
                          <FontAwesomeIcon
                            icon={faCopy}
                            style={{ fontSize: "12px" }}
                          />
                          Click para copiar
                        </Typography>
                      </SecretContainer>
                    )}
                  </QRSection>
                </Zoom>

                {/* Verification Input */}
                <Slide
                  in
                  direction="up"
                  timeout={1000}
                  style={{ transitionDelay: "600ms" }}
                >
                  <Box>
                    <VerificationCode
                      value={keyCode}
                      onChange={handleCodeChange}
                      onComplete={handleCodeComplete}
                      error={codeError}
                    />

                    <Box display="flex" justifyContent="center" mt={3}>
                      <ActionButton
                        variant="primary"
                        onClick={validatorTwoFactorAuth}
                        disabled={!keyCode.trim() || keyCode.length !== 6}
                      >
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          style={{ fontSize: "16px" }}
                        />
                        Activar 2FA
                      </ActionButton>
                    </Box>
                  </Box>
                </Slide>
              </CardContent>
            </ContentCard>
          </>
        ) : (
          // Active State
          <>
            <SectionHeader>
              <SectionTitle>
                <SectionIcon>
                  <FontAwesomeIcon icon={faUserShield} />
                </SectionIcon>
                2FA Activado
              </SectionTitle>
              <SectionDescription>
                Tu cuenta está protegida con autenticación de dos factores
              </SectionDescription>
              <Box mt={2}>
                <StatusBadge
                  label={
                    <Box display="flex" alignItems="center" gap={0.5}>
                      <FontAwesomeIcon
                        icon={faCheckCircle}
                        style={{ fontSize: "14px" }}
                      />
                      Seguridad Activada
                    </Box>
                  }
                />
              </Box>
            </SectionHeader>

            <ContentCard>
              <CardContent sx={{ p: 4 }}>
                <Stack spacing={3} alignItems="center">
                  {/* Success Alert */}
                  <Fade in timeout={800}>
                    <AlertStyled
                      severity="success"
                      icon={<FontAwesomeIcon icon={faCheckCircle} />}
                    >
                      <AlertTitle>
                        ¡Excelente! Tu cuenta está protegida
                      </AlertTitle>
                      La autenticación de dos factores está activa en tu cuenta.
                      Ahora necesitarás tu dispositivo móvil para iniciar
                      sesión.
                    </AlertStyled>
                  </Fade>

                  {/* Info Alert */}
                  <Fade in timeout={1000} style={{ transitionDelay: "200ms" }}>
                    <AlertStyled
                      severity="info"
                      icon={<FontAwesomeIcon icon={faInfo} />}
                    >
                      Si tienes problemas con tu aplicación de autenticación,
                      puedes restablecer tu 2FA o recibir un código de respaldo.
                    </AlertStyled>
                  </Fade>

                  {/* Action Buttons */}
                  <Zoom in timeout={1000} style={{ transitionDelay: "400ms" }}>
                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={2}
                      sx={{ mt: 3 }}
                    >
                      <ActionButton
                        variant="secondary"
                        startIcon={
                          <FontAwesomeIcon
                            icon={faRefresh}
                            style={{ fontSize: "16px" }}
                          />
                        }
                      >
                        Restablecer 2FA
                      </ActionButton>
                      <ActionButton
                        variant="success"
                        startIcon={
                          <FontAwesomeIcon
                            icon={faUnlock}
                            style={{ fontSize: "16px" }}
                          />
                        }
                      >
                        Recibir Código
                      </ActionButton>
                    </Stack>
                  </Zoom>
                </Stack>
              </CardContent>
            </ContentCard>
          </>
        )}
      </TwoFactorContainer>
    </Fade>
  );
};

export default TwoFactorAuth;
