"use client";
import PageContainer from "@/app/components/container/PageContainer";
import React, { useEffect, useState } from "react";
import Breadcrumb from "../../layout/shared/breadcrumb/Breadcrumb";
import {
  Alert,
  Box,
  Button,
  ButtonBase,
  CardContent,
  Grid,
  Typography,
  Card,
  Stack,
  Divider,
  Chip,
  IconButton,
  Fade,
  Slide,
  Zoom,
  Container,
  Skeleton,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowsRotate as faArrowsRepeat,
  faMoneyBillTransfer,
  faMoneyBillWave as faMoneySimpleFromBracket,
  faTriangleExclamation,
  faVault,
  faWallet,
  faDollarSign,
  faChartLine,
  faShield,
  faUniversity,
  faCreditCard,
  faDownload,
  faUpload,
  faExchange,
  faBalanceScale,
  faEye,
  faInfoCircle,
  faLock,
  faCheckCircle,
  faClock,
  faExclamationTriangle,
  faBan,
  faPlay,
  faQuestion,
  faArrowUp,
  faArrowDown,
  faArrowRight,
  faCoins,
  faGem,
  faCrown,
  faStarOfLife,
  faHistory,
} from "@fortawesome/free-solid-svg-icons";
import TableMyWallet from "@/app/components/evaluation/my-wallet/table";
import { useClient } from "@/hooks/useClient";
import { getMyWallet } from "@/controllers/wallet.controller";
import { getWalletRegistrate } from "@/controllers/walletExt.controller";
import { getAllTransactionsClient } from "@/controllers/transactions.controller";
import Cookies from "js-cookie";
import { formatter } from "@/utils/formatDate";
import ModalRetiro from "@/app/components/evaluation/my-wallet/ModalRetiro";
import TransferModal from "@/app/components/evaluation/my-wallet/TransferModal";
import TransferBalanceModal from "@/app/components/evaluation/my-wallet/TransferBalanceModal";
import DepositModal from "@/app/components/evaluation/my-wallet/DepositModal";
import { useSearchParams } from "next/navigation";
import Swal from "sweetalert2";
import LoadingNew from "@/app/components/myComponents/Loading";
import Loading from "@/app/loading";
import ModalVideo from "@/app/components/evaluation/my-wallet/ModalVideo";
import MediosModal from "@/app/components/evaluation/my-wallet/MediosModal";

// Styled Components con tema moderno tech - Nueva paleta
const WalletContainer = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  // background: `linear-gradient(145deg,
  //   #122034 0%,
  //   #0f1a2b 50%,
  //   #122034 100%)`,
  position: "relative",

  "&::before": {
    content: '""',
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 20% 50%, rgba(7, 255, 114, 0.06) 0%, transparent 50%),
                 radial-gradient(circle at 80% 20%, rgba(7, 255, 114, 0.04) 0%, transparent 50%),
                 radial-gradient(circle at 40% 80%, rgba(7, 255, 114, 0.05) 0%, transparent 50%)`,
    pointerEvents: "none",
    zIndex: -1,
  },
}));

const WalletHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

const WalletWelcome = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "24px",
  marginBottom: theme.spacing(2),
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.4),
    0 4px 16px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5c 50%, 
      #07ff72 100%)`,
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const WelcomeContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(4),
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(3),

  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    textAlign: "center",
    gap: theme.spacing(2),
  },
}));

const WalletIcon = styled(Box)(({ theme }) => ({
  width: "50px",
  height: "50px",
  borderRadius: "10px",
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#122034",
  fontSize: "28px",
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
    borderRadius: "10px",
    background: `linear-gradient(135deg, rgba(255, 255, 255, 0.2), transparent)`,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },

  "&:hover::after": {
    opacity: 1,
  },

  [theme.breakpoints.down("md")]: {
    width: "60px",
    height: "60px",
    fontSize: "24px",
  },
}));

const WelcomeText = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const WelcomeTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.2rem",
  lineHeight: 1,
  marginBottom: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",

  [theme.breakpoints.down("md")]: {
    fontSize: "1.5rem",
  },
}));

const WelcomeSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.8rem",
  fontWeight: 400,
  opacity: 0.85,
  lineHeight: 1.6,
}));

const WalletAddress = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1.5, 2),
  background: "rgba(7, 255, 114, 0.08)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "12px",
  marginTop: theme.spacing(2),
  maxWidth: "fit-content",

  [theme.breakpoints.down("md")]: {
    maxWidth: "100%",
  },
}));

const AddressText = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontSize: "0.8rem",
  fontWeight: 600,
  fontFamily: "monospace",
  letterSpacing: "0.5px",
  wordBreak: "break-all",
  textShadow: "0 0 8px rgba(7, 255, 114, 0.3)",
}));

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

const KYCAlert = styled(Alert)(({ theme }) => ({
  backgroundColor: "rgba(255, 152, 0, 0.1)",
  border: "1px solid rgba(255, 152, 0, 0.3)",
  color: "#ffffff",
  borderRadius: "16px",
  marginBottom: theme.spacing(3),
  padding: theme.spacing(2),

  "& .MuiAlert-icon": {
    color: "#ff9800",
    fontSize: "20px",
  },

  "& .MuiAlert-message": {
    fontWeight: 600,
    fontSize: "0.95rem",
  },
}));

const ActionsSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

const ActionsGrid = styled(Grid)(({ theme }) => ({
  marginBottom: theme.spacing(1),
}));

const ActionButton = styled(Button)(({
  theme,
  variant: buttonVariant = "primary",
  disabled: isDisabled = false,
}) => {
  const variants = {
    primary: {
      bg: isDisabled
        ? "rgba(38, 38, 39, 0.3)"
        : "linear-gradient(135deg, #07ff72 0%, #05cc5c 100%)",
      color: isDisabled ? "rgba(255, 255, 255, 0.3)" : "#122034",
      hoverBg: isDisabled
        ? "rgba(38, 38, 39, 0.3)"
        : "linear-gradient(135deg, #05cc5c 0%, #07ff72 100%)",
      shadow: isDisabled
        ? "none"
        : `0 4px 15px rgba(7, 255, 114, 0.4),
             0 0 20px rgba(7, 255, 114, 0.2)`,
    },
    secondary: {
      bg: isDisabled ? "rgba(38, 38, 39, 0.2)" : "rgba(7, 255, 114, 0.1)",
      color: isDisabled ? "rgba(255, 255, 255, 0.3)" : "#ffffff",
      border: isDisabled
        ? "1px solid rgba(38, 38, 39, 0.3)"
        : "1px solid rgba(7, 255, 114, 0.4)",
      hoverBg: isDisabled ? "rgba(38, 38, 39, 0.2)" : "rgba(7, 255, 114, 0.2)",
      shadow: isDisabled
        ? "none"
        : `0 4px 15px rgba(7, 255, 114, 0.3),
             0 0 15px rgba(7, 255, 114, 0.15)`,
    },
    deposit: {
      bg: isDisabled ? "rgba(38, 38, 39, 0.2)" : "rgba(76, 175, 80, 0.15)",
      color: isDisabled ? "rgba(255, 255, 255, 0.3)" : "#4caf50",
      border: isDisabled
        ? "1px solid rgba(38, 38, 39, 0.3)"
        : "1px solid rgba(76, 175, 80, 0.4)",
      hoverBg: isDisabled ? "rgba(38, 38, 39, 0.2)" : "rgba(76, 175, 80, 0.25)",
      shadow: isDisabled
        ? "none"
        : `0 4px 15px rgba(76, 175, 80, 0.3),
             0 0 15px rgba(76, 175, 80, 0.2)`,
    },
    withdraw: {
      bg: isDisabled ? "rgba(38, 38, 39, 0.2)" : "rgba(244, 67, 54, 0.15)",
      color: isDisabled ? "rgba(255, 255, 255, 0.3)" : "#f44336",
      border: isDisabled
        ? "1px solid rgba(38, 38, 39, 0.3)"
        : "1px solid rgba(244, 67, 54, 0.4)",
      hoverBg: isDisabled ? "rgba(38, 38, 39, 0.2)" : "rgba(244, 67, 54, 0.25)",
      shadow: isDisabled
        ? "none"
        : `0 4px 15px rgba(244, 67, 54, 0.3),
             0 0 15px rgba(244, 67, 54, 0.2)`,
    },
  };

  const style = variants[buttonVariant];

  return {
    background: style.bg,
    color: style.color,
    border: style.border || "none",
    fontWeight: 600,
    fontSize: "0.95rem",
    textTransform: "none",
    borderRadius: "16px",
    padding: theme.spacing(2, 3),
    minHeight: "64px",
    width: "100%",
    boxShadow: style.shadow,
    transition: "all 0.3s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: theme.spacing(0.5),
    cursor: isDisabled ? "not-allowed" : "pointer",

    "&:hover": {
      background: style.hoverBg,
      transform: isDisabled ? "none" : "translateY(-2px)",
      boxShadow: isDisabled
        ? style.shadow
        : buttonVariant === "primary"
          ? `0 6px 20px rgba(7, 255, 114, 0.5),
             0 0 30px rgba(7, 255, 114, 0.3)`
          : buttonVariant === "deposit"
            ? `0 6px 20px rgba(76, 175, 80, 0.4),
             0 0 25px rgba(76, 175, 80, 0.25)`
            : buttonVariant === "withdraw"
              ? `0 6px 20px rgba(244, 67, 54, 0.4),
             0 0 25px rgba(244, 67, 54, 0.25)`
              : `0 6px 20px rgba(7, 255, 114, 0.4),
             0 0 25px rgba(7, 255, 114, 0.2)`,
    },

    "&:active": {
      transform: isDisabled ? "none" : "translateY(0)",
    },

    "& .MuiButton-startIcon": {
      margin: 0,
      fontSize: "24px",
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "0.875rem",
      padding: theme.spacing(1.5, 2),
      minHeight: "56px",

      "& .MuiButton-startIcon": {
        fontSize: "20px",
      },
    },
  };
});

const BalanceSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

const BalanceGrid = styled(Grid)(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

const BalanceCard = styled(Card)(({
  theme,
  variant: cardVariant = "balance",
}) => {
  const variants = {
    balance: {
      bg: "linear-gradient(145deg, rgba(7, 255, 114, 0.15) 0%, rgba(7, 255, 114, 0.08) 100%)",
      icon: "#07ff72",
      accent: "#07ff72",
    },
    available: {
      bg: "linear-gradient(145deg, rgba(76, 175, 80, 0.15) 0%, rgba(46, 125, 50, 0.08) 100%)",
      icon: "#4caf50",
      accent: "#4caf50",
    },
    pending: {
      bg: "linear-gradient(145deg, rgba(255, 152, 0, 0.15) 0%, rgba(245, 124, 0, 0.08) 100%)",
      icon: "#ff9800",
      accent: "#ff9800",
    },
    tutorial: {
      bg: "linear-gradient(145deg, rgba(3, 169, 244, 0.15) 0%, rgba(1, 87, 155, 0.08) 100%)",
      icon: "#03a9f4",
      accent: "#03a9f4",
    },
  };

  const colors = variants[cardVariant];

  return {
    background: colors.bg,
    backdropFilter: "blur(20px)",
    border: `1px solid ${colors.accent}40`,
    borderRadius: "20px",
    height: "100%",
    position: "relative",
    overflow: "hidden",
    transition: "all 0.3s ease",
    cursor: "default",
    boxShadow: `
        0 8px 32px rgba(0, 0, 0, 0.3),
        0 4px 16px ${colors.accent}20,
        inset 0 1px 0 ${colors.accent}25
      `,

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: `linear-gradient(90deg, ${colors.accent}, ${colors.accent}cc)`,
      boxShadow: `0 0 10px ${colors.accent}80`,
    },

    "&:hover": {
      transform:
        cardVariant === "tutorial" ? "translateY(-4px)" : "translateY(-2px)",
      borderColor: `${colors.accent}80`,
      boxShadow: `
          0 12px 40px rgba(0, 0, 0, 0.4),
          0 6px 20px ${colors.accent}30,
          inset 0 1px 0 ${colors.accent}40
        `,
    },
  };
});

const BalanceContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
  textAlign: "center",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const BalanceIcon = styled(Box)(({ theme, color }) => ({
  width: "48px",
  height: "48px",
  borderRadius: "10px",
  background: `${color}20`,
  border: `2px solid ${color}60`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: color,
  fontSize: "22px",
  marginBottom: theme.spacing(1),
  transition: "all 0.3s ease",
  filter: `drop-shadow(0 0 8px ${color}60)`,

  [theme.breakpoints.down("md")]: {
    width: "48px",
    height: "48px",
    fontSize: "20px",
  },
}));

const BalanceLabel = styled(Typography)(({ theme, color }) => ({
  color: color,
  fontWeight: 700,
  fontSize: "0.9rem",
  textTransform: "uppercase",
  letterSpacing: "1px",
  marginBottom: theme.spacing(0.5),
  textShadow: `0 0 10px ${color}60`,

  [theme.breakpoints.down("md")]: {
    fontSize: "0.875rem",
  },
}));

const BalanceAmount = styled(Typography)(({ theme, color }) => ({
  color: color,
  fontWeight: 800,
  fontSize: "1.6rem",
  lineHeight: 1.2,
  fontFamily: "monospace",
  textShadow: `0 0 15px ${color}50`,

  [theme.breakpoints.down("md")]: {
    fontSize: "1.5rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.25rem",
  },
}));

const TutorialCard = styled(BalanceCard)(({ theme }) => ({
  cursor: "pointer",

  "&:hover": {
    transform: "translateY(-6px) scale(1.02)",

    "& .tutorial-icon": {
      animation: "pulse 1.5s ease-in-out infinite",
    },

    "& .tutorial-text": {
      background: `linear-gradient(135deg, #03a9f4, #0277bd)`,
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
  },

  "@keyframes pulse": {
    "0%, 100%": {
      transform: "scale(1)",
    },
    "50%": {
      transform: "scale(1.1)",
    },
  },
}));

const TransactionsSection = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(4),
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "1.2rem",
  lineHeight: 1,
  marginBottom: theme.spacing(3),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",

  "&::after": {
    content: '""',
    flex: 1,
    height: "2px",
    background: `linear-gradient(90deg, #07ff72, transparent)`,
    marginLeft: theme.spacing(2),
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const LoadingCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.03) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "20px",
  padding: theme.spacing(4),
  textAlign: "center",
}));

const LoadingContent = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(2),
}));

export default function Wallet() {
  const { client, loading, error } = useClient();
  const token = Cookies.get("token");
  const searchParams = useSearchParams();
  const idTransaction = searchParams.get("idTransaction");
  const transactionStatus = searchParams.get("status");
  const [dataWallet, setDataWallet] = useState([]);
  const [process, setProcess] = useState(false);
  const [transactions, setTransactions] = useState(undefined);
  const [walletsExternal, setWalletsExternal] = useState(undefined);
  const [openModalRetiro, setOpenModalRetiro] = useState(false);
  const [openTransferModal, setOpenTransferModal] = useState(false);
  const [openTransBalModal, setOpenTransBalModal] = useState(false);
  const [openMediosModal, setOpenMediosModal] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const conversionRate = 1;
  const networkFee = 2;
  const exchangeFee = 3.530922;

  const handleOpenModalRetiro = () => {
    if (client && client.kyc) {
      setOpenModalRetiro(true);
    } else {
      Swal.fire({
        ...swalConfig,
        text: `Para efectuar retiros debe completar el KYC.`,
        color: "#ffffff",
        icon: "warning",
        showConfirmButton: false,
        timer: 3500,
        width: 300,
      });
    }
  };
  const handleCloseModalRetiro = () => setOpenModalRetiro(false);

  const handleOpenTransferModal = () => {
    if (client && client.kyc) {
      setOpenTransferModal(true);
    } else {
      Swal.fire({
        ...swalConfig,
        text: `Para transferir debe completar el KYC.`,
        color: "#ffffff",
        icon: "warning",
        showConfirmButton: false,
        timer: 3500,
        width: 300,
      });
    }
  };
  const handleCloseTransferModal = () => setOpenTransferModal(false);

  const handleOpenTransBalModal = () => {
    if (client && client.kyc) {
      setOpenTransBalModal(true);
    } else {
      Swal.fire({
        ...swalConfig,
        text: `Para pasar saldo del retirable al disponible debe completar el KYC.`,
        color: "#ffffff",
        icon: "warning",
        showConfirmButton: false,
        timer: 3500,
        width: 300,
      });
    }
  };
  const handleCloseMediosModal = () => setOpenMediosModal(false);

  const handleOpenMediosModal = () => {
    if (client && client.kyc) {
      setOpenMediosModal(true);
    } else {
      Swal.fire({
        ...swalConfig,
        text: `Para registrar medios de pago debe completar el KYC.`,
        color: "#ffffff",
        icon: "warning",
        showConfirmButton: false,
        timer: 3500,
        width: 300,
      });
    }
  };
  const handleCloseTransBalModal = () => setOpenTransBalModal(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const getDataWallet = async () => {
    setProcess(true);
    if (client) {
      const resultWallet = await getMyWallet(client._id);
      if (resultWallet.status) {
        setDataWallet(resultWallet.data);
        if (client) {
          const resultTransactions = await getAllTransactionsClient(
            resultWallet.data._id,
            token,
          );
          if (resultTransactions.status) {
            const sortedData = resultTransactions.data.sort(
              (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
            );
            setTransactions(sortedData);
          }
        }
      }
    }

    if (client) {
      const resultWalletExt = await getWalletRegistrate(client._id, token);
      if (resultWalletExt.status) {
        setWalletsExternal(resultWalletExt.data);
      }
    }
    setProcess(false);
  };

  useEffect(() => {
    getDataWallet();
  }, [client]);

  const verificarTransaccion = async () => {
    if (idTransaction && transactionStatus) {
      if (transactionStatus === "success") {
        Swal.fire({
          text: `Su deposito fue exitoso.`,
          color: "#ffffff",
          icon: "success",
          showConfirmButton: false,
          timer: 2000,
          width: 300,
        });
      } else if (transactionStatus === "partially_paid") {
        Swal.fire({
          text: `Se ha realizado un pago parcial y tu billetera ha sido cargada con el monto correspondiente.`,
          color: "#ffffff",
          icon: "success",
          showConfirmButton: false,
          timer: 2000,
          width: 300,
        });
      } else {
        Swal.fire({
          text: `Se presento un problema durante el proceso de deposito, intente mas tarde, si el problema persiste comuniquese con el area de soporte`,
          icon: "error",
          color: "#ffffff",
          showConfirmButton: false,
          timer: 2000,
          width: 300,
        });
      }
    }
  };

  useEffect(() => {
    if (idTransaction) {
      verificarTransaccion();
    }
  }, [idTransaction]);

  const renderLoadingState = () => (
    <Container maxWidth="xl">
      <LoadingCard>
        <LoadingContent>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <Skeleton variant="circular" width={60} height={60} />
            <Box>
              <Skeleton variant="text" width={200} height={40} />
              <Skeleton variant="text" width={150} height={20} />
            </Box>
          </Box>
          <Grid container spacing={3}>
            {[...Array(4)].map((_, index) => (
              <Grid item xs={12} sm={6} lg={3} key={index}>
                <Skeleton variant="rounded" height={160} />
              </Grid>
            ))}
          </Grid>
        </LoadingContent>
      </LoadingCard>
    </Container>
  );

  return (
    <WalletContainer>
      <LoadingNew show={process} />
      <ModalVideo open={isModalOpen} onClose={handleCloseModal} />
      <DepositModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        conversionRate={conversionRate}
        networkFee={networkFee}
        exchangeFee={exchangeFee}
      />
      <MediosModal
        open={openMediosModal}
        onClose={handleCloseMediosModal}
        token={token}
      />
      <TransferBalanceModal
        open={openTransBalModal}
        handleClose={handleCloseTransBalModal}
        dataWallet={dataWallet}
        callBack={getDataWallet}
      />
      <TransferModal
        open={openTransferModal}
        handleClose={handleCloseTransferModal}
        dataWallet={dataWallet}
        callBack={getDataWallet}
      />
      <ModalRetiro
        open={openModalRetiro}
        handleClose={handleCloseModalRetiro}
        optionWE={walletsExternal}
        dataWallet={dataWallet}
        callBack={getDataWallet}
      />

      <PageContainer
        title="Mi Billetera"
        description="Wallet del Cliente Veltrix Funding"
      >
        <Container maxWidth="xl">
          {loading ? (
            renderLoadingState()
          ) : (
            <Fade in timeout={800}>
              <Box>
                {/* Header de Bienvenida */}
                <WalletHeader>
                  <Slide in direction="down" timeout={600}>
                    <WalletWelcome>
                      <WelcomeContent>
                        <WalletIcon>
                          <FontAwesomeIcon icon={faUniversity} />
                        </WalletIcon>
                        <WelcomeText>
                          <WelcomeTitle>Billetera Digital Veltrix</WelcomeTitle>
                          <WelcomeSubtitle>
                            Gestiona tus fondos de manera segura y profesional
                            con nuestra plataforma.
                          </WelcomeSubtitle>
                          <WalletAddress>
                            <FontAwesomeIcon
                              icon={faWallet}
                              style={{ color: "#07ff72", fontSize: "14px" }}
                            />
                            <Typography
                              variant="caption"
                              color="#ffffff"
                              sx={{ opacity: 0.8 }}
                            >
                              ID Billetera:
                            </Typography>
                            <AddressText>
                              {dataWallet._id || "Cargando..."}
                            </AddressText>
                          </WalletAddress>
                        </WelcomeText>
                      </WelcomeContent>
                    </WalletWelcome>
                  </Slide>
                </WalletHeader>

                {/* Botones de Acciones */}
                <ActionsSection>
                  <SectionTitle>
                    <FontAwesomeIcon icon={faCreditCard} />
                    Operaciones
                  </SectionTitle>

                  <ActionsGrid container spacing={2}>
                    {client?.sales !== false ? (
                      <>
                        <Grid item xs={6} md={3}>
                          <Zoom
                            in
                            timeout={800}
                            style={{ transitionDelay: "100ms" }}
                          >
                            <ActionButton
                              variant="deposit"
                              startIcon={<FontAwesomeIcon icon={faDownload} />}
                              onClick={() => setOpenModal(true)}
                            >
                              <Typography variant="body2" fontWeight="bold">
                                Depositar
                              </Typography>
                            </ActionButton>
                          </Zoom>
                        </Grid>

                        <Grid item xs={6} md={3}>
                          <Zoom
                            in
                            timeout={800}
                            style={{ transitionDelay: "300ms" }}
                          >
                            <ActionButton
                              variant="secondary"
                              // disabled={client && !client.kyc}
                              startIcon={<FontAwesomeIcon icon={faExchange} />}
                              onClick={handleOpenTransferModal}
                            >
                              <Typography variant="body2" fontWeight="bold">
                                Transferir
                              </Typography>
                            </ActionButton>
                          </Zoom>
                        </Grid>

                        <Grid item xs={6} md={3}>
                          <Zoom
                            in
                            timeout={800}
                            style={{ transitionDelay: "400ms" }}
                          >
                            <ActionButton
                              variant="secondary"
                              startIcon={
                                <FontAwesomeIcon icon={faArrowRight} />
                              }
                              onClick={handleOpenTransBalModal}
                            >
                              <Typography variant="body2" fontWeight="bold">
                                Trasladar
                              </Typography>
                            </ActionButton>
                          </Zoom>
                        </Grid>
                      </>
                    ) : (
                      <></>
                    )}

                    <Grid item xs={6} md={3}>
                      <Zoom
                        in
                        timeout={800}
                        style={{ transitionDelay: "200ms" }}
                      >
                        <ActionButton
                          variant="secondary"
                          // disabled={client && !client.kyc}
                          startIcon={<FontAwesomeIcon icon={faUpload} />}
                          onClick={handleOpenModalRetiro}
                        >
                          <Typography variant="body2" fontWeight="bold">
                            Retirar
                          </Typography>
                        </ActionButton>
                      </Zoom>
                    </Grid>
                  </ActionsGrid>
                </ActionsSection>

                {/* Tarjetas de Balance */}
                <BalanceSection>
                  <SectionTitle>
                    <FontAwesomeIcon icon={faChartLine} />
                    Resumen Financiero
                  </SectionTitle>

                  <BalanceGrid container spacing={3}>
                    <Grid item xs={12} sm={6} lg={3}>
                      <Zoom
                        in
                        timeout={1000}
                        style={{ transitionDelay: "200ms" }}
                      >
                        <BalanceCard variant="balance">
                          <BalanceContent>
                            <BalanceIcon color="#07ff72">
                              <FontAwesomeIcon icon={faExchange} />
                            </BalanceIcon>
                            <BalanceLabel color="#07ff72">
                              Disponible
                            </BalanceLabel>
                            <BalanceAmount color="#07ff72">
                              {formatter.format(
                                dataWallet.balance !== undefined
                                  ? dataWallet.balance
                                  : 0,
                              )}
                            </BalanceAmount>
                          </BalanceContent>
                        </BalanceCard>
                      </Zoom>
                    </Grid>

                    <Grid item xs={12} sm={6} lg={3}>
                      <Zoom
                        in
                        timeout={1000}
                        style={{ transitionDelay: "300ms" }}
                      >
                        <BalanceCard variant="available">
                          <BalanceContent>
                            <BalanceIcon color="#4caf50">
                              <FontAwesomeIcon icon={faCheckCircle} />
                            </BalanceIcon>
                            <BalanceLabel color="#4caf50">
                              Retirable
                            </BalanceLabel>
                            <BalanceAmount color="#4caf50">
                              {formatter.format(
                                dataWallet.available !== undefined
                                  ? dataWallet.available
                                  : 0,
                              )}
                            </BalanceAmount>
                          </BalanceContent>
                        </BalanceCard>
                      </Zoom>
                    </Grid>

                    <Grid item xs={12} sm={6} lg={3}>
                      <Zoom
                        in
                        timeout={1000}
                        style={{ transitionDelay: "400ms" }}
                      >
                        <BalanceCard variant="pending">
                          <BalanceContent>
                            <BalanceIcon color="#ff9800">
                              <FontAwesomeIcon icon={faClock} />
                            </BalanceIcon>
                            <BalanceLabel color="#ff9800">
                              Pendiente
                            </BalanceLabel>
                            <BalanceAmount color="#ff9800">
                              {formatter.format(
                                dataWallet.pending !== undefined
                                  ? dataWallet.pending
                                  : 0,
                              )}
                            </BalanceAmount>
                          </BalanceContent>
                        </BalanceCard>
                      </Zoom>
                    </Grid>

                    <Grid item xs={12} sm={6} lg={3}>
                      <Zoom
                        in
                        timeout={1000}
                        style={{ transitionDelay: "200ms" }}
                      >
                        <BalanceCard variant="tutorial">
                          <BalanceContent>
                            <BalanceIcon color="#03a9f4">
                              <FontAwesomeIcon icon={faBalanceScale} />
                            </BalanceIcon>
                            <BalanceLabel color="#03a9f4">
                              Balance Total
                            </BalanceLabel>
                            <BalanceAmount color="#03a9f4">
                              {formatter.format(
                                dataWallet.balance !== undefined
                                  ? dataWallet?.balance +
                                      dataWallet?.pending +
                                      dataWallet?.available
                                  : 0,
                              )}
                            </BalanceAmount>
                          </BalanceContent>
                        </BalanceCard>
                      </Zoom>
                    </Grid>
                  </BalanceGrid>
                </BalanceSection>

                {/* Tabla de Transacciones */}
                <TransactionsSection>
                  <SectionTitle>
                    <FontAwesomeIcon icon={faHistory} />
                    Historial de Transacciones
                  </SectionTitle>
                  <Fade in timeout={1200}>
                    <Box>
                      <TableMyWallet
                        rows={transactions}
                        token={token}
                        getDataWallet={getDataWallet}
                      />
                    </Box>
                  </Fade>
                </TransactionsSection>
              </Box>
            </Fade>
          )}
        </Container>
      </PageContainer>
    </WalletContainer>
  );
}
