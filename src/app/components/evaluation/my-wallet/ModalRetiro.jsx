import * as React from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Stack,
  Card,
  CardContent,
  IconButton,
  Alert,
  Chip,
  Avatar,
  Divider,
  Fade,
  Slide,
  Zoom,
  LinearProgress,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import Swal from "sweetalert2";
import { formatter } from "@/utils/formatDate";
import { useTheme } from "@mui/material/styles";
import Modal2FA from "../../tools/authenticator/VerificaTwoFactorAuth";
import Loading from "../../myComponents/Loading";
import { withdraw } from "@/controllers/wallet.controller";
import { useClient } from "@/hooks/useClient";
import { twoFactorAuthByEmail } from "@/controllers/twoFactorAuthentication.controller";
import { useUser } from "@/hooks/useUser";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faArrowRight, faCheckCircle, faCoins, faDollarSign, faMoneyBillWave, faNetworkWired, faTimes, faUpload, faUserCheck, faWallet } from "@fortawesome/free-solid-svg-icons";

// Styled Components con tema moderno tech - Nueva paleta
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
  maxWidth: "650px",
  maxHeight: "95vh",
  overflow: "hidden",
  borderRadius: "24px",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(18, 32, 52, 0.95) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(244, 67, 54, 0.3)",
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.6),
    0 10px 30px rgba(244, 67, 54, 0.2),
    inset 0 1px 0 rgba(244, 67, 54, 0.15)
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
      #f44336 0%, 
      #d32f2f 50%, 
      #f44336 100%)`,
    borderRadius: "24px 24px 0 0",
    boxShadow: "0 0 15px rgba(244, 67, 54, 0.6)",
  },

  [theme.breakpoints.down("sm")]: {
    margin: theme.spacing(2),
    maxWidth: "calc(100% - 32px)",
  },
}));

const ModalHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(135deg, 
    rgba(244, 67, 54, 0.15) 0%, 
    rgba(211, 47, 47, 0.08) 100%)`,
  padding: theme.spacing(3),
  borderBottom: "1px solid rgba(244, 67, 54, 0.3)",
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
  background: `linear-gradient(135deg, #f44336, #d32f2f)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#ffffff",
  fontSize: "24px",
  fontWeight: "bold",
  boxShadow: `0 8px 24px rgba(244, 67, 54, 0.4),
              0 0 20px rgba(244, 67, 54, 0.3)`,
  position: "relative",

  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: "16px",
    background: `linear-gradient(135deg, rgba(255, 255, 255, 0.3), transparent)`,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },

  "&:hover::after": {
    opacity: 1,
  },
}));

const HeaderText = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const ModalTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #f44336, #d32f2f)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.5rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.5),
  textTransform: "uppercase",
  letterSpacing: "1px",
  overflow: "visible",
  filter: "drop-shadow(0 0 10px rgba(244, 67, 54, 0.3))",
}));

const ModalSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.85,
  fontSize: "0.875rem",
  fontWeight: 500,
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
    boxShadow: `0 4px 12px rgba(244, 67, 54, 0.4),
                0 0 15px rgba(244, 67, 54, 0.3)`,
  },
}));

const ModalContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  maxHeight: "calc(95vh - 200px)",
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

const FormSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1.1rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(2),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",
  textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  height: 45,
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    backgroundColor: "rgba(7, 255, 114, 0.08)",
    border: "1px solid rgba(7, 255, 114, 0.3)",
    borderRadius: "12px",
    transition: "all 0.3s ease",

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.12)",
      borderColor: "rgba(7, 255, 114, 0.4)",
      boxShadow: "0 0 10px rgba(7, 255, 114, 0.2)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(7, 255, 114, 0.15)",
      borderColor: "#07ff72",
      boxShadow: `0 0 0 3px rgba(7, 255, 114, 0.2),
                  0 0 20px rgba(7, 255, 114, 0.3)`,
    },
  },

  "& .MuiInputLabel-root": {
    color: "#ffffff",
    opacity: 0.8,
    fontWeight: 600,
    "&.Mui-focused": {
      color: "#07ff72",
    },
  },

  "& .MuiSelect-icon": {
    color: "#07ff72",
  },

  "& input": {
    fontFamily: "monospace",
    fontSize: "1rem",
    fontWeight: "600",
  },
}));

const WalletCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(76, 175, 80, 0.12) 0%, 
    rgba(46, 125, 50, 0.06) 100%)`,
  border: "1px solid rgba(76, 175, 80, 0.4)",
  borderRadius: "16px",
  marginBottom: theme.spacing(3),
  overflow: "hidden",
  position: "relative",
  transition: "all 0.3s ease",
  boxShadow: `0 4px 16px rgba(76, 175, 80, 0.2),
              inset 0 1px 0 rgba(76, 175, 80, 0.1)`,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #4caf50, #2e7d32)`,
    boxShadow: "0 0 10px rgba(76, 175, 80, 0.5)",
  },

  "&:hover": {
    borderColor: "rgba(76, 175, 80, 0.6)",
    transform: "translateY(-2px)",
    boxShadow: `0 8px 24px rgba(76, 175, 80, 0.3),
                inset 0 1px 0 rgba(76, 175, 80, 0.15)`,
  },
}));

const WalletContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const WalletHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

const WalletAvatar = styled(Avatar)(({ theme }) => ({
  width: 50,
  height: 50,
  borderRadius: "12px",
  background: `linear-gradient(135deg, #4caf50, #2e7d32)`,
  color: "#ffffff",
  fontSize: "20px",
  fontWeight: "bold",
  border: "2px solid rgba(76, 175, 80, 0.4)",
  boxShadow: `0 4px 12px rgba(76, 175, 80, 0.3),
              0 0 15px rgba(76, 175, 80, 0.2)`,
}));

const WalletInfo = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const WalletAlias = styled(Typography)(({ theme }) => ({
  color: "#4caf50",
  fontWeight: 700,
  fontSize: "1.1rem",
  marginBottom: theme.spacing(0.5),
  textShadow: "0 0 10px rgba(76, 175, 80, 0.3)",
}));

const WalletAddress = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  fontFamily: "monospace",
  opacity: 0.8,
  wordBreak: "break-all",
}));

const WalletDetails = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: theme.spacing(2),
  marginTop: theme.spacing(2),
}));

const WalletDetailItem = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.5),
}));

const DetailLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.75rem",
  fontWeight: 600,
  textTransform: "uppercase",
  opacity: 0.7,
  letterSpacing: "0.5px",
}));

const DetailValue = styled(Typography)(({ theme }) => ({
  color: "#4caf50",
  fontSize: "0.875rem",
  fontWeight: 700,
  fontFamily: "monospace",
  textShadow: "0 0 8px rgba(76, 175, 80, 0.3)",
}));

const NetworkChip = styled(Chip)(({ theme }) => ({
  backgroundColor: "rgba(76, 175, 80, 0.2)",
  color: "#4caf50",
  border: "1px solid rgba(76, 175, 80, 0.5)",
  fontWeight: 600,
  fontSize: "0.75rem",
  height: "28px",
  borderRadius: "14px",
  boxShadow: "0 0 10px rgba(76, 175, 80, 0.3)",
}));

const WithdrawSummary = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(244, 67, 54, 0.12) 0%, 
    rgba(211, 47, 47, 0.06) 100%)`,
  border: "1px solid rgba(244, 67, 54, 0.3)",
  borderRadius: "16px",
  marginBottom: theme.spacing(3),
  overflow: "hidden",
  position: "relative",
  boxShadow: `0 4px 16px rgba(244, 67, 54, 0.2),
              inset 0 1px 0 rgba(244, 67, 54, 0.1)`,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #f44336, #d32f2f)`,
    boxShadow: "0 0 10px rgba(244, 67, 54, 0.5)",
  },
}));

const SummaryContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const SummaryRow = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(2),

  "&:last-child": {
    marginBottom: 0,
    paddingTop: theme.spacing(2),
    borderTop: "1px solid rgba(244, 67, 54, 0.3)",
    marginTop: theme.spacing(2),
  },
}));

const SummaryLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.95rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const SummaryValue = styled(Typography)(({
  theme,
  variant: valueVariant = "default",
}) => {
  const variants = {
    default: "#ffffff",
    primary: "#f44336",
    success: "#4caf50",
    warning: "#ff9800",
  };

  const color = variants[valueVariant];

  return {
    color: color,
    fontWeight: 700,
    fontSize: valueVariant === "primary" ? "1.25rem" : "1rem",
    fontFamily: "monospace",
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.5),
    textShadow: `0 0 10px ${color}60`,
  };
});

const SecurityInfo = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const SecurityAlert = styled(Alert)(({ theme, severity }) => {
  const severityColors = {
    info: {
      bg: "rgba(3, 169, 244, 0.15)",
      border: "rgba(3, 169, 244, 0.4)",
      color: "#03a9f4",
    },
    warning: {
      bg: "rgba(255, 152, 0, 0.15)",
      border: "rgba(255, 152, 0, 0.4)",
      color: "#ff9800",
    },
    error: {
      bg: "rgba(244, 67, 54, 0.15)",
      border: "rgba(244, 67, 54, 0.4)",
      color: "#f44336",
    },
  };

  const colors = severityColors[severity] || severityColors.info;

  return {
    backgroundColor: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.color,
    borderRadius: "12px",
    marginBottom: theme.spacing(1.5),

    "& .MuiAlert-icon": {
      color: colors.color,
    },

    "& .MuiAlert-message": {
      fontWeight: 600,
      fontSize: "0.875rem",
    },
  };
});

const ModalActions = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  borderTop: "1px solid rgba(7, 255, 114, 0.3)",
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.03) 0%, 
    rgba(7, 255, 114, 0.02) 100%)`,
}));

const ActionButton = styled(Button)(({
  theme,
  variant: buttonVariant = "primary",
}) => {
  const variants = {
    primary: {
      bg: "linear-gradient(135deg, #f44336 0%, #d32f2f 100%)",
      color: "#ffffff",
      hoverBg: "linear-gradient(135deg, #d32f2f 0%, #f44336 100%)",
      shadow: `0 4px 15px rgba(244, 67, 54, 0.4),
                 0 0 20px rgba(244, 67, 54, 0.2)`,
    },
    secondary: {
      bg: "transparent",
      color: "#ffffff",
      border: "2px solid rgba(7, 255, 114, 0.4)",
      hoverBg: "rgba(7, 255, 114, 0.15)",
      shadow: `0 4px 15px rgba(7, 255, 114, 0.2),
                 0 0 15px rgba(7, 255, 114, 0.15)`,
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
    minHeight: "48px",
    boxShadow: style.shadow,
    transition: "all 0.3s ease",

    "&:hover": {
      background: style.hoverBg,
      transform: "translateY(-2px)",
      boxShadow:
        buttonVariant === "primary"
          ? `0 6px 20px rgba(244, 67, 54, 0.5),
               0 0 30px rgba(244, 67, 54, 0.3)`
          : `0 6px 20px rgba(7, 255, 114, 0.3),
               0 0 25px rgba(7, 255, 114, 0.2)`,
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
});

// Configuración SweetAlert2 moderna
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

export default function ModalRetiro({
  open,
  handleClose,
  optionWE,
  dataWallet,
  callBack,
}) {
  const user = useUser();
  const { client, loading, error } = useClient();
  const [selectedAlias, setSelectedAlias] = useState("");
  const [amount, setAmount] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [type2FA, setType2FA] = useState("aplicación");
  const [process, setProcess] = useState(false);

  const theme = useTheme();

  const handleOpen2FA = () => setOpenModal(true);
  const handleClose2FA = () => setOpenModal(false);

  const handleAliasChange = (event) => {
    setSelectedAlias(event.target.value);
  };

  const handleAmountChange = (e) => {
    const inputValue = e.target.value;

    if (/^\d*\.?\d*$/.test(inputValue)) {
      setAmount(inputValue);
    } else {
      Swal.fire({
        ...swalConfig,
        text: "Solo se admiten datos numéricos",
        color: "#ffffff",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  const closeModal = () => {
    handleClose();
    setSelectedAlias("");
    setAmount("");
  };

  const selectedWallet =
    optionWE && optionWE.find((wallet) => wallet.wallet === selectedAlias);

  const postWithdraw = async () => {
    if (selectedAlias.length < 1) {
      Swal.fire({
        ...swalConfig,
        text: "Debe seleccionar una billetera",
        color: "#ffffff",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    if (amount < 1) {
      Swal.fire({
        ...swalConfig,
        text: `El valor debe ser superior a ${formatter.format(1)}`,
        color: "#ffffff",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    if (dataWallet.available < amount) {
      Swal.fire({
        ...swalConfig,
        text: "No cuenta con saldo suficiente para esta transacción",
        color: "#ffffff",
        icon: "warning",
        showConfirmButton: false,
        timer: 3000,
      });
      return;
    }

    Swal.fire({
      ...swalConfig,
      color: "#ffffff",
      icon: "info",
      title: "Confirmar Retiro Bancario",
      html: `
        <div style="text-align: left; margin: 20px 0;">
          <p><strong>Resumen del retiro:</strong></p>
          <p>• Monto: <span style="color: #f44336; font-weight: bold;">${formatter.format(
            amount,
          )}</span></p>
          <p>• Billetera destino: <span style="color: #4caf50; font-weight: bold;">${
            selectedWallet.currency
          }</span></p>
          <p>• Dirección: <span style="color: #07ff72; font-weight: bold; font-family: monospace;">${
            selectedWallet.wallet
          }</span></p>
          <p>• Red: <span style="color: #03a9f4; font-weight: bold;">${
            selectedWallet.net
          }</span></p>
          <br>
          <p style="color: #ff9800; font-size: 14px;">⚠️ Esta operación será procesada en las próximas horas y es irreversible.</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Confirmar Retiro",
      cancelButtonText: "Cancelar",
    }).then(async (response) => {
      if (response.isConfirmed) {
        if (user.auth2FAisActive) {
          setType2FA("que genera tu aplicación de autenticación");
          handleOpen2FA();
        } else {
          await twoFactorAuthByEmail(client._id);
          setType2FA("que hemos enviado a tu correo");
          handleOpen2FA();
        }
      }
    });
  };

  const handleWithdraw = async () => {
    setProcess(true);
    try {
      const resultWithdraw = await withdraw({
        fromWalletId: dataWallet._id,
        toWalletId: selectedWallet.wallet,
        amount: amount,
        idClient: client._id,
        description: `Retiro de Wallet a Wallet ${selectedWallet.net}`,
      });

      if (resultWithdraw.status) {
        Swal.fire({
          ...swalConfig,
          text: `Retiro solicitado exitosamente. Será procesado en las próximas horas. Número de transacción: ${resultWithdraw.transaction._id}`,
          icon: "success",
          color: "#ffffff",
          showConfirmButton: false,
          timer: 4000,
        }).then(() => {
          callBack();
          closeModal();
        });
      } else {
        throw new Error("Error en el retiro");
      }
    } catch (error) {
      Swal.fire({
        ...swalConfig,
        text: "Se presentó un problema durante el proceso de retiro. Por favor, intente más tarde o contacte soporte.",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 3000,
      });
    }
    setProcess(false);
    setSelectedAlias("");
    setAmount(0);
  };

  return (
    <>
      <Loading show={process} />
      <Modal2FA
        open={openModal}
        handleClose={handleClose2FA}
        callBack={handleWithdraw}
        type={type2FA}
      />

      <StyledModal
        open={open}
        onClose={closeModal}
        closeAfterTransition
        aria-labelledby="withdraw-modal-title"
      >
        <Fade in={open} timeout={400}>
          <ModalContainer>
            {/* Header */}
            <ModalHeader>
              <CloseButton onClick={closeModal}>
                <FontAwesomeIcon icon={faTimes} style={{ fontSize: "16px" }} />
              </CloseButton>

              <HeaderContent>
                <HeaderIcon>
                  <FontAwesomeIcon icon={faUpload} />
                </HeaderIcon>
                <HeaderText>
                  <ModalTitle>Retiro</ModalTitle>
                  <ModalSubtitle>
                    Retira fondos de manera segura a tu billetera externa
                  </ModalSubtitle>
                </HeaderText>
              </HeaderContent>
            </ModalHeader>

            <ModalContent>
              {/* Formulario de retiro */}
              <Slide in direction="up" timeout={600}>
                <FormSection>
                  <SectionTitle>
                    <FontAwesomeIcon icon={faWallet} />
                    Seleccionar Billetera de Destino
                  </SectionTitle>

                  <StyledTextField
                    label="Billetera registrada"
                    fullWidth
                    select
                    value={selectedAlias}
                    onChange={handleAliasChange}
                    variant="outlined"
                    margin="normal"
                  >
                    {optionWE &&
                      optionWE.map((wallet) => (
                        <MenuItem key={wallet.wallet} value={wallet.wallet}>
                          {wallet.alias} ({wallet.currency} - {wallet.net})
                        </MenuItem>
                      ))}
                  </StyledTextField>
                </FormSection>
              </Slide>

              {/* Información de la billetera seleccionada */}
              {selectedAlias && selectedWallet && (
                <Zoom in timeout={800}>
                  <WalletCard>
                    <WalletContent>
                      <SectionTitle>
                        <FontAwesomeIcon icon={faUserCheck} />
                        Billetera de Destino
                      </SectionTitle>

                      <WalletHeader>
                        <WalletAvatar>
                          <FontAwesomeIcon icon={faWallet} />
                        </WalletAvatar>
                        <WalletInfo>
                          <WalletAlias>{selectedWallet.alias}</WalletAlias>
                          <WalletAddress>{selectedWallet.wallet}</WalletAddress>
                        </WalletInfo>
                        <NetworkChip
                          label={selectedWallet.net}
                          icon={<FontAwesomeIcon icon={faNetworkWired} />}
                        />
                      </WalletHeader>

                      <WalletDetails>
                        <WalletDetailItem>
                          <DetailLabel>Moneda</DetailLabel>
                          <DetailValue>{selectedWallet.currency}</DetailValue>
                        </WalletDetailItem>
                        <WalletDetailItem>
                          <DetailLabel>Red</DetailLabel>
                          <DetailValue>{selectedWallet.net}</DetailValue>
                        </WalletDetailItem>
                      </WalletDetails>
                    </WalletContent>
                  </WalletCard>
                </Zoom>
              )}

              {/* Campo de monto */}
              <Slide in direction="up" timeout={1000}>
                <FormSection>
                  <SectionTitle>
                    <FontAwesomeIcon icon={faDollarSign} />
                    Monto a Retirar
                  </SectionTitle>

                  <StyledTextField
                    label="Valor a retirar"
                    fullWidth
                    value={amount}
                    onChange={handleAmountChange}
                    variant="outlined"
                    type="number"
                    placeholder="0.00"
                    inputProps={{ min: "1", step: "0.01" }}
                  />
                </FormSection>
              </Slide>

              {/* Resumen del retiro */}
              {amount > 0 && selectedWallet && (
                <Fade in timeout={1200}>
                  <WithdrawSummary>
                    <SummaryContent>
                      <SectionTitle>
                        <FontAwesomeIcon icon={faMoneyBillWave} />
                        Resumen del Retiro
                      </SectionTitle>

                      <SummaryRow>
                        <SummaryLabel>
                          <FontAwesomeIcon icon={faWallet} />
                          Saldo disponible:
                        </SummaryLabel>
                        <SummaryValue variant="success">
                          {formatter.format(dataWallet.available || 0)}
                        </SummaryValue>
                      </SummaryRow>

                      <SummaryRow>
                        <SummaryLabel>
                          <FontAwesomeIcon icon={faArrowDown} />
                          Monto a retirar:
                        </SummaryLabel>
                        <SummaryValue variant="primary">
                          <FontAwesomeIcon icon={faCoins} />
                          {formatter.format(amount)}
                        </SummaryValue>
                      </SummaryRow>

                      <SummaryRow>
                        <SummaryLabel>
                          <FontAwesomeIcon icon={faCheckCircle} />
                          Saldo restante:
                        </SummaryLabel>
                        <SummaryValue
                          variant={
                            (dataWallet.available || 0) - amount >= 0
                              ? "success"
                              : "primary"
                          }
                        >
                          {formatter.format(
                            (dataWallet.available || 0) - amount,
                          )}
                        </SummaryValue>
                      </SummaryRow>
                    </SummaryContent>
                  </WithdrawSummary>
                </Fade>
              )}
            </ModalContent>

            {/* Botones de acción */}
            <ModalActions>
              <Stack direction="row" justifyContent="space-between" spacing={2}>
                <ActionButton
                  variant="secondary"
                  startIcon={<FontAwesomeIcon icon={faTimes} />}
                  onClick={closeModal}
                >
                  Cancelar
                </ActionButton>

                <ActionButton
                  variant="primary"
                  startIcon={<FontAwesomeIcon icon={faArrowRight} />}
                  onClick={postWithdraw}
                  disabled={
                    !selectedWallet ||
                    amount < 1 ||
                    (dataWallet.available || 0) < amount
                  }
                >
                  Confirmar Retiro
                </ActionButton>
              </Stack>
            </ModalActions>
          </ModalContainer>
        </Fade>
      </StyledModal>
    </>
  );
}
