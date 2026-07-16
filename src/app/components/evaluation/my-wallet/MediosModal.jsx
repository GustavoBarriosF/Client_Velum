import React, { useState, useEffect } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Divider,
  Card,
  CardContent,
  IconButton,
  Alert,
  Chip,
  Fade,
  Slide,
  Zoom,
  LinearProgress,
  Grid,
  InputAdornment,
  MenuItem,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import Swal from "sweetalert2";
import { formatter } from "@/utils/formatDate";
import { useTheme } from "@mui/material/styles";
import {
  createCreditCard,
  createInvoiceController,
} from "@/controllers/wallet.controller";
import { HOST_BACKEND } from "@/utils/varGlobal";
import { useClient } from "@/hooks/useClient";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faCheckCircle, faCreditCard, faLock, faShield, faTimes, faUser } from "@fortawesome/free-solid-svg-icons";

// Styled Components con tema moderno tech
const StyledModal = styled(Modal)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 2,

  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(18, 32, 52, 0.95)",
    backdropFilter: "blur(12px)",
  },
}));

const ModalContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  maxWidth: "700px",
  maxHeight: "95vh",
  overflow: "hidden",
  borderRadius: "24px",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(18, 32, 52, 0.95) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.6),
    0 10px 30px rgba(7, 255, 114, 0.2),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,
  outline: "none",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5c 50%, 
      #07ff72 100%)`,
    borderRadius: "24px 24px 0 0",
    boxShadow: "0 0 15px rgba(7, 255, 114, 0.6)",
  },

  [theme.breakpoints.down("sm")]: {
    margin: theme.spacing(2),
    maxWidth: "calc(100% - 32px)",
  },
}));

const ModalHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.12) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  padding: theme.spacing(3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.25)",
}));

const HeaderContent = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const HeaderIcon = styled(Box)(({ theme }) => ({
  width: "60px",
  height: "60px",
  borderRadius: "16px",
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#0a1929",
  fontSize: "28px",
  fontWeight: "bold",
  boxShadow: `0 8px 24px rgba(7, 255, 114, 0.4),
              0 0 20px rgba(7, 255, 114, 0.3)`,
  position: "relative",
}));

const HeaderText = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const ModalTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1.5rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.5),
  textTransform: "uppercase",
  letterSpacing: "1px",
  textShadow: "0 0 20px rgba(7, 255, 114, 0.4)",
}));

const ModalSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "0.875rem",
  fontWeight: 400,
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(2),
  right: theme.spacing(2),
  color: "#ffffff",
  backgroundColor: "rgba(244, 67, 54, 0.15)",
  border: "1px solid rgba(244, 67, 54, 0.4)",
  width: "40px",
  height: "40px",
  zIndex: 10,
  transition: "all 0.3s ease",

  "&:hover": {
    backgroundColor: "rgba(244, 67, 54, 0.25)",
    borderColor: "#f44336",
    transform: "scale(1.1)",
    boxShadow: `0 4px 12px rgba(244, 67, 54, 0.4)`,
  },
}));

const ModalContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  maxHeight: "calc(95vh - 240px)",
  overflowY: "auto",

  "&::-webkit-scrollbar": {
    width: "6px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(18, 32, 52, 0.5)",
    borderRadius: "3px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "linear-gradient(180deg, #07ff72, #05cc5c)",
    borderRadius: "3px",
    boxShadow: "0 0 8px rgba(7, 255, 114, 0.5)",
    "&:hover": {
      background: "linear-gradient(180deg, #05cc5c, #07ff72)",
    },
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    color: "#07ff72",
    backgroundColor: "rgba(7, 255, 114, 0.05)",
    border: "1px solid rgba(7, 255, 114, 0.3)",
    borderRadius: "12px",
    fontSize: "0.95rem",
    fontWeight: 500,
    transition: "all 0.3s ease",
    minHeight: "56px",

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.08)",
      borderColor: "rgba(7, 255, 114, 0.5)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(7, 255, 114, 0.08)",
      borderColor: "#07ff72",
      boxShadow: `0 0 0 2px rgba(7, 255, 114, 0.15)`,
    },

    "& input": {
      fontFamily: "inherit",
      fontSize: "0.95rem",
      fontWeight: "500",
      color: "#07ff72",
      padding: "16px 14px",

      "&::placeholder": {
        color: "rgba(7, 255, 114, 0.4)",
        opacity: 1,
      },
    },
  },

  "& .MuiInputLabel-root": {
    color: "#07ff72",
    opacity: 0.7,
    fontWeight: 500,
    fontSize: "0.875rem",
    "&.Mui-focused": {
      color: "#07ff72",
    },
  },

  "& .MuiInputAdornment-root": {
    color: "#07ff72",
    opacity: 0.7,
    marginRight: theme.spacing(1),
  },

  "& .MuiFormHelperText-root": {
    color: "#f44336",
    marginLeft: theme.spacing(1),
    fontSize: "0.75rem",
  },
}));

const CardPreview = styled(Card)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.12) 0%, 
    rgba(7, 255, 114, 0.06) 100%)`,
  border: "2px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "20px",
  padding: theme.spacing(3.5),
  marginBottom: theme.spacing(3),
  position: "relative",
  overflow: "hidden",
  boxShadow: `0 8px 32px rgba(7, 255, 114, 0.15)`,
  minHeight: "200px",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    right: 0,
    width: "250px",
    height: "250px",
    background: `radial-gradient(circle, rgba(7, 255, 114, 0.08) 0%, transparent 70%)`,
    borderRadius: "50%",
    transform: "translate(40%, -40%)",
  },
}));

const CardNumber = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "1.75rem",
  letterSpacing: "4px",
  fontFamily: "monospace",
  marginBottom: theme.spacing(3),
  marginTop: theme.spacing(1),
  textShadow: "0 2px 8px rgba(7, 255, 114, 0.3)",
  position: "relative",
  zIndex: 1,
}));

const CardInfo = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  position: "relative",
  zIndex: 1,
}));

const CardHolder = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "1rem",
  textTransform: "uppercase",
  opacity: 0.95,
  letterSpacing: "1px",
}));

const CardExpiry = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1.1rem",
  fontFamily: "monospace",
  textShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
}));

const InfoAlert = styled(Alert)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.1)",
  border: `1px solid rgba(7, 255, 114, 0.3)`,
  color: "#07ff72",
  borderRadius: "12px",
  marginBottom: theme.spacing(3),

  "& .MuiAlert-icon": {
    color: "#07ff72",
  },

  "& .MuiAlert-message": {
    fontWeight: 500,
    fontSize: "0.875rem",
  },
}));

const SecurityFeatures = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(3),
}));

const SecurityFeature = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1.5),
  background: "rgba(7, 255, 114, 0.08)",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  borderRadius: "10px",
  color: "#07ff72",
  fontSize: "0.75rem",
  fontWeight: 600,
  transition: "all 0.3s ease",

  "&:hover": {
    background: "rgba(7, 255, 114, 0.12)",
    borderColor: "rgba(7, 255, 114, 0.4)",
  },
}));

const ModalActions = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  borderTop: "1px solid rgba(7, 255, 114, 0.25)",
  background: `rgba(18, 32, 52, 0.5)`,
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: "linear-gradient(135deg, #07ff72 0%, #05cc5c 100%)",
        color: "#0a1929",
        hoverBg: "linear-gradient(135deg, #05cc5c 0%, #07ff72 100%)",
        shadow: `0 4px 20px rgba(7, 255, 114, 0.4)`,
      },
      secondary: {
        bg: "transparent",
        color: "#f44336",
        border: "2px solid rgba(244, 67, 54, 0.4)",
        hoverBg: "rgba(244, 67, 54, 0.1)",
        shadow: `0 4px 15px rgba(244, 67, 54, 0.2)`,
      },
    };

    const style = variants[buttonVariant];

    return {
      background: style.bg,
      color: style.color,
      border: style.border || "none",
      fontWeight: 700,
      fontSize: "0.95rem",
      textTransform: "none",
      borderRadius: "12px",
      padding: theme.spacing(1.75, 3.5),
      minWidth: "160px",
      minHeight: "52px",
      boxShadow: style.shadow,
      transition: "all 0.3s ease",

      "&:hover": {
        background: style.hoverBg,
        transform: "translateY(-2px)",
        boxShadow:
          buttonVariant === "primary"
            ? `0 6px 24px rgba(7, 255, 114, 0.5)`
            : `0 6px 20px rgba(244, 67, 54, 0.3)`,
      },

      "&:active": {
        transform: "translateY(0)",
      },

      "&:disabled": {
        background: "rgba(38, 38, 39, 0.3)",
        color: "rgba(255, 255, 255, 0.3)",
        boxShadow: "none",
        transform: "none",
      },
    };
  }
);

// Configuración SweetAlert2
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

if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    .custom-swal-popup-dark {
      border-radius: 16px !important;
      background: #122034 !important;
      border: 1px solid rgba(7, 255, 114, 0.3) !important;
      font-family: inherit !important;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 30px rgba(7, 255, 114, 0.2) !important;
    }
    .custom-swal-title-dark {
      color: #ffffff !important;
      font-weight: 600 !important;
    }
    .custom-swal-content-dark {
      color: #ffffff !important;
    }
    .custom-swal-confirm-dark {
      background: linear-gradient(135deg, #07ff72 0%, #05cc5c 100%) !important;
      color: #0a1929 !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 700 !important;
      margin: 0 8px !important;
      box-shadow: 0 4px 12px rgba(7, 255, 114, 0.4) !important;
    }
    .custom-swal-confirm-dark:hover {
      box-shadow: 0 6px 20px rgba(7, 255, 114, 0.5) !important;
    }
    .custom-swal-cancel-dark {
      background: transparent !important;
      color: #f44336 !important;
      border: 2px solid rgba(244, 67, 54, 0.3) !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 500 !important;
      margin: 0 8px !important;
    }
  `;
  document.head.appendChild(style);
}

const MediosModal = ({ open, onClose, token }) => {
  const theme = useTheme();
  const { client, loading, error } = useClient();

  const [formData, setFormData] = useState({
    number: "",
    cvv: "",
    hoder: "",
    month: "",
    year: "",
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 11 }, (_, i) => currentYear + i);

  const months = [
    { value: "01", label: "01" },
    { value: "02", label: "02" },
    { value: "03", label: "03" },
    { value: "04", label: "04" },
    { value: "05", label: "05" },
    { value: "06", label: "06" },
    { value: "07", label: "07" },
    { value: "08", label: "08" },
    { value: "09", label: "09" },
    { value: "10", label: "10" },
    { value: "11", label: "11" },
    { value: "12", label: "12" },
  ];

  const handleChange = (field) => (event) => {
    let value = event.target.value;

    if (field === "number") {
      value = value.replace(/\s/g, "").replace(/[^0-9]/g, "");
      if (value.length > 16) value = value.slice(0, 16);
    }

    if (field === "cvv") {
      value = value.replace(/[^0-9]/g, "");
      if (value.length > 4) value = value.slice(0, 4);
    }

    if (field === "hoder") {
      value = value.replace(/[^a-zA-ZÀ-ÿ\s]/g, "").toUpperCase();
    }

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const formatCardNumber = (number) => {
    if (!number) return "•••• •••• •••• ••••";
    const groups = number.match(/.{1,4}/g) || [];
    const formatted = groups.join(" ");
    const remaining = 16 - number.length;
    if (remaining > 0) {
      const dots = "•".repeat(remaining);
      return formatted + " " + dots.match(/.{1,4}/g)?.join(" ");
    }
    return formatted;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.number || formData.number.length < 13) {
      newErrors.number = "Número de tarjeta inválido";
    }

    if (!formData.cvv || formData.cvv.length < 3) {
      newErrors.cvv = "CVV inválido";
    }

    if (!formData.hoder || formData.hoder.trim().length < 3) {
      newErrors.hoder = "Nombre requerido";
    }

    if (!formData.month) {
      newErrors.month = "Mes requerido";
    }

    if (!formData.year) {
      newErrors.year = "Año requerido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Swal.fire({
        ...swalConfig,
        icon: "error",
        title: "Formulario incompleto",
        text: "Por favor completa todos los campos correctamente",
      });
      return;
    }

    setSaving(true);

    try {
      const cardData = {
        idClient: client._id,
        number: formData.number,
        cvv: formData.cvv,
        hoder: formData.hoder,
        month: formData.month,
        year: formData.year,
      };

      const resCreateCreditCard = await createCreditCard(token, cardData);

      // Verificar si la respuesta es exitosa
      if (resCreateCreditCard.ok) {
        await Swal.fire({
          ...swalConfig,
          icon: "success",
          title: "¡Tarjeta registrada!",
          html: `
          <div style="color: #ffffff; text-align: left; padding: 10px;">
            <p style="margin-bottom: 10px;">Tu tarjeta se ha guardado exitosamente</p>
            <div style="background: rgba(7, 255, 114, 0.1); padding: 12px; border-radius: 8px; border: 1px solid rgba(7, 255, 114, 0.3);">
              <p style="margin: 5px 0; font-size: 0.9rem;"><strong>Tarjeta:</strong> ${resCreateCreditCard.card.masked}</p>
              <p style="margin: 5px 0; font-size: 0.9rem;"><strong>Marca:</strong> ${resCreateCreditCard.card.brand}</p>
              <p style="margin: 5px 0; font-size: 0.9rem;"><strong>Vence:</strong> ${resCreateCreditCard.card.expiration}</p>
              <p style="margin: 5px 0; font-size: 0.9rem;"><strong>Estado:</strong> <span style="color: #07ff72;">Válida</span></p>
            </div>
          </div>
        `,
          timer: 3000,
          showConfirmButton: false,
        });

        // Limpiar formulario
        setFormData({
          number: "",
          cvv: "",
          hoder: "",
          month: "",
          year: "",
        });

        // Cerrar modal
        setTimeout(() => {
          onClose();
        }, 3000);
      } else {
        // Manejar respuesta no exitosa del servidor
        throw new Error(
          resCreateCreditCard.message || "Error al registrar tarjeta"
        );
      }
    } catch (error) {
      console.error("Error al guardar tarjeta:", error);

      // Determinar el mensaje de error apropiado
      let errorTitle = "Error";
      let errorMessage = "No se pudo guardar la tarjeta. Intenta nuevamente.";
      let errorIcon = "error";

      // Si el error viene del servidor con estructura específica
      if (error.response?.data) {
        const errorData = error.response.data;

        if (errorData.message === "Cliente no encontrado") {
          errorTitle = "Cliente no encontrado";
          errorMessage =
            "No se pudo verificar tu información. Por favor, inicia sesión nuevamente.";
        } else if (
          errorData.message === "El cliente no tiene email registrado"
        ) {
          errorTitle = "Email no registrado";
          errorMessage =
            "Necesitas tener un email registrado para agregar tarjetas. Por favor, actualiza tu perfil.";
        } else if (errorData.message === "Tarjeta inválida o rechazada") {
          errorTitle = "Tarjeta rechazada";
          errorMessage =
            errorData.details || "La tarjeta fue rechazada por el banco.";

          // Si hay información adicional del procesador
          if (errorData.data?.processor_message) {
            errorMessage += `\n\nMotivo: ${errorData.data.processor_message}`;
          }
        } else {
          // Mensaje genérico del servidor
          errorMessage = errorData.message || errorMessage;
        }
      } else if (error.message) {
        // Error capturado localmente
        errorMessage = error.message;
      }

      await Swal.fire({
        ...swalConfig,
        icon: errorIcon,
        title: errorTitle,
        text: errorMessage,
      });
    } finally {
      setSaving(false);
    }
  };

  const closedModal = () => {
    setFormData({
      number: "",
      cvv: "",
      hoder: "",
      month: "",
      year: "",
    });
    setErrors({});
    onClose();
  };

  return (
    <StyledModal
      open={open}
      onClose={closedModal}
      closeAfterTransition
      aria-labelledby="deposit-modal-title"
    >
      <Fade in={open} timeout={400}>
        <ModalContainer>
          {/* Header */}
          <ModalHeader>
            <CloseButton onClick={closedModal}>
              <FontAwesomeIcon icon={faTimes} style={{ fontSize: "16px" }} />
            </CloseButton>

            <HeaderContent>
              <HeaderIcon>
                <FontAwesomeIcon icon={faCreditCard} />
              </HeaderIcon>
              <HeaderText>
                <ModalTitle>Medios de Pago</ModalTitle>
                <ModalSubtitle>
                  Registra tu tarjeta de crédito de forma segura
                </ModalSubtitle>
              </HeaderText>
            </HeaderContent>
          </ModalHeader>

          <ModalContent>
            {/* Vista previa de la tarjeta */}
            <CardPreview>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <FontAwesomeIcon
                  icon={faCreditCard}
                  style={{ fontSize: "40px", color: "#07ff72", opacity: 0.9 }}
                />
                <Chip
                  label="CRÉDITO"
                  size="small"
                  sx={{
                    background: "rgba(7, 255, 114, 0.2)",
                    color: "#07ff72",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    border: "1px solid rgba(7, 255, 114, 0.4)",
                    letterSpacing: "0.5px",
                  }}
                />
              </Box>

              <CardNumber>{formatCardNumber(formData.number)}</CardNumber>

              <CardInfo>
                <Box>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#07ff72",
                      opacity: 0.7,
                      fontSize: "0.7rem",
                      display: "block",
                      mb: 0.5,
                      fontWeight: 600,
                      letterSpacing: "0.5px",
                    }}
                  >
                    TITULAR
                  </Typography>
                  <CardHolder>
                    {formData.hoder || "NOMBRE DEL TITULAR"}
                  </CardHolder>
                </Box>
                <Box sx={{ textAlign: "right" }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#07ff72",
                      opacity: 0.7,
                      fontSize: "0.7rem",
                      display: "block",
                      mb: 0.5,
                      fontWeight: 600,
                      letterSpacing: "0.5px",
                    }}
                  >
                    VENCE
                  </Typography>
                  <CardExpiry>
                    {formData.month && formData.year
                      ? `${formData.month}/${formData.year.slice(-2)}`
                      : "MM/AA"}
                  </CardExpiry>
                </Box>
              </CardInfo>
            </CardPreview>

            {/* Alerta de seguridad */}
            <InfoAlert
              severity="success"
              icon={<FontAwesomeIcon icon={faShield} />}
            >
              Tus datos están protegidos con encriptación de grado bancario
            </InfoAlert>

            {/* Formulario */}
            <Grid container spacing={2.5}>
              {/* Número de tarjeta */}
              <Grid item xs={12}>
                <StyledTextField
                  fullWidth
                  label="Número de Tarjeta"
                  value={formData.number}
                  onChange={handleChange("number")}
                  error={!!errors.number}
                  helperText={errors.number}
                  placeholder="0000 0000 0000 0000"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <FontAwesomeIcon icon={faCreditCard} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Nombre del titular */}
              <Grid item xs={12}>
                <StyledTextField
                  fullWidth
                  label="Nombre del Titular"
                  value={formData.hoder}
                  onChange={handleChange("hoder")}
                  error={!!errors.hoder}
                  helperText={errors.hoder}
                  placeholder="COMO APARECE EN LA TARJETA"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <FontAwesomeIcon icon={faUser} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Mes de expiración */}
              <Grid item xs={12} sm={4}>
                <StyledTextField
                  select
                  fullWidth
                  label="Mes"
                  value={formData.month}
                  onChange={handleChange("month")}
                  error={!!errors.month}
                  helperText={errors.month}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <FontAwesomeIcon icon={faCalendar} />
                      </InputAdornment>
                    ),
                  }}
                  SelectProps={{
                    MenuProps: {
                      PaperProps: {
                        sx: {
                          bgcolor: "#0a1929",
                          border: "1px solid rgba(7, 255, 114, 0.3)",
                          "& .MuiMenuItem-root": {
                            color: "#07ff72",
                            "&:hover": {
                              bgcolor: "rgba(7, 255, 114, 0.1)",
                            },
                            "&.Mui-selected": {
                              bgcolor: "rgba(7, 255, 114, 0.2)",
                            },
                          },
                        },
                      },
                    },
                  }}
                >
                  {months.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </StyledTextField>
              </Grid>

              {/* Año de expiración */}
              <Grid item xs={12} sm={4}>
                <StyledTextField
                  select
                  fullWidth
                  label="Año"
                  value={formData.year}
                  onChange={handleChange("year")}
                  error={!!errors.year}
                  helperText={errors.year}
                  SelectProps={{
                    MenuProps: {
                      PaperProps: {
                        sx: {
                          bgcolor: "#0a1929",
                          border: "1px solid rgba(7, 255, 114, 0.3)",
                          "& .MuiMenuItem-root": {
                            color: "#07ff72",
                            "&:hover": {
                              bgcolor: "rgba(7, 255, 114, 0.1)",
                            },
                            "&.Mui-selected": {
                              bgcolor: "rgba(7, 255, 114, 0.2)",
                            },
                          },
                        },
                      },
                    },
                  }}
                >
                  {years.map((year) => (
                    <MenuItem key={year} value={year.toString()}>
                      {year}
                    </MenuItem>
                  ))}
                </StyledTextField>
              </Grid>

              {/* CVV */}
              <Grid item xs={12} sm={4}>
                <StyledTextField
                  fullWidth
                  label="CVV"
                  value={formData.cvv}
                  onChange={handleChange("cvv")}
                  error={!!errors.cvv}
                  helperText={errors.cvv}
                  placeholder="***"
                  type="password"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <FontAwesomeIcon icon={faLock} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>

            {/* Características de seguridad */}
            <SecurityFeatures>
              <SecurityFeature>
                <FontAwesomeIcon icon={faShield} />
                <span>Encriptación SSL</span>
              </SecurityFeature>
              <SecurityFeature>
                <FontAwesomeIcon icon={faLock} />
                <span>Datos Seguros</span>
              </SecurityFeature>
              <SecurityFeature>
                <FontAwesomeIcon icon={faCheckCircle} />
                <span>PCI Compliant</span>
              </SecurityFeature>
            </SecurityFeatures>
          </ModalContent>

          {/* Botones de acción */}
          <ModalActions>
            <Stack direction="row" justifyContent="space-between" spacing={2}>
              <ActionButton
                variant="secondary"
                startIcon={<FontAwesomeIcon icon={faTimes} />}
                onClick={closedModal}
                disabled={saving}
              >
                Cancelar
              </ActionButton>

              <ActionButton
                variant="primary"
                startIcon={
                  <FontAwesomeIcon
                    icon={saving ? faBolt : faCheckCircle}
                    className={saving ? "fa-pulse" : ""}
                  />
                }
                onClick={handleSubmit}
                disabled={saving}
              >
                {saving ? "Guardando..." : "Guardar Tarjeta"}
              </ActionButton>
            </Stack>
          </ModalActions>
        </ModalContainer>
      </Fade>
    </StyledModal>
  );
};

export default MediosModal;
