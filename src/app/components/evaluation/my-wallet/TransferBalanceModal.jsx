import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Modal,
  TextField,
  IconButton,
  Card,
  CardContent,
  Alert,
  Stack,
  Fade,
  Slide,
  Zoom,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTheme } from "@mui/material/styles";
import { formatter } from "@/utils/formatDate";
import Swal from "sweetalert2";
import Loading from "../../myComponents/Loading";
import Modal2FA from "../../tools/authenticator/VerificaTwoFactorAuth";
import { moveWalletInternal } from "@/controllers/wallet.controller";
import { useClient } from "@/hooks/useClient";
import { useUser } from "@/hooks/useUser";
import { twoFactorAuthByEmail } from "@/controllers/twoFactorAuthentication.controller";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faArrowRight, faArrowsRotate, faArrowUp, faBalanceScale, faBolt, faCheckCircle, faCoins, faDollarSign, faExchange, faMoneyBillTransfer, faTimes } from "@fortawesome/free-solid-svg-icons";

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
  maxWidth: "600px",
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
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  padding: theme.spacing(3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.3)",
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
  color: "#122034",
  fontSize: "24px",
  fontWeight: "bold",
  boxShadow: `0 8px 24px rgba(7, 255, 114, 0.4),
              0 0 20px rgba(7, 255, 114, 0.3)`,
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
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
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
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",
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

const BalanceSection = styled(Box)(({ theme }) => ({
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

const BalanceCard = styled(Card)(({
  theme,
  variant: cardVariant = "available",
}) => {
  const variants = {
    available: {
      bg: "linear-gradient(145deg, rgba(76, 175, 80, 0.15) 0%, rgba(46, 125, 50, 0.08) 100%)",
      border: "rgba(76, 175, 80, 0.4)",
      accent: "#4caf50",
    },
    balance: {
      bg: "linear-gradient(145deg, rgba(7, 255, 114, 0.15) 0%, rgba(7, 255, 114, 0.08) 100%)",
      border: "rgba(7, 255, 114, 0.4)",
      accent: "#07ff72",
    },
  };

  const colors = variants[cardVariant];

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    marginBottom: theme.spacing(2),
    overflow: "hidden",
    position: "relative",
    transition: "all 0.3s ease",
    boxShadow: `0 4px 16px ${colors.accent}20,
                  inset 0 1px 0 ${colors.accent}15`,

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "2px",
      background: `linear-gradient(90deg, ${colors.accent}, ${colors.accent}cc)`,
      boxShadow: `0 0 10px ${colors.accent}60`,
    },

    "&:hover": {
      borderColor: `${colors.accent}80`,
      transform: "translateY(-2px)",
      boxShadow: `0 8px 24px ${colors.accent}30,
                    inset 0 1px 0 ${colors.accent}25`,
    },
  };
});

const BalanceContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const BalanceIcon = styled(Box)(({ theme, color }) => ({
  width: "50px",
  height: "50px",
  borderRadius: "12px",
  background: `${color}20`,
  border: `2px solid ${color}60`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: color,
  fontSize: "20px",
  boxShadow: `0 0 15px ${color}40`,
}));

const BalanceInfo = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const BalanceLabel = styled(Typography)(({ theme, color }) => ({
  color: color,
  fontWeight: 700,
  fontSize: "0.95rem",
  textTransform: "uppercase",
  letterSpacing: "1px",
  marginBottom: theme.spacing(0.5),
  textShadow: `0 0 10px ${color}60`,
}));

const BalanceAmount = styled(Typography)(({ theme, color }) => ({
  color: color,
  fontWeight: 800,
  fontSize: "1.5rem",
  fontFamily: "monospace",
  lineHeight: 1.2,
  textShadow: `0 0 15px ${color}50`,
}));

const TransferDirection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(3),
  position: "relative",
}));

const DirectionArrow = styled(Box)(({ theme }) => ({
  width: "60px",
  height: "60px",
  borderRadius: "50%",
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#122034",
  fontSize: "24px",
  fontWeight: "bold",
  boxShadow: `0 8px 24px rgba(7, 255, 114, 0.4),
              0 0 20px rgba(7, 255, 114, 0.3)`,
  animation: "pulse 2s ease-in-out infinite",

  "@keyframes pulse": {
    "0%, 100%": {
      transform: "scale(1)",
    },
    "50%": {
      transform: "scale(1.1)",
    },
  },
}));

const DirectionLabel = styled(Typography)(({ theme }) => ({
  position: "absolute",
  top: "100%",
  left: "50%",
  transform: "translateX(-50%)",
  marginTop: theme.spacing(1),
  color: "#07ff72",
  fontSize: "0.875rem",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  whiteSpace: "nowrap",
  textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
}));

const AmountSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    backgroundColor: "rgba(7, 255, 114, 0.08)",
    border: "1px solid rgba(7, 255, 114, 0.3)",
    borderRadius: "12px",
    fontSize: "1.1rem",
    fontWeight: 600,
    height: 45,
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

    "& input": {
      textAlign: "center",
      fontFamily: "monospace",
      fontSize: "1.25rem",
      fontWeight: "bold",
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
}));

const TransferSummary = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.08) 0%, 
    rgba(7, 255, 114, 0.03) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "16px",
  marginBottom: theme.spacing(3),
  overflow: "hidden",
  position: "relative",
  boxShadow: `0 4px 16px rgba(7, 255, 114, 0.15),
              inset 0 1px 0 rgba(7, 255, 114, 0.1)`,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #07ff72, #05cc5c)`,
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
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
    borderTop: "1px solid rgba(7, 255, 114, 0.3)",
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
    primary: "#07ff72",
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
    success: {
      bg: "rgba(76, 175, 80, 0.15)",
      border: "rgba(76, 175, 80, 0.4)",
      color: "#4caf50",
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
      bg: "linear-gradient(135deg, #07ff72 0%, #05cc5c 100%)",
      color: "#122034",
      hoverBg: "linear-gradient(135deg, #05cc5c 0%, #07ff72 100%)",
      shadow: `0 4px 15px rgba(7, 255, 114, 0.4),
                 0 0 20px rgba(7, 255, 114, 0.2)`,
    },
    secondary: {
      bg: "transparent",
      color: "#f44336",
      border: "2px solid rgba(244, 67, 54, 0.4)",
      hoverBg: "rgba(244, 67, 54, 0.15)",
      shadow: `0 4px 15px rgba(244, 67, 54, 0.2),
                 0 0 15px rgba(244, 67, 54, 0.15)`,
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
          ? `0 6px 20px rgba(7, 255, 114, 0.5),
               0 0 30px rgba(7, 255, 114, 0.3)`
          : `0 6px 20px rgba(244, 67, 54, 0.3),
               0 0 25px rgba(244, 67, 54, 0.2)`,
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

const TransferBalanceModal = ({ open, handleClose, dataWallet, callBack }) => {
  const theme = useTheme();
  const { client, loading, error } = useClient();
  const user = useUser();
  const [amountMove, setAmountMove] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [process, setProcess] = useState(false);
  const [type2FA, setType2FA] = useState("aplicación");

  const handleOpen2FA = () => setOpenModal(true);
  const handleClose2FA = () => setOpenModal(false);

  const postMove = async () => {
    if (amountMove < 1) {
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

    if ((dataWallet.available || 0) < amountMove) {
      Swal.fire({
        ...swalConfig,
        text: "No cuenta con saldo suficiente en disponible para esta operación",
        color: "#ffffff",
        icon: "warning",
        showConfirmButton: false,
        timer: 3000,
      });
      return;
    }

    Swal.fire({
      ...swalConfig,
      icon: "info",
      title: "Confirmar Traslado de Fondos",
      color: "#ffffff",
      html: `
        <div style="text-align: left; margin: 20px 0;">
          <p><strong>Resumen del traslado:</strong></p>
          <p>• Origen: <span style="color: #4caf50; font-weight: bold;">Disponible</span></p>
          <p>• Destino: <span style="color: #07ff72; font-weight: bold;">Balance</span></p>
          <p>• Monto: <span style="color: #07ff72; font-weight: bold;">${formatter.format(
            amountMove,
          )}</span></p>
          <br>
          <p style="color: #ffffff; font-size: 14px;">Esta operación trasladará fondos de tu saldo disponible a tu balance principal.</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Confirmar Traslado",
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

  const handleMoveAvilableToBalance = async () => {
    setProcess(true);
    try {
      const resultTransfer = await moveWalletInternal({
        idWallet: dataWallet._id,
        amount: amountMove,
        idClient: client._id,
        description: `Traslado de disponible a balance Wallet Interna`,
      });

      if (resultTransfer.status) {
        Swal.fire({
          ...swalConfig,
          text: `Traslado realizado exitosamente. Número de transacción: ${resultTransfer.transaction._id}`,
          icon: "success",
          color: "#ffffff",
          showConfirmButton: false,
          timer: 3000,
        }).then(() => {
          callBack();
          closeModal();
        });
      } else {
        throw new Error("Error en el traslado");
      }
    } catch (error) {
      Swal.fire({
        ...swalConfig,
        text: "Se presentó un problema durante el traslado. Por favor, intente más tarde o contacte soporte.",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 3000,
      });
    }
    setProcess(false);
    setAmountMove(0);
  };

  const handleAmountChange = (e) => {
    const inputValue = e.target.value;

    if (/^\d*\.?\d*$/.test(inputValue)) {
      setAmountMove(inputValue);
    } else {
      Swal.fire({
        ...swalConfig,
        text: "Solo se admiten datos numéricos",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  const closeModal = () => {
    handleClose();
    setAmountMove(0);
  };

  return (
    <>
      <Loading show={process} />
      <Modal2FA
        open={openModal}
        handleClose={handleClose2FA}
        callBack={handleMoveAvilableToBalance}
        type={type2FA}
      />

      <StyledModal
        open={open}
        onClose={closeModal}
        closeAfterTransition
        aria-labelledby="balance-transfer-modal-title"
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
                  <FontAwesomeIcon icon={faArrowsRotate} />
                </HeaderIcon>
                <HeaderText>
                  <ModalTitle>Traslado de Fondos</ModalTitle>
                  <ModalSubtitle>
                    Mueve fondos entre tus cuentas disponible y balance
                  </ModalSubtitle>
                </HeaderText>
              </HeaderContent>
            </ModalHeader>

            <ModalContent>
              {/* Información de balances */}
              <Slide in direction="up" timeout={600}>
                <BalanceSection>
                  <SectionTitle>
                    <FontAwesomeIcon icon={faBalanceScale} />
                    Estado Actual de Cuentas
                  </SectionTitle>

                  <BalanceCard variant="available">
                    <BalanceContent>
                      <BalanceIcon color="#4caf50">
                        <FontAwesomeIcon icon={faCheckCircle} />
                      </BalanceIcon>
                      <BalanceInfo>
                        <BalanceLabel color="#4caf50">
                          Disponible (Origen)
                        </BalanceLabel>
                        <BalanceAmount color="#4caf50">
                          {formatter.format(dataWallet.available || 0)}
                        </BalanceAmount>
                      </BalanceInfo>
                    </BalanceContent>
                  </BalanceCard>

                  <BalanceCard variant="balance">
                    <BalanceContent>
                      <BalanceIcon color="#07ff72">
                        <FontAwesomeIcon icon={faBalanceScale} />
                      </BalanceIcon>
                      <BalanceInfo>
                        <BalanceLabel color="#07ff72">
                          Balance (Destino)
                        </BalanceLabel>
                        <BalanceAmount color="#07ff72">
                          {formatter.format(dataWallet.balance || 0)}
                        </BalanceAmount>
                      </BalanceInfo>
                    </BalanceContent>
                  </BalanceCard>
                </BalanceSection>
              </Slide>

              {/* Dirección del traslado */}
              <Zoom in timeout={800}>
                <TransferDirection>
                  <DirectionArrow>
                    <FontAwesomeIcon icon={faArrowDown} />
                  </DirectionArrow>
                  <DirectionLabel>Disponible → Balance</DirectionLabel>
                </TransferDirection>
              </Zoom>

              {/* Campo de monto */}
              <Slide in direction="up" timeout={1000}>
                <AmountSection>
                  <SectionTitle>
                    <FontAwesomeIcon icon={faDollarSign} />
                    Monto a Trasladar
                  </SectionTitle>

                  <StyledTextField
                    fullWidth
                    label="Valor a trasladar"
                    value={amountMove}
                    onChange={handleAmountChange}
                    type="number"
                    placeholder="0.00"
                    inputProps={{ min: "1", step: "0.01" }}
                  />
                </AmountSection>
              </Slide>

              {/* Resumen del traslado */}
              {amountMove > 0 && (
                <Fade in timeout={1200}>
                  <TransferSummary>
                    <SummaryContent>
                      <SectionTitle>
                        <FontAwesomeIcon icon={faMoneyBillTransfer} />
                        Resumen del Traslado
                      </SectionTitle>

                      <SummaryRow>
                        <SummaryLabel>
                          <FontAwesomeIcon icon={faArrowUp} />
                          Disponible actual:
                        </SummaryLabel>
                        <SummaryValue variant="success">
                          {formatter.format(dataWallet.available || 0)}
                        </SummaryValue>
                      </SummaryRow>

                      <SummaryRow>
                        <SummaryLabel>
                          <FontAwesomeIcon icon={faCoins} />
                          Monto a trasladar:
                        </SummaryLabel>
                        <SummaryValue variant="primary">
                          <FontAwesomeIcon icon={faExchange} />
                          {formatter.format(amountMove)}
                        </SummaryValue>
                      </SummaryRow>

                      <SummaryRow>
                        <SummaryLabel>
                          <FontAwesomeIcon icon={faCheckCircle} />
                          Disponible restante:
                        </SummaryLabel>
                        <SummaryValue
                          variant={
                            (dataWallet.available || 0) - amountMove >= 0
                              ? "success"
                              : "warning"
                          }
                        >
                          {formatter.format(
                            (dataWallet.available || 0) - amountMove,
                          )}
                        </SummaryValue>
                      </SummaryRow>

                      <SummaryRow>
                        <SummaryLabel>
                          <FontAwesomeIcon icon={faBalanceScale} />
                          Nuevo balance:
                        </SummaryLabel>
                        <SummaryValue variant="primary">
                          <FontAwesomeIcon icon={faBolt} />
                          {formatter.format(
                            (dataWallet.balance || 0) +
                              parseFloat(amountMove || 0),
                          )}
                        </SummaryValue>
                      </SummaryRow>
                    </SummaryContent>
                  </TransferSummary>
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
                  onClick={postMove}
                  disabled={
                    amountMove < 1 || (dataWallet.available || 0) < amountMove
                  }
                >
                  Trasladar Fondos
                </ActionButton>
              </Stack>
            </ModalActions>
          </ModalContainer>
        </Fade>
      </StyledModal>
    </>
  );
};

export default TransferBalanceModal;
