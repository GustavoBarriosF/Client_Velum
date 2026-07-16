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
} from "@mui/material";
import { styled } from "@mui/material/styles";
import Swal from "sweetalert2";
import { formatter } from "@/utils/formatDate";
import { useTheme } from "@mui/material/styles";
import {
  createInvoiceController,
  createInvoicePagueloFacil,
} from "@/controllers/wallet.controller";
import { HOST_BACKEND } from "@/utils/varGlobal";
import { useClient } from "@/hooks/useClient";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CustomTextInput from "../../customs/CustomTextInput";
import { COLORS } from "@/utils/Colors";
import CustomTextSelect from "../../customs/CustomTextSelect";
import { faBitcoin } from "@fortawesome/free-brands-svg-icons";
import Cookies from "js-cookie";
import { faArrowRight, faBolt, faCalculator, faCashRegister, faCoins, faCommentsDollar, faDollarSign, faDownload, faFileInvoice, faNetworkWired, faPercent, faTimes, faWallet } from "@fortawesome/free-solid-svg-icons";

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
    rgba(76, 175, 80, 0.15) 0%, 
    rgba(46, 125, 50, 0.08) 100%)`,
  padding: theme.spacing(3),
  borderBottom: "1px solid rgba(76, 175, 80, 0.3)",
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
  background: `linear-gradient(135deg, #4caf50, #2e7d32)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#ffffff",
  fontSize: "24px",
  fontWeight: "bold",
  boxShadow: `0 8px 24px rgba(76, 175, 80, 0.4),
              0 0 20px rgba(76, 175, 80, 0.3)`,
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
  background: `linear-gradient(135deg, #4caf50, #2e7d32)`,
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
  filter: "drop-shadow(0 0 10px rgba(76, 175, 80, 0.3))",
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

const InputSection = styled(Box)(({ theme }) => ({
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
      transform: "translateY(-1px)",
      boxShadow: `0 4px 12px rgba(7, 255, 114, 0.2),
                  0 0 15px rgba(7, 255, 114, 0.15)`,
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

const CalculationCard = styled(Card)(({ theme }) => ({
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

const CalculationContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const CalculationRow = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(2),
  padding: theme.spacing(1, 0),

  "&:last-child": {
    marginBottom: 0,
    paddingTop: theme.spacing(2),
    borderTop: "1px solid rgba(7, 255, 114, 0.3)",
    marginTop: theme.spacing(2),
  },
}));

const CalculationLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.95rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const CalculationValue = styled(Typography)(
  ({ theme, variant: valueVariant = "default" }) => {
    const variants = {
      default: "#ffffff",
      primary: "#07ff72",
      success: "#4caf50",
      warning: "#ff9800",
      info: "#03a9f4",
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
      textShadow:
        valueVariant === "primary"
          ? `0 0 10px ${color}60`
          : `0 0 8px ${color}40`,
    };
  }
);

const InfoSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const InfoAlert = styled(Alert)(({ theme, severity }) => {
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

const ProcessingCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(3, 169, 244, 0.15) 0%, 
    rgba(1, 87, 155, 0.08) 100%)`,
  border: "1px solid rgba(3, 169, 244, 0.4)",
  borderRadius: "16px",
  padding: theme.spacing(2),
  textAlign: "center",
  marginBottom: theme.spacing(2),
}));

const ProcessingContent = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const ProcessingIcon = styled(Box)(({ theme }) => ({
  fontSize: "2rem",
  color: "#03a9f4",
  animation: "pulse 1.5s ease-in-out infinite",
  filter: "drop-shadow(0 0 10px rgba(3, 169, 244, 0.5))",

  "@keyframes pulse": {
    "0%, 100%": {
      opacity: 1,
    },
    "50%": {
      opacity: 0.7,
    },
  },
}));

const SecurityFeatures = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(3),
}));

const SecurityFeature = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1.5),
  background: "rgba(76, 175, 80, 0.08)",
  border: "1px solid rgba(76, 175, 80, 0.3)",
  borderRadius: "12px",
  color: "#4caf50",
  fontSize: "0.875rem",
  fontWeight: 600,
}));

const ModalActions = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  borderTop: "1px solid rgba(7, 255, 114, 0.3)",
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.03) 0%, 
    rgba(7, 255, 114, 0.02) 100%)`,
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: "linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)",
        color: "#ffffff",
        hoverBg: "linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)",
        shadow: `0 4px 15px rgba(76, 175, 80, 0.4),
                 0 0 20px rgba(76, 175, 80, 0.2)`,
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
            ? `0 6px 20px rgba(76, 175, 80, 0.5),
               0 0 30px rgba(76, 175, 80, 0.3)`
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
  }
);

const calculateUSDT = (
  dollarAmount,
  conversionRate,
  networkFee,
  exchangeFee
) => {
  const amount = dollarAmount * conversionRate;
  const commission = amount * 0.025;
  const total = amount + networkFee + commission + exchangeFee;
  return { amount, commission, total };
};

const calculateUSDCreditCard = (dollarAmount) => {
  const amount = parseFloat(dollarAmount); // Lo que el cliente DEBE recibir (neto)

  // Calcular subtotal inverso
  const subtotal = (amount + 0.5) / (1 - 0.035 - 0.01);

  // Calcular comisiones sobre el subtotal
  const commission = subtotal * 0.035;
  const costoTX = 0.5;
  const commissionInter = subtotal * 0.01;

  // Base imponible para ITBMS
  const baseImponible = commission + costoTX + commissionInter;

  // ITBMS 7% sobre las comisiones
  const itbmsService = baseImponible * 0.07;

  // Total que el cliente DEBE PAGAR (incluye ITBMS)
  const total = subtotal + itbmsService;

  return {
    amount,
    commission,
    costoTX,
    commissionInter,
    itbmsService,
    total,
  };
};

// const calculateUSDCreditCard = (dollarAmount) => {
//   const amount = dollarAmount;
//   // const total = (amount + 0.5) / (1 - 0.035 - 0.01 - 0.07);
//   const commission = amount / (1 - 0.035);
//   const costoTX = 0.5;
//   const commissionInter = amount / (1 - 0.01);
//   const itbmsService = (commission + costoTX + commissionInter) / (1 - 0.07);
//   const total = amount + commission + costoTX + commissionInter + itbmsService;

//   return {
//     amount,
//     commission,
//     costoTX,
//     commissionInter,
//     itbmsService,
//     total,
//   };
// };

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

// Inyectar estilos CSS para SweetAlert2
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
      background: linear-gradient(135deg, #4caf50 0%, #2e7d32 100%) !important;
      color: #ffffff !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
      margin: 0 8px !important;
      box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4) !important;
    }
    .custom-swal-confirm-dark:hover {
      box-shadow: 0 6px 20px rgba(76, 175, 80, 0.5) !important;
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

const DepositModal = ({
  open,
  onClose,
  conversionRate,
  networkFee,
  exchangeFee,
}) => {
  const theme = useTheme();
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();
  const [dollarValue, setDollarValue] = useState("");
  const [medio, setMedio] = useState(null);
  const [result, setResult] = useState({
    amount: 0,
    commission: 0,
    costoTX: 0,
    commissionInter: 0,
    itbmsService: 0,
    total: 0,
  });

  const MedioDePago = [
    // {
    //   label: (
    //     <>
    //       <FontAwesomeIcon icon={faCreditCard} style={{ marginRight: 10 }} />
    //       Tarjeta de Credito
    //     </>
    //   ),
    //   value: 1,
    // },
    {
      label: (
        <>
          <FontAwesomeIcon icon={faBitcoin} style={{ marginRight: 10 }} />
          Cripto Pago
        </>
      ),
      value: 2,
    },
  ];

  useEffect(() => {
    if (dollarValue && parseFloat(dollarValue) > 0 && medio === 2) {
      const { amount, commission, total } = calculateUSDT(
        parseFloat(dollarValue),
        conversionRate,
        networkFee,
        exchangeFee
      );
      setResult({ amount, commission, total });
    } else if (dollarValue && parseFloat(dollarValue) > 0 && medio === 1) {
      const resultTotal = calculateUSDCreditCard(parseFloat(dollarValue));
      setResult(resultTotal);
    } else {
      setResult({
        amount: 0,
        commission: 0,
        costoTX: 0,
        commissionInter: 0,
        itbmsService: 0,
        total: 0,
      });
    }
  }, [medio, dollarValue, conversionRate, networkFee, exchangeFee]);

  const onSubmit = () => {
    Swal.fire({
      ...swalConfig,
      color: "#ffffff",
      icon: "info",
      title: "Confirmar Depósito",
      html: `
        <div style="text-align: left; margin: 20px 0;">
          <p><strong>Resumen de la operación:</strong></p>
          <p>• Monto a depositar: <span style="color: #07ff72; font-weight: bold;">${formatter.format(
            result.total
          )} ${medio === 2 ? "USDT" : medio === 1 ? "USD" : ""}</span></p>
          <p>• Total a recibir: <span style="color: #07ff72; font-weight: bold;">${formatter.format(
            dollarValue
          )} ${medio === 2 ? "USDT" : medio === 1 ? "USD" : ""}</span></p>
          <p>• Comisión y Otros: ${
            medio === 2
              ? formatter.format(result.commission + networkFee + exchangeFee)
              : medio === 1
              ? formatter.format(
                  result.commission +
                    result.costoTX +
                    result.commissionInter +
                    result.itbmsService
                )
              : 0
          } ${medio === 2 ? "USDT" : medio === 1 ? "USD" : ""}</p>
          <br>
          <p style="color: #ffffff; font-size: 14px;">Si confirmas esta operación serás redirigido a la pasarela de pago segura.</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Proceder al Pago",
      cancelButtonText: "Cancelar",
    }).then(async (response) => {
      if (response.isConfirmed) {
        const protocol = window.location.protocol;
        const host = window.location.host;

        if (medio === 2) {
          const res = await createInvoiceController({
            price_amount: result.total.toString(),
            order_description: "Depósito en Wallet Interna",
            ipn_callback_url: `${HOST_BACKEND}/api/v1/invoice/webhook`,
            success_url: `${protocol}//${host}/Dashboard/evaluation/wallet?status=success&idTransaction`,
            cancel_url: `${protocol}//${host}/Dashboard/evaluation/wallet?status=cancel&idTransaction`,
            partially_paid_url: `${protocol}//${host}/Dashboard/evaluation/wallet?status=partially_paid&idTransaction`,
            ClientId: client._id,
          });
          if (res.status) {
            window.location.href = res.data.invoice_url;
          } else {
            Swal.fire({
              ...swalConfig,
              color: "#ffffff",
              text: "Se presentó un problema durante el proceso de depósito. Por favor, intente más tarde o contacte soporte.",
              icon: "error",
              showConfirmButton: false,
              timer: 3000,
            });
          }
        } else if (medio === 1) {
          const res = await createInvoicePagueloFacil(token, {
            price_amount: result?.total.toString(),
            order_description: "Deposito en plataforma Veltrix Funding",
            return_url: `${protocol}//${host}/Dashboard/evaluation/wallet?status=success&idTransaction`,
            ClientId: client._id,
          });
          if (res.status) {
            window.location.href = res.data.paymentUrl;
          } else {
            Swal.fire({
              ...swalConfig,
              color: "#ffffff",
              text: "Se presentó un problema durante el proceso de depósito. Por favor, intente más tarde o contacte soporte.",
              icon: "error",
              showConfirmButton: false,
              timer: 3000,
            });
          }
        } else {
          Swal.fire({
            ...swalConfig,
            color: "#ffffff",
            text: "Se presentó un problema durante el proceso de depósito. Por favor, intente más tarde o contacte soporte.",
            icon: "error",
            showConfirmButton: false,
            timer: 3000,
          });
        }
      }
    });
  };

  const closedModal = () => {
    onClose();
    setDollarValue("");
    setMedio(null);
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
                <FontAwesomeIcon icon={faDownload} />
              </HeaderIcon>
              <HeaderText>
                <ModalTitle>Depósito</ModalTitle>
                <ModalSubtitle>
                  Deposita fondos de manera segura en tu billetera digital
                </ModalSubtitle>
              </HeaderText>
            </HeaderContent>
          </ModalHeader>

          <ModalContent>
            {/* Input de cantidad */}
            <CustomTextSelect
              label={
                <>
                  <FontAwesomeIcon icon={faCashRegister} /> Medio de pago
                </>
              }
              placeholder="Seleccione el medio de pago"
              options={MedioDePago}
              value={medio}
              onChange={(e) => setMedio(e.target.value)}
              sx={{
                "& .MuiTypography-root": {
                  color: COLORS.primary,
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: COLORS.primary,
                  },
                  "&:hover fieldset": {
                    borderColor: COLORS.primary,
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: COLORS.primary_dark,
                  },
                },
                "& .MuiInputBase-input": {
                  color: "white",
                },
                "& .MuiSvgIcon-root": {
                  color: "white",
                },
              }}
              SelectProps={{
                MenuProps: {
                  PaperProps: {
                    sx: {
                      backgroundColor: "#122034",
                      "& .MuiMenuItem-root": {
                        color: "white",
                        "&:hover": { backgroundColor: "#333" },
                        "&.Mui-selected": {
                          backgroundColor: "#07ff72",
                          color: "#122034",
                        },
                      },
                    },
                  },
                },
              }}
            />
            <CustomTextInput
              label={
                <>
                  <FontAwesomeIcon icon={faDollarSign} /> Monto a Depositar
                </>
              }
              value={dollarValue}
              placeholder="0.00"
              type="number"
              onChange={(e) => setDollarValue(e.target.value)}
              inputProps={{
                min: "1",
                step: "0.01",
                style: { textAlign: "center" },
              }}
              sx={{
                "& .MuiTypography-root": {
                  color: COLORS.primary,
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: COLORS.primary,
                  },
                  "&:hover fieldset": {
                    borderColor: COLORS.primary,
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: COLORS.primary_dark,
                  },
                },
              }}
            />

            {/* Cálculos y resultados */}
            {result.amount > 0 && medio === 2 ? (
              <Zoom in timeout={800}>
                <CalculationCard>
                  <CalculationContent>
                    <SectionTitle>
                      <FontAwesomeIcon icon={faCalculator} />
                      Desglose de Costos
                    </SectionTitle>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faCoins} />
                        Equivalente en USDT:
                      </CalculationLabel>
                      <CalculationValue variant="default">
                        {result?.amount?.toFixed(2)} USDT
                      </CalculationValue>
                    </CalculationRow>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faPercent} />
                        Comisión de plataforma (2.5%):
                      </CalculationLabel>
                      <CalculationValue variant="warning">
                        {result?.commission?.toFixed(2)} USDT
                      </CalculationValue>
                    </CalculationRow>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faCommentsDollar} />
                        Comision de Intercambio:
                      </CalculationLabel>
                      <CalculationValue variant="info">
                        {exchangeFee?.toFixed(2)} USDT
                      </CalculationValue>
                    </CalculationRow>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faNetworkWired} />
                        Fee de la red blockchain:
                      </CalculationLabel>
                      <CalculationValue variant="info">
                        {networkFee?.toFixed(2)} USDT
                      </CalculationValue>
                    </CalculationRow>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faWallet} />
                        Total a enviar:
                      </CalculationLabel>
                      <CalculationValue variant="primary">
                        <FontAwesomeIcon icon={faBolt} />
                        {result?.total?.toFixed(2)} USDT
                      </CalculationValue>
                    </CalculationRow>
                  </CalculationContent>
                </CalculationCard>
              </Zoom>
            ) : result.amount > 0 && medio === 1 ? (
              <Zoom in timeout={800}>
                <CalculationCard>
                  <CalculationContent>
                    <SectionTitle>
                      <FontAwesomeIcon icon={faCalculator} />
                      Desglose de Costos Tarjeta
                    </SectionTitle>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faCoins} />
                        Monto:
                      </CalculationLabel>
                      <CalculationValue variant="default">
                        {result?.amount?.toFixed(2)} USD
                      </CalculationValue>
                    </CalculationRow>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faPercent} />
                        Comisión (3.5%):
                      </CalculationLabel>
                      <CalculationValue variant="warning">
                        {result?.commission?.toFixed(2)} USD
                      </CalculationValue>
                    </CalculationRow>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faCommentsDollar} />
                        Costo TX:
                      </CalculationLabel>
                      <CalculationValue variant="info">
                        {result?.costoTX?.toFixed(2)} USD
                      </CalculationValue>
                    </CalculationRow>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faPercent} />
                        Comisión Inter (1%):
                      </CalculationLabel>
                      <CalculationValue variant="info">
                        {result?.commissionInter?.toFixed(2)} USD
                      </CalculationValue>
                    </CalculationRow>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faFileInvoice} />
                        Tax Pasarela (7%):
                      </CalculationLabel>
                      <CalculationValue variant="info">
                        {result?.itbmsService?.toFixed(2)} USD
                      </CalculationValue>
                    </CalculationRow>

                    <CalculationRow>
                      <CalculationLabel>
                        <FontAwesomeIcon icon={faWallet} />
                        Total a enviar:
                      </CalculationLabel>
                      <CalculationValue variant="primary">
                        <FontAwesomeIcon icon={faBolt} />
                        {result?.total?.toFixed(2)} USD
                      </CalculationValue>
                    </CalculationRow>
                  </CalculationContent>
                </CalculationCard>
              </Zoom>
            ) : (
              <></>
            )}
          </ModalContent>

          {/* Botones de acción */}
          <ModalActions>
            <Stack direction="row" justifyContent="space-between" spacing={2}>
              <ActionButton
                variant="secondary"
                startIcon={<FontAwesomeIcon icon={faTimes} />}
                onClick={closedModal}
              >
                Cancelar
              </ActionButton>

              <ActionButton
                variant="primary"
                startIcon={<FontAwesomeIcon icon={faArrowRight} />}
                onClick={onSubmit}
                disabled={result.total === 0 || !medio}
              >
                Proceder al Pago
              </ActionButton>
            </Stack>
          </ModalActions>
        </ModalContainer>
      </Fade>
    </StyledModal>
  );
};

export default DepositModal;
