import React, { useEffect, useState } from "react";
import {
  Modal,
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  Checkbox,
  FormControlLabel,
  Card,
  CardContent,
  Divider,
  Chip,
  InputAdornment,
  Alert,
  LinearProgress,
  Fade,
  Slide,
  Zoom,
  Collapse,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  Add,
  Remove,
  LocalOffer,
  ShoppingCart,
  Cancel,
} from "@mui/icons-material";
import { formatter } from "@/utils/formatDate";
import {
  buyChallengesWithYourWallet,
  getMyWallet,
} from "@/controllers/wallet.controller";
import Cookies from "js-cookie";
import {
  createUsoCupon,
  validaCupon,
  validaUso,
  validaUsoGeneral,
} from "@/controllers/cupones.controller";
import Loading from "../../myComponents/Loading";
import Swal from "sweetalert2";
import { useTheme } from "@mui/material/styles";
import { createChallenge } from "@/controllers/challenge.controller";
import { useClient } from "@/hooks/useClient";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { numeroAPosicion } from "@/utils/helpers";
import { faCheckCircle, faCoins, faDollarSign, faExclamationTriangle, faGem, faInfo, faMagic, faPercent, faReceipt, faRocket, faShoppingCart, faTag, faTicket, faTimes, faTrophy, faWallet } from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const StyledModal = styled(Modal)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 2,

  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    backdropFilter: "blur(12px)",
  },
}));

const ModalContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  maxWidth: "600px",
  maxHeight: "95vh",
  overflow: "hidden",
  borderRadius: "28px",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(38, 38, 39, 0.95) 100%)`,
  backdropFilter: "blur(25px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  boxShadow: `
    0 25px 70px rgba(0, 0, 0, 0.6),
    0 15px 35px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,
  outline: "none",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "5px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5b 25%, 
      #07ff72 50%,
      #05cc5b 75%,
      #07ff72 100%)`,
    backgroundSize: "200% 100%",
    animation: "shimmer 3s ease-in-out infinite",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },

  "@keyframes shimmer": {
    "0%, 100%": {
      backgroundPosition: "0% 50%",
    },
    "50%": {
      backgroundPosition: "100% 50%",
    },
  },

  [theme.breakpoints.down("md")]: {
    margin: theme.spacing(2),
    maxWidth: "calc(100% - 32px)",
    maxHeight: "calc(100vh - 32px)",
  },
}));

const ModalHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(5, 204, 91, 0.1) 100%)`,
  padding: theme.spacing(3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(2),
  right: theme.spacing(2),
  color: "#ffffff",
  backgroundColor: "rgba(244, 67, 54, 0.1)",
  border: "1px solid rgba(244, 67, 54, 0.3)",
  width: "44px",
  height: "44px",
  transition: "all 0.3s ease",

  "&:hover": {
    backgroundColor: "rgba(244, 67, 54, 0.2)",
    borderColor: "#f44336",
    transform: "scale(1.1)",
    boxShadow: "0 4px 12px rgba(244, 67, 54, 0.3)",
  },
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
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#122034",
  fontSize: "24px",
  fontWeight: "bold",
  boxShadow: "0 8px 24px rgba(7, 255, 114, 0.3)",
}));

const HeaderText = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const ModalTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.6rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.5),
  textTransform: "uppercase",
  letterSpacing: "1px",
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",
}));

const ModalSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.9,
  fontSize: "0.95rem",
  fontWeight: 500,
}));

const ModalContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  maxHeight: "calc(95vh - 240px)",
  overflowY: "auto",

  "&::-webkit-scrollbar": {
    width: "8px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(18, 32, 52, 0.4)",
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "linear-gradient(180deg, #07ff72, #05cc5b)",
    borderRadius: "4px",
    "&:hover": {
      background: "linear-gradient(180deg, #05cc5b, #07ff72)",
    },
  },
}));

const SectionCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.08) 0%, 
    rgba(5, 204, 91, 0.05) 100%)`,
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
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    boxShadow: "0 0 8px rgba(7, 255, 114, 0.5)",
  },
}));

const SectionHeader = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.1) 0%, 
    rgba(5, 204, 91, 0.05) 100%)`,
  padding: theme.spacing(2, 3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1.1rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

const SectionContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const InfoRow = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(1, 0),
  borderBottom: "1px solid rgba(7, 255, 114, 0.1)",

  "&:last-child": {
    borderBottom: "none",
    paddingBottom: 0,
  },
}));

const InfoLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.8rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const InfoValue = styled(Typography)(({
  theme,
  variant: valueVariant = "default",
}) => {
  const variants = {
    default: "#ffffff",
    primary: "#07ff72",
    success: "#07ff72",
    error: "#f44336",
    warning: "#ff9800",
  };

  return {
    color: variants[valueVariant],
    fontWeight: 700,
    fontSize: "0.8rem",
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.5),
  };
});

const QuantityContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  background: "rgba(7, 255, 114, 0.05)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "12px",
  padding: theme.spacing(0.5),
}));

const QuantityButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.1)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  color: "#07ff72",
  width: "36px",
  height: "36px",
  transition: "all 0.3s ease",

  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.2)",
    borderColor: "#07ff72",
    transform: "scale(1.1)",
  },

  "&:disabled": {
    backgroundColor: "rgba(158, 158, 158, 0.1)",
    borderColor: "rgba(158, 158, 158, 0.2)",
    color: "rgba(158, 158, 158, 0.5)",
  },
}));

const QuantityDisplay = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1.2rem",
  minWidth: "40px",
  textAlign: "center",
  margin: `0 ${theme.spacing(1)}`,
}));

const CouponContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(2),
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  flex: 1,
  height: 45,

  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    backgroundColor: "rgba(7, 255, 114, 0.05)",
    border: "1px solid rgba(7, 255, 114, 0.2)",
    borderRadius: "12px",

    transition: "all 0.3s ease",

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.08)",
      borderColor: "rgba(7, 255, 114, 0.3)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(7, 255, 114, 0.1)",
      borderColor: "#07ff72",
      boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.2)",
    },
  },

  "& .MuiInputLabel-root": {
    color: "#ffffff",
    opacity: 0.8,
    "&.Mui-focused": {
      color: "#07ff72",
    },
  },
}));

const CouponButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  color: "#122034",
  fontWeight: 600,
  fontSize: "0.875rem",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  borderRadius: "12px",
  padding: theme.spacing(1, 2),
  minWidth: "120px",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",
  transition: "all 0.3s ease",

  "&:hover": {
    background: `linear-gradient(135deg, #05cc5b, #07ff72)`,
    transform: "translateY(-2px)",
    boxShadow: "0 6px 20px rgba(7, 255, 114, 0.4)",
  },

  "&:disabled": {
    background: "rgba(158, 158, 158, 0.2)",
    color: "rgba(255, 255, 255, 0.5)",
    boxShadow: "none",
  },
}));

const CouponHint = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.75rem",
  opacity: 0.7,
  fontStyle: "italic",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
}));

const TotalCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(5, 204, 91, 0.1) 100%)`,
  border: "2px solid rgba(7, 255, 114, 0.4)",
  borderRadius: "20px",
  marginBottom: theme.spacing(3),
  overflow: "hidden",
  position: "relative",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const TotalContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
  textAlign: "center",
}));

const TotalLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "1.1rem",
  marginBottom: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",
}));

const TotalAmount = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 900,
  fontSize: "2.5rem",
  lineHeight: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(0.5),
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",
}));

const BalanceAlert = styled(Alert)(({ theme, severity }) => {
  const severityColors = {
    info: {
      bg: "rgba(3, 169, 244, 0.1)",
      border: "rgba(3, 169, 244, 0.3)",
      color: "#03a9f4",
    },
    warning: {
      bg: "rgba(255, 152, 0, 0.1)",
      border: "rgba(255, 152, 0, 0.3)",
      color: "#ff9800",
    },
    success: {
      bg: "rgba(7, 255, 114, 0.1)",
      border: "rgba(7, 255, 114, 0.3)",
      color: "#07ff72",
    },
    error: {
      bg: "rgba(244, 67, 54, 0.1)",
      border: "rgba(244, 67, 54, 0.3)",
      color: "#f44336",
    },
  };

  const colors = severityColors[severity];

  return {
    backgroundColor: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.color,
    borderRadius: "12px",
    marginBottom: theme.spacing(2),

    "& .MuiAlert-icon": {
      color: colors.color,
    },

    "& .MuiAlert-message": {
      fontWeight: 600,
      fontSize: "0.875rem",
    },
  };
});

const StyledFormControlLabel = styled(FormControlLabel)(({ theme }) => ({
  "& .MuiCheckbox-root": {
    color: "rgba(7, 255, 114, 0.5)",
    "&.Mui-checked": {
      color: "#07ff72",
    },
  },

  "& .MuiFormControlLabel-label": {
    color: "#ffffff",
    fontSize: "0.875rem",
    fontWeight: 500,
  },
}));

const ModalActions = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  borderTop: "1px solid rgba(7, 255, 114, 0.2)",
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.03) 0%, 
    rgba(5, 204, 91, 0.02) 100%)`,
}));

const ActionButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "space-between",
}));

const ActionButton = styled(Button)(({
  theme,
  variant: buttonVariant = "primary",
}) => {
  const variants = {
    primary: {
      bg: "linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)",
      color: "#122034",
      hoverBg: "linear-gradient(135deg, #05cc5b 0%, #07ff72 100%)",
      shadow: "0 6px 20px rgba(7, 255, 114, 0.4)",
    },
    secondary: {
      bg: "transparent",
      color: "#f44336",
      border: "2px solid rgba(244, 67, 54, 0.4)",
      hoverBg: "rgba(244, 67, 54, 0.1)",
      shadow: "0 6px 20px rgba(244, 67, 54, 0.2)",
    },
  };

  const style = variants[buttonVariant];

  return {
    background: style.bg,
    color: style.color,
    border: style.border || "none",
    fontWeight: 700,
    fontSize: "1rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    borderRadius: "14px",
    padding: theme.spacing(1.5, 3),
    minWidth: "160px",
    minHeight: "52px",
    boxShadow: style.shadow,
    transition: "all 0.4s ease",
    position: "relative",
    overflow: "hidden",

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-100%",
      width: "100%",
      height: "100%",
      background: `linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)`,
      transition: "left 0.6s ease",
    },

    "&:hover": {
      background: style.hoverBg,
      transform: "translateY(-3px)",
      boxShadow:
        buttonVariant === "primary"
          ? "0 8px 30px rgba(7, 255, 114, 0.6)"
          : "0 8px 30px rgba(244, 67, 54, 0.4)",

      "&::before": {
        left: "100%",
      },
    },

    "&:disabled": {
      background: "rgba(158, 158, 158, 0.2)",
      color: "rgba(255, 255, 255, 0.5)",
      boxShadow: "none",
      transform: "none",

      "&::before": {
        display: "none",
      },
    },
  };
});

// Configuración personalizada para SweetAlert2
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

const OrderModal = ({
  open,
  handleClose,
  data,
  cuponCode,
  isAccepted,
  lengthChallenge,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [coupon, setCoupon] = useState(cuponCode || "");
  const [walletInfo, setWalletInfo] = useState([]);
  const [processShow, setProcessShow] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [dataCupon, setDataCupon] = useState(null);
  const [termcondition, setTermcondition] = useState(false);
  const { client, loading, error } = useClient();
  const token = Cookies.get("token");
  const fixedDiscont =
    data && data.totalPrice && data.pricePlan
      ? data.pricePlan - data.totalPrice
      : 0;
  const totalRDiscount =
    client && client.repostingDiscount
      ? data.pricePlan * client.rDiscountPercent
      : 0;
  const totalNDiscount =
    client && client.networkDiscount
      ? data.pricePlan * client.nDiscountPercent
      : 0;
  const totalCompra =
    data && data.totalPrice
      ? (data.totalPrice - totalNDiscount - totalRDiscount) * quantity -
        discount
      : 0;

  const total =
    data && data?.activation === 0
      ? data.totalPrice &&
        (data.totalPrice - totalNDiscount - totalRDiscount) * quantity -
          discount
      : data.valueActivation * quantity;

  const theme = useTheme();
  const router = useRouter();

  function verificarDesafioLimit(dato, infoData) {
    const desafioLimitArray = infoData.DesafioLimit;
    return desafioLimitArray.includes(dato);
  }

  const getWalletInformation = async () => {
    const result = await getMyWallet(client._id);
    if (result.status) {
      setWalletInfo(result.data);
    }
  };

  const buyChallenges = async () => {
    if (!client.sales) {
      Swal.fire({
        ...swalConfig,
        icon: "warning",
        text: "Cuenta desactivada para compras",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }
    if (walletInfo.balance < total) {
      Swal.fire({
        ...swalConfig,
        icon: "error",
        text: "No cuenta con fondos suficientes para comprar este desafío.",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 3000,
      });
      return;
    }

    setProcessShow(true);
    try {
      const resultBuy = await buyChallengesWithYourWallet({
        idWallet: walletInfo._id,
        amount: parseFloat(total),
        idClient: client._id,
        description:
          data?.activation === 0
            ? `Compra de ${quantity} Desafío${quantity > 1 ? "s" : ""} ${
                data.namePlan || ""
              }`
            : `Pago por activacion de ${quantity} Desafío${
                quantity > 1 ? "s" : ""
              } ${data.namePlan || ""}`,
        idPlan: data._id,
      });

      if (resultBuy.status) {
        let resultStatuscreateChallenge = "";
        for (let index = 0; index < quantity; index++) {
          resultStatuscreateChallenge = await createChallenge(
            token,
            1,
            client._id,
            data._id,
            walletInfo._id,
            data.activation > 0 ? true : false,
            parseFloat(total),
            parseFloat(totalCompra),
            resultBuy.transaction._id,
          );
        }

        setProcessShow(false);
        if (resultStatuscreateChallenge.status === "success") {
          if (dataCupon) {
            await createUsoCupon(
              {
                cupon: dataCupon._id,
                cliente: client._id,
                planId: data._id,
              },
              token,
            );
          }
          handleClose();
          Swal.fire({
            ...swalConfig,
            icon: "success",
            title: "¡Compra Exitosa!",
            text: "Felicidades, has adquirido un nuevo desafío.",
            color: "#ffffff",
            showConfirmButton: false,
            timer: 2500,
          }).then(() => {
            router.replace("/Dashboard/evaluation/my-challenge/challenges");
          });
        } else {
          throw new Error("Error al crear el desafío");
        }
      } else {
        throw new Error("Error en la transacción");
      }
    } catch (error) {
      setProcessShow(false);
      handleClose();
      Swal.fire({
        ...swalConfig,
        icon: "error",
        text: "Hubo un error al adquirir el desafío. Intenta de nuevo.",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 3000,
      });
    }
  };

  const handleQuantityChange = (type) => {
    if (type === "increase") {
      setQuantity(quantity + 1);
    } else if (type === "decrease" && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const aplicaCupon = async () => {
    setProcessShow(true);

    try {
      if (coupon && coupon.trim() !== "") {
        const result = await validaCupon(coupon, token);

        if (result.length > 0) {
          setDataCupon(result[0]);
          const resValidaUsoClient = await validaUso(
            result[0]._id,
            client._id,
            token,
          );

          if (resValidaUsoClient >= result[0].usos) {
            setProcessShow(false);
            Swal.fire({
              ...swalConfig,
              text: "Ya ha usado este cupón el número de veces permitidas",
              color: "#ffffff",
              icon: "error",
              showConfirmButton: false,
              timer: 3000,
            });
            return;
          }

          const resValidaUsoGeneral = await validaUsoGeneral(
            result[0]._id,
            token,
          );
          if (resValidaUsoGeneral >= result[0].uso_limite) {
            setProcessShow(false);
            Swal.fire({
              ...swalConfig,
              text: "Este cupón ha superado su límite de uso",
              color: "#ffffff",
              icon: "error",
              showConfirmButton: false,
              timer: 3000,
            });
            return;
          }

          if (result[0].LimitByClient && result[0].ClientLimit !== client._id) {
            setProcessShow(false);
            Swal.fire({
              ...swalConfig,
              text: "Este cupón está asignado a otro usuario",
              color: "#ffffff",
              icon: "error",
              showConfirmButton: false,
              timer: 3000,
            });
            return;
          }

          if (
            result[0].LimitBySale &&
            result[0].numberSale !== lengthChallenge + 1
          ) {
            setProcessShow(false);
            Swal.fire({
              ...swalConfig,
              text: `Este cupón está dirigido solo a la ${numeroAPosicion(
                result[0].numberSale,
              )} compra`,
              color: "#ffffff",
              icon: "error",
              showConfirmButton: false,
              timer: 3000,
            });
            return;
          }

          const existe = await verificarDesafioLimit(data._id, result[0]);
          if (result[0].LimitByChallenge && !existe) {
            setProcessShow(false);
            Swal.fire({
              ...swalConfig,
              text: "Este cupón no es válido para este plan",
              color: "#ffffff",
              icon: "error",
              showConfirmButton: false,
              timer: 3000,
            });
            return;
          }

          setDiscountPercentage(result[0].importe);
          setDiscount(
            (data.totalPrice - totalNDiscount - totalRDiscount || 0) *
              quantity *
              result[0].importe,
          );

          Swal.fire({
            ...swalConfig,
            icon: "success",
            text: `¡Cupón aplicado! Descuento de ${(
              result[0].importe * 100
            ).toFixed(0)}%`,
            color: "#ffffff",
            showConfirmButton: false,
            timer: 2000,
          });
        } else {
          Swal.fire({
            ...swalConfig,
            text: "Cupón no válido",
            color: "#ffffff",
            icon: "error",
            showConfirmButton: false,
            timer: 2000,
          });
        }
      } else {
        setDiscountPercentage(0);
        setDiscount(0);
      }
    } catch (error) {
      Swal.fire({
        ...swalConfig,
        text: "Error al validar el cupón",
        color: "#ffffff",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
      });
    }

    setProcessShow(false);
  };

  const completaOrden = () => {
    if (termcondition) {
      Swal.fire({
        ...swalConfig,
        color: "#ffffff",
        icon: "info",
        title: "Confirmar Compra",
        html:
          data.activation === 0
            ? `¿Está seguro que desea comprar ${quantity} desafío${
                quantity > 1 ? "s" : ""
              } ${
                data.namePlan || ""
              }?<br><br>Total: <strong>${formatter.format(
                total,
              )}</strong><br>El pago se realizará desde su Wallet Veltrix.`
            : `¿Está seguro que desea comprar ${quantity} desafío${
                quantity > 1 ? "s" : ""
              } ${
                data.namePlan || ""
              }?<br><br>Total: <strong>${formatter.format(
                totalCompra,
              )}</strong><br>Pago por Activacion: <strong>${formatter.format(
                total,
              )}</strong><br>El pago se realizará desde su Wallet Veltrix.`,
        cancelButtonColor: "red",
        cancelButtonText: "Cancelar",
        showCancelButton: true,
        showConfirmButton: true,
        confirmButtonColor: theme.palette.primary.main,
        confirmButtonText: "Confirmar",
      }).then(async (response) => {
        if (response.isConfirmed) {
          buyChallenges();
        }
      });
    } else {
      Swal.fire({
        ...swalConfig,
        icon: "warning",
        text: "Debe aceptar los términos y condiciones",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  useEffect(() => {
    console.log(client?.sales);
    if (client) {
      getWalletInformation();
    }
  }, [client]);

  useEffect(() => {
    if (data && data.totalPrice) {
      setDiscount(
        (data.totalPrice - totalNDiscount - totalRDiscount) *
          quantity *
          discountPercentage,
      );
    }
  }, [quantity, data, discountPercentage]);

  const hasInsufficientFunds = walletInfo.balance < total;

  if (!data) {
    return null;
  }

  useEffect(() => {
    if (isAccepted) {
      setTermcondition(isAccepted);
    }
  }, [isAccepted]);

  return (
    <>
      <Loading show={processShow} />
      <StyledModal open={open} onClose={handleClose}>
        <Fade in={open} timeout={500}>
          <ModalContainer>
            {/* Header */}
            <ModalHeader>
              <CloseButton onClick={handleClose}>
                <FontAwesomeIcon icon={faTimes} style={{ fontSize: "18px" }} />
              </CloseButton>

              <HeaderContent>
                <HeaderIcon>
                  <FontAwesomeIcon icon={faShoppingCart} />
                </HeaderIcon>
                <HeaderText>
                  <ModalTitle>Finalizar Compra</ModalTitle>
                  <ModalSubtitle>
                    Complete los detalles de su pedido
                  </ModalSubtitle>
                </HeaderText>
              </HeaderContent>
            </ModalHeader>

            <ModalContent>
              {/* Información del Producto */}
              <Slide in direction="up" timeout={600}>
                <SectionCard>
                  <SectionHeader>
                    <SectionTitle>
                      <FontAwesomeIcon icon={faTrophy} />
                      Producto Seleccionado
                    </SectionTitle>
                  </SectionHeader>
                  <SectionContent>
                    <InfoRow>
                      <InfoLabel>
                        <FontAwesomeIcon
                          icon={faGem}
                          style={{ fontSize: "16px" }}
                        />
                        Desafío:
                      </InfoLabel>
                      <InfoValue variant="primary">
                        {`${data.typeChallenge || ""} ${
                          data.sizeChallenge || ""
                        }`}
                      </InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel>
                        <FontAwesomeIcon
                          icon={faDollarSign}
                          style={{ fontSize: "16px" }}
                        />
                        Valor Desafio:
                      </InfoLabel>
                      <InfoValue variant="default">
                        {formatter.format(data.pricePlan || 0)}
                      </InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel>
                        <FontAwesomeIcon
                          icon={faPercent}
                          style={{ fontSize: "16px" }}
                        />
                        Descuento Fijo:
                      </InfoLabel>
                      <InfoValue variant="default">
                        -{formatter.format(fixedDiscont || 0)}
                      </InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel>
                        <FontAwesomeIcon
                          icon={faPercent}
                          style={{ fontSize: "16px" }}
                        />
                        Descuentos Especiales:
                      </InfoLabel>
                      <InfoValue variant="default">
                        -
                        {formatter.format(totalNDiscount + totalRDiscount || 0)}
                      </InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel>
                        <FontAwesomeIcon
                          icon={faDollarSign}
                          style={{ fontSize: "16px" }}
                        />
                        Total Desafio:
                      </InfoLabel>
                      <InfoValue variant="default">
                        {formatter.format(
                          data.totalPrice - totalNDiscount - totalRDiscount ||
                            0,
                        )}
                      </InfoValue>
                    </InfoRow>
                    {data.activation !== 0 && (
                      <>
                        <InfoRow>
                          <InfoLabel>
                            <FontAwesomeIcon
                              icon={faDollarSign}
                              style={{ fontSize: "16px" }}
                            />
                            Precio de Activación:
                          </InfoLabel>
                          <InfoValue variant="default">
                            {formatter.format(data.valueActivation || 0)}
                          </InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel>
                            <FontAwesomeIcon
                              icon={faDollarSign}
                              style={{ fontSize: "16px" }}
                            />
                            Precio de Fondeo:
                          </InfoLabel>
                          <InfoValue variant="default">
                            {formatter.format(totalCompra - total || 0)}
                          </InfoValue>
                        </InfoRow>
                      </>
                    )}
                    {/* <InfoRow>
                      <InfoLabel>
                        <FontAwesomeIcon
                          icon={faCalculator}
                          style={{ fontSize: "16px" }}
                        />
                        Cantidad:
                      </InfoLabel>
                      <QuantityContainer>
                        <QuantityButton
                          onClick={() => handleQuantityChange("decrease")}
                          disabled={quantity <= 1}
                        >
                          <FontAwesomeIcon
                            icon={faMinus}
                            style={{ fontSize: "12px" }}
                          />
                        </QuantityButton>
                        <QuantityDisplay>{quantity}</QuantityDisplay>
                        <QuantityButton
                          onClick={() => handleQuantityChange("increase")}
                        >
                          <FontAwesomeIcon
                            icon={faPlus}
                            style={{ fontSize: "12px" }}
                          />
                        </QuantityButton>
                      </QuantityContainer>
                    </InfoRow> */}
                  </SectionContent>
                </SectionCard>
              </Slide>

              {/* Cupón de Descuento */}
              {data?.activation === 0 && (
                <Zoom in timeout={800}>
                  <SectionCard>
                    <SectionHeader>
                      <SectionTitle>
                        <FontAwesomeIcon icon={faTicket} />
                        Cupón de Descuento
                      </SectionTitle>
                    </SectionHeader>
                    <SectionContent>
                      <CouponContainer>
                        <StyledTextField
                          label="Código de cupón"
                          variant="outlined"
                          value={coupon || ""}
                          onChange={(e) => {
                            const cleanValue = e.target.value
                              .replace(/\s/g, "")
                              .toLowerCase();
                            setCoupon(cleanValue);
                          }}
                          size="small"
                          placeholder="Ingrese su cupón"
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <FontAwesomeIcon
                                  icon={faTag}
                                  style={{ color: "#07ff72", fontSize: "16px" }}
                                />
                              </InputAdornment>
                            ),
                          }}
                        />
                        <CouponButton
                          onClick={aplicaCupon}
                          disabled={!coupon || !coupon.trim()}
                          startIcon={
                            <FontAwesomeIcon
                              icon={faMagic}
                              style={{ fontSize: "14px" }}
                            />
                          }
                        >
                          Aplicar
                        </CouponButton>
                      </CouponContainer>
                      <CouponHint>
                        <FontAwesomeIcon
                          icon={faInfo}
                          style={{ fontSize: "12px" }}
                        />
                        Utilice sus cupones para obtener descuentos especiales
                      </CouponHint>
                    </SectionContent>
                  </SectionCard>
                </Zoom>
              )}

              {/* Resumen de Costos */}
              <Fade in timeout={1000}>
                <SectionCard>
                  <SectionHeader>
                    <SectionTitle>
                      <FontAwesomeIcon icon={faReceipt} />
                      Resumen de Costos
                    </SectionTitle>
                  </SectionHeader>
                  <SectionContent>
                    <InfoRow>
                      <InfoLabel>
                        <FontAwesomeIcon
                          icon={faCoins}
                          style={{ fontSize: "16px" }}
                        />
                        Subtotal:
                      </InfoLabel>
                      <InfoValue variant="default">
                        {data.activation === 0
                          ? formatter.format((data.pricePlan || 0) * quantity)
                          : formatter.format(
                              (data.valueActivation || 0) * quantity,
                            )}
                      </InfoValue>
                    </InfoRow>
                    {data.activation === 0 ? (
                      <InfoRow>
                        <InfoLabel>
                          <FontAwesomeIcon
                            icon={faCoins}
                            style={{ fontSize: "16px" }}
                          />
                          Descuentos:
                        </InfoLabel>
                        <InfoValue variant="success">
                          -
                          {formatter.format(
                            (fixedDiscont + totalNDiscount + totalRDiscount ||
                              0) * quantity,
                          )}
                        </InfoValue>
                      </InfoRow>
                    ) : (
                      <></>
                    )}

                    {discount > 0 && (
                      <InfoRow>
                        <InfoLabel>
                          <FontAwesomeIcon
                            icon={faPercent}
                            style={{ fontSize: "16px" }}
                          />
                          Descuento ({(discountPercentage * 100).toFixed(0)}%):
                        </InfoLabel>
                        <InfoValue variant="success">
                          <FontAwesomeIcon
                            icon={faRocket}
                            style={{ fontSize: "14px" }}
                          />
                          -{formatter.format(discount)}
                        </InfoValue>
                      </InfoRow>
                    )}

                    <InfoRow>
                      <InfoLabel>
                        <FontAwesomeIcon
                          icon={faWallet}
                          style={{ fontSize: "16px" }}
                        />
                        Su saldo actual:
                      </InfoLabel>
                      <InfoValue
                        variant={hasInsufficientFunds ? "error" : "success"}
                      >
                        <FontAwesomeIcon
                          icon={
                            hasInsufficientFunds
                              ? faExclamationTriangle
                              : faCheckCircle
                          }
                          style={{ fontSize: "14px" }}
                        />
                        {formatter.format(walletInfo.balance || 0)}
                      </InfoValue>
                    </InfoRow>
                  </SectionContent>
                </SectionCard>
              </Fade>

              {/* Total a Pagar */}
              <Zoom in timeout={1200}>
                <TotalCard>
                  <TotalContent>
                    <TotalLabel>Total a Pagar</TotalLabel>
                    <TotalAmount>
                      <FontAwesomeIcon
                        icon={faDollarSign}
                        style={{ fontSize: "2rem" }}
                      />
                      {total.toFixed(2)}
                    </TotalAmount>
                  </TotalContent>
                </TotalCard>
              </Zoom>

              {/* Alerta de saldo */}
              {hasInsufficientFunds && (
                <Collapse in>
                  <BalanceAlert severity="error">
                    <Box display="flex" alignItems="center" gap={1}>
                      <FontAwesomeIcon
                        icon={faExclamationTriangle}
                        style={{ fontSize: "16px" }}
                      />
                      Saldo insuficiente. Necesita recargar su wallet para
                      completar esta compra.
                    </Box>
                  </BalanceAlert>
                </Collapse>
              )}

              {/* Términos y condiciones */}
              <StyledFormControlLabel
                control={
                  <Checkbox
                    checked={termcondition}
                    onChange={(e) => setTermcondition(e.target.checked)}
                  />
                }
                label="Acepto los términos y condiciones de la compra"
              />
            </ModalContent>

            {/* Botones de Acción */}
            <ModalActions>
              <ActionButtons>
                <ActionButton
                  variant="secondary"
                  onClick={handleClose}
                  startIcon={
                    <FontAwesomeIcon
                      icon={faTimes}
                      style={{ fontSize: "16px" }}
                    />
                  }
                >
                  Cancelar
                </ActionButton>
                <ActionButton
                  variant="primary"
                  onClick={completaOrden}
                  disabled={!termcondition || hasInsufficientFunds}
                  startIcon={
                    <FontAwesomeIcon
                      icon={faShoppingCart}
                      style={{ fontSize: "16px" }}
                    />
                  }
                >
                  Completar Compra
                </ActionButton>
              </ActionButtons>
            </ModalActions>
          </ModalContainer>
        </Fade>
      </StyledModal>
    </>
  );
};

export default OrderModal;
