import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
  Divider,
  Box,
  InputAdornment,
  Alert,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { formatter } from "@/utils/formatDate";
import Loading from "../../myComponents/Loading";
import { withdrawAccount } from "@/controllers/accounts.controller";
import Swal from "sweetalert2";
import Cookies from "js-cookie";
import { useClient } from "@/hooks/useClient";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { COLORS } from "@/utils/Colors";
import { faCoins, faDollarSign, faPercent, faWallet } from "@fortawesome/free-solid-svg-icons";

// Styled Components con tema dark Veltrix Funding
const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    background: `linear-gradient(145deg, 
      rgba(12, 9, 1, 0.98) 0%, 
      rgba(12, 9, 1, 0.95) 100%)`,
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(7, 255, 114, 0.3)",
    borderRadius: "20px",
    boxShadow: `
      0 20px 40px rgba(0, 0, 0, 0.5),
      0 10px 20px rgba(7, 255, 114, 0.1),
      inset 0 1px 0 rgba(7, 255, 114, 0.1)
    `,
    position: "relative",
    overflow: "hidden",
    maxWidth: "450px",
    width: "100%",

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "4px",
      background: `linear-gradient(90deg, 
        ${COLORS.primary_light} 0%, 
        ${COLORS.primary} 50%, 
        ${COLORS.primary_light} 100%)`,
      borderRadius: "20px 20px 0 0",
    },
  },

  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    backdropFilter: "blur(4px)",
  },
}));

const ModalTitle = styled(DialogTitle)(({ theme }) => ({
  background: `linear-gradient(135deg, ${COLORS.primary_light}, ${COLORS.primary})`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.5rem",
  textAlign: "center",
  padding: theme.spacing(3, 3, 2, 3),
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
}));

const ModalContent = styled(DialogContent)(({ theme }) => ({
  padding: theme.spacing(0, 3, 2, 3),
  color: "#f7f7f7",
}));

const ModalActions = styled(DialogActions)(({ theme }) => ({
  padding: theme.spacing(2, 3, 3, 3),
  justifyContent: "center",
  gap: theme.spacing(2),
}));

const StyledDivider = styled(Divider)(({ theme }) => ({
  borderColor: "rgba(7, 255, 114, 0.3)",
  margin: theme.spacing(0, -3, 2, -3),
}));

const InputContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const InputLabel = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  fontWeight: 600,
  fontSize: "0.875rem",
  marginBottom: theme.spacing(1),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    color: "#f7f7f7",
    fontSize: "1.1rem",
    fontWeight: 600,
    height: 45,
    backgroundColor: "rgba(7, 255, 114, 0.05)",
    "& fieldset": {
      borderColor: "rgba(7, 255, 114, 0.3)",
      borderWidth: "2px",
    },
    "&:hover fieldset": {
      borderColor: "rgba(7, 255, 114, 0.5)",
    },
    "&.Mui-focused fieldset": {
      borderColor: COLORS.primary,
    },
    "& input": {
      textAlign: "center",
      fontSize: "1.2rem",
      fontWeight: 700,
    },
  },
  "& .MuiInputAdornment-root": {
    color: COLORS.primary,
    "& .MuiTypography-root": {
      color: COLORS.primary,
      fontSize: "1.2rem",
      fontWeight: 700,
    },
  },
}));

const InfoBox = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.1) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.25)",
  borderRadius: "12px",
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

const InfoRow = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(1),
  "&:last-child": {
    marginBottom: 0,
  },
}));

const InfoLabel = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  fontSize: "0.875rem",
  fontWeight: 500,
  opacity: 0.9,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
}));

const InfoValue = styled(Typography)(({ theme, highlight = false }) => ({
  color: highlight ? COLORS.primary : "#f7f7f7",
  fontSize: highlight ? "1.1rem" : "0.875rem",
  fontWeight: highlight ? 700 : 600,
}));

const ActionButton = styled(Button)(({
  theme,
  variant: buttonVariant = "primary",
}) => {
  const variants = {
    primary: {
      bg: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primary_dark} 100%)`,
      color: "#122034",
      hoverBg: `linear-gradient(135deg, ${COLORS.primary_dark} 0%, ${COLORS.primary} 100%)`,
      shadow: "0 4px 15px rgba(7, 255, 114, 0.4)",
    },
    secondary: {
      bg: "transparent",
      color: "#f7f7f7",
      border: "2px solid rgba(7, 255, 114, 0.4)",
      hoverBg: "rgba(7, 255, 114, 0.1)",
      shadow: "none",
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
    minWidth: "140px",
    boxShadow: style.shadow,
    transition: "all 0.3s ease",
    "&:hover": {
      background: style.hoverBg,
      transform: "translateY(-2px)",
      boxShadow:
        buttonVariant === "primary"
          ? "0 6px 20px rgba(7, 255, 114, 0.5)"
          : "0 4px 12px rgba(7, 255, 114, 0.2)",
    },
    "&:active": {
      transform: "translateY(0)",
    },
  };
});

const WarningAlert = styled(Alert)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.1)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  color: COLORS.primary_dark,
  borderRadius: "8px",
  marginBottom: theme.spacing(2),
  "& .MuiAlert-icon": {
    color: COLORS.primary_dark,
  },
}));

// Configuración personalizada para SweetAlert2 - TEMA DARK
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

// Inyectar estilos CSS personalizados para SweetAlert2 - TEMA DARK
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    .custom-swal-popup-dark {
      border-radius: 16px !important;
      background: #122034 !important;
      border: 1px solid rgba(7, 255, 114, 0.3) !important;
      font-family: inherit !important;
    }
    .custom-swal-title-dark {
      color: #f7f7f7 !important;
      font-weight: 600 !important;
    }
    .custom-swal-content-dark {
      color: #f7f7f7 !important;
    }
    .custom-swal-confirm-dark {
      background: linear-gradient(135deg, ${COLORS.primary_light} 0%, ${COLORS.primary} 100%) !important;
      color: #122034 !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
      margin: 0 8px !important;
    }
    .custom-swal-cancel-dark {
      background: transparent !important;
      color: #f7f7f7 !important;
      border: 2px solid rgba(7, 255, 114, 0.3) !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 500 !important;
      margin: 0 8px !important;
    }
  `;
  document.head.appendChild(style);
}

export default function RetiroModal({
  open,
  onClose,
  dataAccount,
  dataAccountVelum,
  callBack,
}) {
  const [valor, setValor] = useState("");
  const [loadingStatus, setLoadingStatus] = useState(false);
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();

  const porcentaje = 80; // Porcentaje a pagar
  const valorNumerico = parseFloat(valor) || 0;
  const withdrawal = (valorNumerico * porcentaje) / 100;

  const handleWithdrawal = () => {
    if (valorNumerico <= 0) {
      Swal.fire({
        ...swalConfig,
        text: "Debe ingresar un monto válido para el retiro",
        color: "#ffffff",
        icon: "error",
        showConfirmButton: false,
        timer: 2500,
      });
      return;
    }

    if (dataAccountVelum.balance - withdrawal < dataAccount.capital) {
      Swal.fire({
        ...swalConfig,
        text: "Su retiro no puede afectar la base de capital de su cuenta",
        color: "#ffffff",
        icon: "error",
        showConfirmButton: false,
        timer: 3500,
      });
      return;
    }

    Swal.fire({
      ...swalConfig,
      color: "#ffffff",
      icon: "question",
      title: "¿Confirma este retiro?",
      html: `
        <p style="color: #f7f7f7; margin-bottom: 16px;">
          Usted va a efectuar un retiro de saldo de su cuenta Fondeada con ID 
          <strong style="color: ${COLORS.primary};">${
            dataAccount.account
          }</strong>
        </p>
        <p style="color: #f7f7f7; margin-bottom: 16px;">
          Monto a retirar: <strong style="color: ${
            COLORS.primary
          };">${formatter.format(valor)}</strong>
        </p>
        <p style="color: #f7f7f7; font-size: 0.9em; opacity: 0.8;">
          Si está seguro de esta operación confirme, de lo contrario cancele.
        </p>
      `,
      showCancelButton: true,
      showConfirmButton: true,
      confirmButtonText: "Confirmar Retiro",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    }).then(async (response) => {
      if (response.isConfirmed) {
        processWithdrawal();
      }
    });
  };

  const processWithdrawal = async () => {
    onClose();
    setLoadingStatus(true);

    try {
      const result = await withdrawAccount(
        token,
        dataAccount.account,
        valorNumerico * -1,
        `Retiro cuenta ID ${dataAccount.account}`,
        "withdraw",
        client._id,
      );

      setLoadingStatus(false);

      if (result.status) {
        Swal.fire({
          ...swalConfig,
          text: "Estamos procesando tu retiro. Validaremos la solicitud y procederemos con la aprobación en las próximas horas.",
          icon: "success",
          color: "#ffffff",
          showConfirmButton: false,
          timer: 3000,
        }).then(() => {
          callBack();
          setValor("");
        });
      } else {
        Swal.fire({
          ...swalConfig,
          text: result.message || "Error al procesar el retiro",
          color: "#ffffff",
          icon: "error",
          showConfirmButton: false,
          timer: 2500,
        });
      }
    } catch (error) {
      setLoadingStatus(false);
      Swal.fire({
        ...swalConfig,
        text: "Error inesperado al procesar el retiro",
        color: "#ffffff",
        icon: "error",
        showConfirmButton: false,
        timer: 2500,
      });
    }
  };

  const handleClose = () => {
    onClose();
    setValor("");
  };

  return (
    <>
      <Loading show={loadingStatus} />
      <StyledDialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        sx={{ zIndex: 2 }}
      >
        <ModalTitle>
          <FontAwesomeIcon icon={faCoins} style={{ color: COLORS.primary }} />
          Solicitar Retiro
        </ModalTitle>

        <StyledDivider />

        <ModalContent>
          <InputContainer>
            <InputLabel>
              <FontAwesomeIcon
                icon={faDollarSign}
                style={{ color: COLORS.primary }}
              />
              Valor a retirar
            </InputLabel>
            <StyledTextField
              variant="outlined"
              fullWidth
              type="number"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="0.00"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography variant="h6">$</Typography>
                  </InputAdornment>
                ),
              }}
            />
          </InputContainer>

          <InfoBox>
            <InfoRow>
              <InfoLabel>
                <FontAwesomeIcon icon={faCoins} style={{ fontSize: "12px" }} />
                Retiro solicitado:
              </InfoLabel>
              <InfoValue>{formatter.format(valor)}</InfoValue>
            </InfoRow>

            <InfoRow>
              <InfoLabel>
                <FontAwesomeIcon
                  icon={faPercent}
                  style={{ fontSize: "12px" }}
                />
                Porcentaje a Pagar:
              </InfoLabel>
              <InfoValue>{porcentaje}%</InfoValue>
            </InfoRow>

            <InfoRow>
              <InfoLabel>
                <FontAwesomeIcon icon={faWallet} style={{ fontSize: "12px" }} />
                Retiro trader:
              </InfoLabel>
              <InfoValue highlight>{formatter.format(withdrawal)}</InfoValue>
            </InfoRow>

            {valorNumerico > 0 && (
              <InfoRow>
                <InfoLabel>
                  <FontAwesomeIcon
                    icon={faCoins}
                    style={{ fontSize: "12px" }}
                  />
                  Balance Final:
                </InfoLabel>
                <InfoValue>
                  {formatter.format((dataAccountVelum?.balance || 0) - valor)}
                </InfoValue>
              </InfoRow>
            )}
          </InfoBox>
        </ModalContent>

        <ModalActions>
          <ActionButton
            variant="primary"
            onClick={handleWithdrawal}
            disabled={valorNumerico <= 0}
          >
            Aplicar Retiro
          </ActionButton>

          <ActionButton variant="secondary" onClick={handleClose}>
            Cancelar
          </ActionButton>
        </ModalActions>
      </StyledDialog>
    </>
  );
}
