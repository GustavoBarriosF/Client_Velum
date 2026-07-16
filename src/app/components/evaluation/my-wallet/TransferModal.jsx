import { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Modal,
  TextField,
  IconButton,
  Card,
  CardContent,
  Chip,
  Avatar,
  Divider,
  Alert,
  Stack,
  Fade,
  Slide,
  Zoom,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import Swal from "sweetalert2";
import {
  transferWalletInter,
  walletValidation,
} from "@/controllers/wallet.controller";
import { useTheme } from "@mui/material/styles";
import { formatter } from "@/utils/formatDate";
import Modal2FA from "../../tools/authenticator/VerificaTwoFactorAuth";
import Loading from "../../myComponents/Loading";
import { useClient } from "@/hooks/useClient";
import { useUser } from "@/hooks/useUser";
import { twoFactorAuthByEmail } from "@/controllers/twoFactorAuthentication.controller";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCheckCircle, faDollarSign, faExchange, faMoneyBillTransfer, faPaperPlane, faSearch, faTimes, faUser, faUserCheck, faWallet } from "@fortawesome/free-solid-svg-icons";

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

  "& input": {
    fontFamily: "monospace",
    fontSize: "1rem",
    fontWeight: "600",
  },
}));

const RecipientCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(76, 175, 80, 0.12) 0%, 
    rgba(46, 125, 50, 0.06) 100%)`,
  border: "1px solid rgba(76, 175, 80, 0.4)",
  borderRadius: "16px",
  marginBottom: theme.spacing(3),
  overflow: "hidden",
  position: "relative",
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
}));

const RecipientContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const RecipientHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

const RecipientAvatar = styled(Avatar)(({ theme }) => ({
  width: 60,
  height: 60,
  borderRadius: "16px",
  background: `linear-gradient(135deg, #4caf50, #2e7d32)`,
  color: "#ffffff",
  fontSize: "24px",
  fontWeight: "bold",
  border: "2px solid rgba(76, 175, 80, 0.4)",
  boxShadow: `0 4px 12px rgba(76, 175, 80, 0.3),
              0 0 15px rgba(76, 175, 80, 0.2)`,
}));

const RecipientInfo = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const RecipientName = styled(Typography)(({ theme }) => ({
  color: "#4caf50",
  fontWeight: 700,
  fontSize: "1.25rem",
  marginBottom: theme.spacing(0.5),
  textShadow: "0 0 10px rgba(76, 175, 80, 0.3)",
}));

const RecipientWallet = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  fontFamily: "monospace",
  opacity: 0.8,
  wordBreak: "break-all",
}));

const VerificationBadge = styled(Chip)(({ theme }) => ({
  backgroundColor: "rgba(76, 175, 80, 0.2)",
  color: "#4caf50",
  border: "1px solid rgba(76, 175, 80, 0.5)",
  fontWeight: 600,
  fontSize: "0.75rem",
  height: "28px",
  borderRadius: "14px",
  boxShadow: "0 0 10px rgba(76, 175, 80, 0.3)",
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

export default function TransferModal({
  open,
  handleClose,
  dataWallet,
  callBack,
}) {
  const user = useUser();
  const { client, loading, error } = useClient();
  const theme = useTheme();
  const [dataTransfer, setDataTransfer] = useState({
    toWallet: "",
    amount: 0,
    toWalletfirstName: "",
    recipientFound: false,
    recipientInfo: null,
  });
  const [openModal, setOpenModal] = useState(false);
  const [process, setProcess] = useState(false);
  const [type2FA, setType2FA] = useState("aplicación");
  const [searchingRecipient, setSearchingRecipient] = useState(false);

  const handleOpen2FA = () => setOpenModal(true);
  const handleClose2FA = () => setOpenModal(false);

  const searchRecipient = async (walletAddress) => {
    if (!walletAddress || walletAddress === dataWallet._id) {
      setDataTransfer({
        ...dataTransfer,
        recipientFound: false,
        recipientInfo: null,
      });
      return;
    }

    setSearchingRecipient(true);
    try {
      const result = await walletValidation(walletAddress);
      if (result.status) {
        setDataTransfer({
          ...dataTransfer,
          toWallet: walletAddress,
          recipientFound: true,
          recipientInfo: result.userInfo,
        });
      } else {
        setDataTransfer({
          ...dataTransfer,
          recipientFound: false,
          recipientInfo: null,
        });
      }
    } catch (error) {
      setDataTransfer({
        ...dataTransfer,
        recipientFound: false,
        recipientInfo: null,
      });
    }
    setSearchingRecipient(false);
  };

  const postTransfer = async () => {
    if (dataWallet._id === dataTransfer.toWallet) {
      Swal.fire({
        ...swalConfig,
        text: "No puede transferir a su misma billetera.",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    if (dataTransfer.toWallet === "") {
      Swal.fire({
        ...swalConfig,
        text: "Debe ingresar la dirección de billetera destino",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    if (dataTransfer.amount < 1) {
      Swal.fire({
        ...swalConfig,
        text: `El valor debe ser superior a ${formatter.format(
          dataTransfer.amount,
        )}`,
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    if (!dataTransfer.recipientFound) {
      Swal.fire({
        ...swalConfig,
        text: "La dirección de billetera no es válida",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    Swal.fire({
      ...swalConfig,
      icon: "info",
      title: "Confirmar Transferencia",
      color: "#ffffff",
      html: `
        <div style="text-align: left; margin: 20px 0;">
          <p><strong>Resumen de la transferencia:</strong></p>
          <p>• Destinatario: <span style="color: #4caf50; font-weight: bold;">${
            dataTransfer.recipientInfo.firstname
          } ${dataTransfer.recipientInfo.lastname}</span></p>
          <p>• Billetera destino: <span style="color: #07ff72; font-weight: bold; font-family: monospace;">${
            dataTransfer.toWallet
          }</span></p>
          <p>• Monto: <span style="color: #07ff72; font-weight: bold;">${formatter.format(
            dataTransfer.amount,
          )}</span></p>
          <br>
          <p style="color: #ffffff; font-size: 14px;">Esta operación es irreversible. Verifique todos los datos antes de confirmar.</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Confirmar Transferencia",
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

  const handleTransfer = async () => {
    setProcess(true);
    try {
      const resultTransfer = await transferWalletInter({
        fromWalletId: dataWallet._id,
        toWalletId: dataTransfer.toWallet,
        amount: dataTransfer.amount,
        idClient: client._id,
        description: `Transferencia Entre Wallets`,
      });

      if (resultTransfer.status) {
        Swal.fire({
          ...swalConfig,
          text: `Transferencia realizada exitosamente. Número de transacción: ${resultTransfer.transaction._id}`,
          icon: "success",
          color: "#ffffff",
          showConfirmButton: false,
          timer: 3000,
        }).then(() => {
          callBack();
          handleClose();
        });
      } else {
        throw new Error("Error en la transferencia");
      }
    } catch (error) {
      Swal.fire({
        ...swalConfig,
        text: "Se presentó un problema durante la transferencia. Por favor, intente más tarde o contacte soporte.",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 3000,
      });
    }
    setProcess(false);
    setDataTransfer({
      toWallet: "",
      amount: 0,
      toWalletfirstName: "",
      recipientFound: false,
      recipientInfo: null,
    });
  };

  const handleWalletChange = (value) => {
    setDataTransfer({
      ...dataTransfer,
      toWallet: value,
      recipientFound: false,
      recipientInfo: null,
    });

    // Buscar automáticamente después de un pequeño delay
    const timeoutId = setTimeout(() => {
      searchRecipient(value);
    }, 500);

    return () => clearTimeout(timeoutId);
  };

  const handleAmountChange = (value) => {
    const inputValue = value;

    if (/^\d*\.?\d*$/.test(inputValue)) {
      setDataTransfer({ ...dataTransfer, amount: inputValue });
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
    setDataTransfer({
      toWallet: "",
      amount: 0,
      toWalletfirstName: "",
      recipientFound: false,
      recipientInfo: null,
    });
  };

  return (
    <>
      <Loading show={process} />
      <Modal2FA
        open={openModal}
        handleClose={handleClose2FA}
        callBack={handleTransfer}
        type={type2FA}
      />

      <StyledModal
        open={open}
        onClose={closeModal}
        closeAfterTransition
        aria-labelledby="transfer-modal-title"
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
                  <FontAwesomeIcon icon={faExchange} />
                </HeaderIcon>
                <HeaderText>
                  <ModalTitle>Transferencia</ModalTitle>
                  <ModalSubtitle>
                    Transfiere fondos entre billeteras Veltrix de forma segura
                  </ModalSubtitle>
                </HeaderText>
              </HeaderContent>
            </ModalHeader>

            <ModalContent>
              {/* Formulario de transferencia */}
              <Slide in direction="up" timeout={600}>
                <FormSection>
                  <SectionTitle>
                    <FontAwesomeIcon icon={faWallet} />
                    Datos de la Transferencia
                  </SectionTitle>

                  <Stack spacing={3}>
                    <StyledTextField
                      fullWidth
                      label="Billetera destino"
                      value={dataTransfer.toWallet}
                      onChange={(e) => handleWalletChange(e.target.value)}
                      placeholder="Ingrese la dirección de billetera"
                      InputProps={{
                        endAdornment: searchingRecipient && (
                          <FontAwesomeIcon
                            icon={faSearch}
                            style={{
                              color: "#07ff72",
                              fontSize: "16px",
                              animation: "spin 1s linear infinite",
                            }}
                          />
                        ),
                      }}
                    />

                    <StyledTextField
                      fullWidth
                      label="Monto a transferir"
                      value={dataTransfer.amount}
                      onChange={(e) => handleAmountChange(e.target.value)}
                      type="number"
                      placeholder="0.00"
                      inputProps={{ min: "1", step: "0.01" }}
                    />
                  </Stack>
                </FormSection>
              </Slide>

              {/* Información del destinatario */}
              {dataTransfer.recipientFound && dataTransfer.recipientInfo && (
                <Zoom in timeout={800}>
                  <RecipientCard>
                    <RecipientContent>
                      <SectionTitle>
                        <FontAwesomeIcon icon={faUserCheck} />
                        Destinatario Verificado
                      </SectionTitle>

                      <RecipientHeader>
                        <RecipientAvatar>
                          <FontAwesomeIcon icon={faUser} />
                        </RecipientAvatar>
                        <RecipientInfo>
                          <RecipientName>
                            {dataTransfer.recipientInfo.firstname}{" "}
                            {dataTransfer.recipientInfo.lastname}
                          </RecipientName>
                          <RecipientWallet>
                            {dataTransfer.toWallet}
                          </RecipientWallet>
                        </RecipientInfo>
                        <VerificationBadge
                          icon={<FontAwesomeIcon icon={faCheckCircle} />}
                          label="Verificado"
                        />
                      </RecipientHeader>
                    </RecipientContent>
                  </RecipientCard>
                </Zoom>
              )}

              {/* Resumen de transferencia */}
              {dataTransfer.amount > 0 && dataTransfer.recipientFound && (
                <Fade in timeout={1000}>
                  <TransferSummary>
                    <SummaryContent>
                      <SectionTitle>
                        <FontAwesomeIcon icon={faMoneyBillTransfer} />
                        Resumen de Transferencia
                      </SectionTitle>

                      <SummaryRow>
                        <SummaryLabel>
                          <FontAwesomeIcon icon={faWallet} />
                          Saldo disponible:
                        </SummaryLabel>
                        <SummaryValue variant="default">
                          {formatter.format(dataWallet.balance || 0)}
                        </SummaryValue>
                      </SummaryRow>

                      <SummaryRow>
                        <SummaryLabel>
                          <FontAwesomeIcon icon={faDollarSign} />
                          Monto a transferir:
                        </SummaryLabel>
                        <SummaryValue variant="primary">
                          <FontAwesomeIcon icon={faPaperPlane} />
                          {formatter.format(dataTransfer.amount)}
                        </SummaryValue>
                      </SummaryRow>

                      <SummaryRow>
                        <SummaryLabel>
                          <FontAwesomeIcon icon={faCheckCircle} />
                          Saldo restante:
                        </SummaryLabel>
                        <SummaryValue variant="success">
                          {formatter.format(
                            (dataWallet.balance || 0) - dataTransfer.amount,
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
                  onClick={postTransfer}
                  disabled={
                    !dataTransfer.recipientFound ||
                    dataTransfer.amount < 1 ||
                    (dataWallet.balance || 0) < dataTransfer.amount
                  }
                >
                  Transferir Fondos
                </ActionButton>
              </Stack>
            </ModalActions>
          </ModalContainer>
        </Fade>
      </StyledModal>
    </>
  );
}
