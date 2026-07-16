import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  IconButton,
  Typography,
  Alert,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import * as Tabler from "@tabler/icons-react";
import ButtonCustomer from "../customs/Button";
import CustomTextInput from "../customs/CustomTextInput";
import { resetPassword } from "@/controllers/users.controller";
import { COLORS } from "@/utils/Colors";

// Crear tema personalizado para el modal oscuro
const darkModalTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: COLORS.primary, // Amarillo/dorado
    },
    success: {
      main: "#10b981",
    },
    error: {
      main: "#ef4444",
    },
    background: {
      paper: "#122034",
    },
    text: {
      primary: "#ffffff",
      secondary: "rgba(255, 255, 255, 0.7)",
    },
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            color: "white",
            "& fieldset": {
              borderColor: "rgba(7, 255, 114, 0.23)",
            },
            "&:hover fieldset": {
              borderColor: "rgba(7, 255, 114, 0.4)",
            },
            "&.Mui-focused fieldset": {
              borderColor: COLORS.primary,
            },
          },
          "& .MuiInputLabel-root": {
            color: "rgba(255, 255, 255, 0.7)",
          },
          "& .MuiInputBase-input": {
            color: "white",
          },
          "& .MuiInputBase-input::placeholder": {
            color: "rgba(255, 255, 255, 0.5)",
            opacity: 1,
          },
          "& .MuiFormHelperText-root": {
            color: "rgba(255, 255, 255, 0.7)",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: "rgba(255, 255, 255, 0.7)",
          "&:hover": {
            color: "white",
            backgroundColor: "#122034",
          },
        },
      },
    },
  },
});

const ChangePasswordModal = ({ open, onClose, user, token }) => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Validar contraseñas
  const validatePasswords = () => {
    const newErrors = {};

    if (!formData.currentPassword) {
      newErrors.currentPassword = "La contraseña actual es requerida";
    }

    if (!formData.newPassword) {
      newErrors.newPassword = "La nueva contraseña es requerida";
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = "La contraseña debe tener al menos 8 caracteres";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirma tu nueva contraseña";
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }

    if (
      formData.currentPassword &&
      formData.newPassword &&
      formData.currentPassword === formData.newPassword
    ) {
      newErrors.newPassword =
        "La nueva contraseña debe ser diferente a la actual";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar cambios en los inputs
  const handleChange = (field) => (e) => {
    setFormData({
      ...formData,
      [field]: e.target.value,
    });
    // Limpiar error del campo al escribir
    if (errors[field]) {
      setErrors({
        ...errors,
        [field]: "",
      });
    }
  };

  // Manejar envío del formulario
  const handleSubmit = async () => {
    if (!validatePasswords()) return;

    setLoading(true);
    try {
      // Simular llamada API (reemplaza con tu lógica)
      const result = await resetPassword(
        formData.currentPassword,
        user,
        formData.newPassword,
        token
      );

      if (result.status === "success") {
        setShowSuccess(true);

        // Limpiar formulario y cerrar después de 2 segundos
        setTimeout(() => {
          handleClose();
        }, 1000);
      } else {
        setErrors({
          ...errors,
          submit:
            "Error al cambiar la contraseña, la contraseña no puede ser igual a la anterior.",
        });
      }
    } catch (error) {
      setErrors({
        ...errors,
        submit: error.message || "Error al cambiar la contraseña",
      });
    } finally {
      setLoading(false);
    }
  };

  // Cerrar modal y limpiar estado
  const handleClose = () => {
    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setErrors({});
    setShowSuccess(false);
    onClose();
  };

  return (
    <ThemeProvider theme={darkModalTheme}>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            background: `linear-gradient(145deg, 
              rgba(18, 32, 52, 0.95) 0%, 
              rgba(18, 32, 52, 0.9) 100%)`,
            color: "white",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
          },
        }}
      >
        {/* Header */}
        <DialogTitle>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Box display="flex" alignItems="center" gap={1}>
              <Tabler.IconLock size={24} color="white" />
              <Typography variant="h6" component="span" sx={{ color: "white" }}>
                Cambiar Contraseña
              </Typography>
            </Box>
            <IconButton
              onClick={handleClose}
              disabled={loading}
              size="small"
              sx={{
                color: "rgba(255, 255, 255, 0.7)",
                "&:hover": {
                  color: "white",
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                },
              }}
            >
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>

        {/* Content */}
        <DialogContent
          dividers
          sx={{
            borderColor: "rgba(255, 255, 255, 0.1)",
          }}
        >
          <Box sx={{ pt: 1 }}>
            {showSuccess && (
              <Alert severity="success" sx={{ mb: 3 }}>
                ¡Contraseña cambiada exitosamente!
              </Alert>
            )}

            {errors.submit && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {errors.submit}
              </Alert>
            )}

            {/* Contraseña actual */}
            <Box sx={{ mb: 2 }}>
              <CustomTextInput
                label="Contraseña Actual"
                labelIcon={<Tabler.IconKey size={20} color="white" />}
                type="password"
                value={formData.currentPassword}
                onChange={handleChange("currentPassword")}
                placeholder="Ingresa tu contraseña actual"
                required
                showPasswordToggle
                error={errors.currentPassword}
                disabled={loading || showSuccess}
                fullWidth
                sx={{
                  "& .MuiTypography-root": {
                    color: "white",
                  },
                }}
              />
            </Box>

            {/* Nueva contraseña */}
            <Box sx={{ mb: 2 }}>
              <CustomTextInput
                label="Nueva Contraseña"
                labelIcon={<Tabler.IconLockPlus size={20} color="white" />}
                type="password"
                value={formData.newPassword}
                onChange={handleChange("newPassword")}
                placeholder="Ingresa tu nueva contraseña"
                required
                showPasswordToggle
                error={errors.newPassword}
                disabled={loading || showSuccess}
                tooltipText="La contraseña debe tener al menos 8 caracteres"
                showTooltip
                fullWidth
                sx={{
                  "& .MuiTypography-root": {
                    color: "white",
                  },
                }}
              />
            </Box>

            {/* Confirmar contraseña */}
            <Box sx={{ mb: 2 }}>
              <CustomTextInput
                label="Confirmar Nueva Contraseña"
                labelIcon={<Tabler.IconLockCheck size={20} color="white" />}
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange("confirmPassword")}
                placeholder="Confirma tu nueva contraseña"
                required
                showPasswordToggle
                error={errors.confirmPassword}
                success={
                  formData.confirmPassword &&
                  formData.newPassword === formData.confirmPassword &&
                  !errors.confirmPassword
                }
                disabled={loading || showSuccess}
                fullWidth
                sx={{
                  "& .MuiTypography-root": {
                    color: "white",
                  },
                }}
              />
            </Box>

            {/* Información adicional */}
            <Box
              sx={{
                mt: 2,
                p: 2,
                bgcolor: "rgba(255, 255, 255, 0.05)",
                borderRadius: 1,
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <Typography
                variant="caption"
                sx={{ color: "rgba(255, 255, 255, 0.8)" }}
              >
                <strong>Requisitos de seguridad:</strong>
                <br />
                • Mínimo 8 caracteres
                <br />
                • Debe ser diferente a tu contraseña actual
                <br />• Se recomienda usar mayúsculas, minúsculas y números
              </Typography>
            </Box>
          </Box>
        </DialogContent>

        {/* Actions */}
        <DialogActions
          sx={{
            p: 2,
            gap: 1,
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <ButtonCustomer
            variant="outlined"
            color="inherit"
            onClick={handleClose}
            disabled={loading}
            rounded="md"
            sx={{
              color: "white",
              borderColor: "rgba(255, 255, 255, 0.3)",
              "&:hover": {
                borderColor: "white",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
              },
            }}
          >
            Cancelar
          </ButtonCustomer>
          <ButtonCustomer
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            loading={loading}
            disabled={showSuccess}
            iconLeft="IconDeviceFloppy"
            rounded="md"
            sx={{
              backgroundColor: COLORS.primary,
              color: "#122034",
              "&:hover": {
                backgroundColor: COLORS.primary_dark,
              },
            }}
          >
            Guardar Cambios
          </ButtonCustomer>
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  );
};

export default ChangePasswordModal;
