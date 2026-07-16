"use client";

import Breadcrumb from "@/app/Dashboard/layout/shared/breadcrumb/Breadcrumb";
import PageContainer from "@/app/components/container/PageContainer";
import ChallengeDetails from "@/app/components/evaluation/my-challenge/ChallengeDetails";
import FondoAccountStats from "@/app/components/evaluation/my-challenge/FondoAccountStats";
import ProfitChart from "@/app/components/evaluation/my-challenge/ProfitChart";
import RetiroModal from "@/app/components/evaluation/my-challenge/RetiroModal";
import TradeHistoryTable from "@/app/components/evaluation/my-challenge/TradeHistryTable";
import RulesInsights from "@/app/components/evaluation/my-challenge/RulesInsights";
import { useTheme } from "@mui/material/styles";
import {
  accountOrderHistory,
  getAccount,
  getAccountDetails,
  getUserDetails,
} from "@/controllers/accounts.controller";
import { reviewRequestChallenge } from "@/controllers/challenge.controller";
import { getCheckLastTransaction } from "@/controllers/transactions.controller";
import {
  accountSummaryController,
  connect,
} from "@/controllers/velumClient.controller";
import { useClient } from "@/hooks/useClient";
import useInactivityLogout from "@/hooks/useInactivityLogout";
import {
  calculateUniqueDaysOperated,
  calculateRulesMetrics,
} from "@/utils/helpFunction";
import {
  faCheckCircle,
  faChartLine,
  faClock,
  faCoins,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Alert,
  Box,
  Button,
  Grid,
  Typography,
  Card,
  CardContent,
  Chip,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import Cookies from "js-cookie";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";

// Styled Components con nueva paleta de colores
const PageHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const StatusBar = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.08) 50%,
    rgba(38, 38, 39, 0.98) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "16px",
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
  position: "relative",
  overflow: "hidden",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 4px 16px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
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
      #05cc5b 50%, 
      #07ff72 100%)`,
    borderRadius: "16px 16px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const QuickStatsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: theme.spacing(2),
}));

const QuickStat = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const QuickStatIcon = styled(Box)(({ theme }) => ({
  width: "40px",
  height: "40px",
  borderRadius: "10px",
  background: `linear-gradient(135deg, rgba(7, 255, 114, 0.2), rgba(5, 204, 91, 0.1))`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  boxShadow: "0 2px 8px rgba(7, 255, 114, 0.15)",
}));

const QuickStatLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.8,
  fontSize: "0.75rem",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

const QuickStatValue = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1rem",
  fontWeight: 700,
}));

const StatusChip = styled(Chip)(({ theme, status }) => {
  const statusColors = {
    cursando: { bg: "rgba(7, 255, 114, 0.2)", color: "#07ff72" },
    fondeado: { bg: "rgba(138, 43, 226, 0.2)", color: "#ba68c8" },
    aprobada: { bg: "rgba(7, 255, 114, 0.2)", color: "#07ff72" },
    revision: { bg: "rgba(255, 193, 7, 0.2)", color: "#ffc107" },
    reprobada: { bg: "rgba(244, 67, 54, 0.2)", color: "#f44336" },
  };

  const colors = statusColors[status] || statusColors.cursando;

  return {
    backgroundColor: colors.bg,
    color: colors.color,
    fontWeight: 700,
    fontSize: "0.875rem",
    textTransform: "uppercase",
    height: "32px",
    borderRadius: "16px",
    border: `1px solid ${colors.color}40`,
    boxShadow: `0 2px 8px ${colors.color}30`,
    "& .MuiChip-label": {
      padding: "0 16px",
    },
  };
});

const WithdrawAlert = styled(Alert)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "12px",
  color: "#07ff72",
  marginTop: theme.spacing(2),
  boxShadow: "0 4px 16px rgba(7, 255, 114, 0.15)",

  "& .MuiAlert-icon": {
    color: "#07ff72",
  },

  "& .MuiAlert-message": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    gap: theme.spacing(2),
    flexWrap: "wrap",
  },
}));

const AlertLoss = styled(Alert)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(244, 67, 54, 0.15) 0%, 
    rgba(244, 67, 54, 0.08) 100%)`,
  border: "1px solid rgba(244, 67, 54, 0.3)",
  borderRadius: "12px",
  color: "#f44336",
  marginTop: theme.spacing(2),

  "& .MuiAlert-icon": {
    color: "#f44336",
  },

  "& .MuiAlert-message": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    gap: theme.spacing(2),
    flexWrap: "wrap",
  },
}));

const AlertReview = styled(Alert)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "12px",
  color: "#07ff72",
  marginTop: theme.spacing(2),

  "& .MuiAlert-icon": {
    color: "#07ff72",
  },

  "& .MuiAlert-message": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    gap: theme.spacing(2),
    flexWrap: "wrap",
  },
}));

const WithdrawButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)",
  color: "#122034",
  fontWeight: 600,
  fontSize: "0.875rem",
  textTransform: "none",
  borderRadius: "8px",
  padding: theme.spacing(1, 2),
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",
  border: "none",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #05cc5b 0%, #07ff72 100%)",
    boxShadow: "0 6px 20px rgba(7, 255, 114, 0.4)",
    transform: "translateY(-2px)",
  },
}));

const ChartGrid = styled(Grid)(({ theme }) => ({
  "& .MuiGrid-item": {
    display: "flex",
    flexDirection: "column",
  },
}));

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "400px",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.6) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  borderRadius: "16px",
  border: "1px solid rgba(7, 255, 114, 0.2)",
}));

// Configuración personalizada para SweetAlert2 - Nueva paleta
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

export default function Statistics() {
  const theme = useTheme();
  const router = useSearchParams();
  const { client, loading, error } = useClient();
  const [tokenAccount, setTokenAccount] = useState("");
  const [dataOnrderProfit, setDataOnrderProfit] = useState(null);
  const [token, setToken] = useState("");
  const account = router.get("account");

  useInactivityLogout(token);

  // Obtener token de cookie solo en el cliente
  useEffect(() => {
    if (typeof window !== "undefined") {
      setToken(Cookies.get("token") || "");
    }
  }, []);

  const [dataAccount, setDataAccount] = useState(null);
  const [accountDetails, setAccountDetails] = useState(null);
  const [checkUserDetails, setCheckUserDetails] = useState(null);
  const [orders, setOrders] = useState([]);
  const [open, setOpen] = useState(false);

  const getAccountInformation = async () => {
    if (client) {
      const resUserDetails = await getUserDetails(token, account);

      if (resUserDetails.status) {
        setCheckUserDetails(resUserDetails?.data);
      }

      const resumAccount = await getAccountDetails(token, account);
      if (resumAccount.status) {
        setAccountDetails(resumAccount?.data);
      }

      const resultDataAccount = await getAccount(token, client._id, account);

      if (resultDataAccount.status) {
        setDataAccount(resultDataAccount.data);

        const resultToken = await connect(
          resultDataAccount.data.account,
          resultDataAccount.data.masterPass,
        );
        if (resultToken.status) {
          setTokenAccount(resultToken.token);
        } else {
          setTokenAccount("");
        }
      }
    }
  };

  const getAccountOrderHistory = async () => {
    const result = await accountOrderHistory(token, account);

    const opened = (result.OpenedOrders || []).map((order) => ({
      ticket: order.ticket,
      openTime: order.openTime,
      closeTime: order.closeTime || null,
      orderType: order.orderType,
      dealType: order.dealType,
      symbol: order.symbol,
      openPrice: order.openPrice,
      closePrice: order.closePrice || null,
      lots: order.lots,
      profit: order.profit,
      swap: order.swap,
      commission: order.commission,
      drawdownTracking: order.drawdownTracking,
      status: "open",
    }));

    const history = (result.OrderHistory || []).map((order) => ({
      ticket: order.ticket,
      openTime: order.openTime,
      closeTime: order.closeTime,
      orderType: order.orderType,
      dealType: order.dealType,
      symbol: order.symbol,
      openPrice: order.openPrice,
      closePrice: order.closePrice,
      lots: order.lots,
      profit: order.profit,
      swap: order.swap,
      commission: order.commission,
      drawdownTracking: order.drawdownTracking,
      status: "close",
    }));

    const ordersGet = [...opened, ...history];
    setOrders(
      ordersGet.sort((a, b) => new Date(b.openTime) - new Date(a.openTime)),
    );
  };

  const getAccountSummary = async () => {
    const result = await accountSummaryController(tokenAccount);
    if (result.status) {
      setDataOnrderProfit(result.data);
    }
  };

  const checkLastTransaction = async () => {
    const result = await getCheckLastTransaction(client._id, token);
  };

  // Inyectar estilos CSS personalizados para SweetAlert2 - Nueva paleta
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .custom-swal-popup-dark {
        border-radius: 16px !important;
        background: #122034 !important;
        border: 1px solid rgba(7, 255, 114, 0.3) !important;
        font-family: inherit !important;
      }
      .custom-swal-title-dark {
        color: #ffffff !important;
        font-weight: 600 !important;
      }
      .custom-swal-content-dark {
        color: #ffffff !important;
      }
      .custom-swal-confirm-dark {
        background: linear-gradient(135deg, #07ff72 0%, #05cc5b 100%) !important;
        color: #122034 !important;
        border: none !important;
        border-radius: 8px !important;
        padding: 10px 20px !important;
        font-weight: 600 !important;
        margin: 0 8px !important;
        box-shadow: 0 4px 12px rgba(7, 255, 114, 0.3) !important;
      }
      .custom-swal-confirm-dark:hover {
        background: linear-gradient(135deg, #05cc5b 0%, #07ff72 100%) !important;
        box-shadow: 0 6px 20px rgba(7, 255, 114, 0.4) !important;
      }
      .custom-swal-cancel-dark {
        background: transparent !important;
        color: #ffffff !important;
        border: 2px solid rgba(7, 255, 114, 0.3) !important;
        border-radius: 8px !important;
        padding: 10px 20px !important;
        font-weight: 500 !important;
        margin: 0 8px !important;
      }
      .custom-swal-cancel-dark:hover {
        background: rgba(7, 255, 114, 0.1) !important;
        border-color: rgba(7, 255, 114, 0.5) !important;
      }
    `;
    document.head.appendChild(style);

    // Cleanup function para remover el estilo cuando el componente se desmonta
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    getAccountInformation();
  }, [client]);

  useEffect(() => {
    if (client && token) {
      checkLastTransaction();
    }
  }, [client, token]);

  useEffect(() => {
    getAccountOrderHistory();
  }, [token, account]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const applyWithdraw = () => {
    if (dataAccount.finalAt) {
      Swal.fire({
        ...swalConfig,
        text: "La cuenta está reprobada y no se pueden realizar retiros",
        color: "#ffffff",
        icon: "error",
        showConfirmButton: false,
        timer: 2500,
      });
      return;
    }
    if (checkUserDetails?.tradeDisabled) {
      Swal.fire({
        ...swalConfig,
        text: "El trading de esta cuenta se encuentra desactivado. Contacte al soporte.",
        color: "#ffffff",
        icon: "error",
        showConfirmButton: false,
        timer: 2500,
      });
      return;
    }

    const completedDays = metrics?.tradingDaysProgress?.completedCycleDays || 0;
    if (completedDays < dataAccount?.minimumtime) {
      Swal.fire({
        ...swalConfig,
        text: `La cuenta no tiene días cumplidos suficientes para cobrar (${completedDays} de ${dataAccount?.minimumtime} días necesarios)`,
        color: "#ffffff",
        icon: "error",
        showConfirmButton: false,
        timer: 3500,
      });
      return;
    }

    handleOpen();
  };

  const reviewRequest = () => {
    Swal.fire({
      title: "Confirma",
      text: `Esta apunto de solicitar la revision de la cuenta ${account} de un desafio de ${dataAccount?.typeMarket} de ${dataAccount?.typeChallenge}. ¿Desea continuar con esta acción?`,
      icon: "question",
      confirmButtonText: "Si",
      confirmButtonColor: "red",
      showCancelButton: true,
      cancelButtonText: "No",
      cancelButtonColor: theme.palette.primary.main,
      ...swalConfig,
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await reviewRequestChallenge(token, account);

        if (res.status === 200) {
          getAccountInformation();
          Swal.fire({
            text: "Cuenta en Revision",
            icon: "success",
            showConfirmButton: false,
            timer: 1500,
            width: 300,
            ...swalConfig,
          });
        } else {
          Swal.fire({
            text: `Error al solicitar la revision de la cuenta "${res.message}"`,
            icon: "error",
            showConfirmButton: false,
            timer: 1500,
            width: 300,
            ...swalConfig,
          });
        }
      }
    });
  };

  useEffect(() => {
    if (tokenAccount && tokenAccount !== "") {
      // insetData();
      // wsOnOrderUpdate();
      getAccountSummary();
    }
  }, [tokenAccount]);

  const uniqueDaysOperated = calculateUniqueDaysOperated(orders);
  const metrics = calculateRulesMetrics(orders, dataAccount, accountDetails);
  const canWithdraw =
    dataAccount?.phase === 3 &&
    metrics?.tradingDaysProgress?.completedCycleDays >=
      dataAccount?.minimumtime &&
    accountDetails?.balance - dataAccount?.capital >=
      dataAccount?.capital * dataAccount?.objective;
  const isOnDate = () => {
    const dayUTC = new Date().getUTCDate(); // día del mes en UTC
    return (dayUTC >= 10 && dayUTC <= 17) || (dayUTC >= 25 && dayUTC <= 29);
  };

  const prueba = isOnDate();

  if (!dataAccount) {
    return (
      <PageContainer
        title="Estadísticas de Desafío"
        description="Análisis detallado de tu cuenta de trading"
      >
        <LoadingContainer>
          <Typography color="#ffffff" variant="h6">
            Cargando estadísticas de tu cuenta...
          </Typography>
        </LoadingContainer>
      </PageContainer>
    );
  }

  return (
    <>
      <RetiroModal
        open={open}
        onClose={handleClose}
        dataAccount={dataAccount}
        dataAccountVelum={dataOnrderProfit}
        callBack={() => {
          getAccountInformation();
          getAccountOrderHistory();
        }}
      />

      <PageContainer
        title="Estadísticas de Desafío"
        description="Análisis detallado de tu cuenta de trading"
      >
        <PageHeader>
          <Breadcrumb
            title={`${dataAccount.typeChallenge} ${dataAccount.typeMarket} ${dataAccount.sizeChallenge}`}
            subtitle={`Desafío Veltrix ${account} - Fase ${dataAccount.phase}`}
          />
        </PageHeader>

        {/* Barra de estado rápido */}
        <StatusBar>
          <QuickStatsContainer>
            <QuickStat>
              <QuickStatIcon>
                <FontAwesomeIcon
                  icon={faChartLine}
                  style={{ color: "#07ff72", fontSize: "16px" }}
                />
              </QuickStatIcon>
              <Box>
                <QuickStatLabel>Estado</QuickStatLabel>
                <StatusChip
                  status={dataAccount.status}
                  label={dataAccount.status.toUpperCase()}
                  size="small"
                />
              </Box>
            </QuickStat>

            <QuickStat>
              <QuickStatIcon>
                <FontAwesomeIcon
                  icon={faClock}
                  style={{ color: "#07ff72", fontSize: "16px" }}
                />
              </QuickStatIcon>
              <Box>
                <QuickStatLabel>Días Operados</QuickStatLabel>
                <QuickStatValue>{uniqueDaysOperated} días</QuickStatValue>
              </Box>
            </QuickStat>

            <QuickStat>
              <QuickStatIcon>
                <FontAwesomeIcon
                  icon={faClock}
                  style={{ color: "#07ff72", fontSize: "16px" }}
                />
              </QuickStatIcon>
              <Box>
                <QuickStatLabel>Días Operados en el Cliclo</QuickStatLabel>
                <QuickStatValue>
                  {metrics?.tradingDaysProgress?.completedCycleDays} días /{" "}
                  {dataAccount?.minimumtime} días
                </QuickStatValue>
              </Box>
            </QuickStat>

            <QuickStat>
              <QuickStatIcon>
                <FontAwesomeIcon
                  icon={faCoins}
                  style={{ color: "#07ff72", fontSize: "16px" }}
                />
              </QuickStatIcon>
              <Box>
                <QuickStatLabel>Operaciones</QuickStatLabel>
                <QuickStatValue>{orders.length} total</QuickStatValue>
              </Box>
            </QuickStat>
          </QuickStatsContainer>
        </StatusBar>

        {dataAccount.lossReason !== "" && (
          <Box sx={{ mb: 2 }}>
            <AlertLoss severity="error" variant="filled">
              {dataAccount.lossReason.ruleDescription}
            </AlertLoss>
          </Box>
        )}

        {dataAccount.status === "cursando" &&
          accountDetails?.balance - dataAccount?.capital >=
            dataAccount?.capital * dataAccount?.objective && (
            <Box sx={{ mb: 2 }}>
              <AlertReview severity="success" variant="filled">
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography>
                    Has alcanzado el objetivo establecido. Ya puedes solicitar
                    la revisión de tu desafío en este momento.
                  </Typography>
                  <WithdrawButton
                    startIcon={<FontAwesomeIcon icon={faCheck} />}
                    onClick={reviewRequest}
                  >
                    Solicitud Revision
                  </WithdrawButton>
                </Box>
              </AlertReview>
            </Box>
          )}

        {/* Estadísticas principales */}
        <Box>
          <FondoAccountStats
            data={dataAccount}
            accountDetails={accountDetails}
            orderProfit={dataOnrderProfit}
          />
        </Box>

        {/* Gráficos y detalles */}
        <ChartGrid container spacing={3} mt={1}>
          <Grid item xs={12} lg={8}>
            <ProfitChart
              orders={orders.filter((item) => item.orderType !== "Balance")}
            />
          </Grid>
          <Grid item xs={12} lg={4}>
            <ChallengeDetails account={dataAccount} orders={orders} />
          </Grid>
        </ChartGrid>

        {/* Análisis de Reglas */}
        {/* <RulesInsights
          closedOrders={orders}
          dataAccount={dataAccount}
          accountDetails={accountDetails}
          metrics={metrics}
        /> */}

        {/* Alerta de retiro */}
        {canWithdraw && (
          <WithdrawAlert
            icon={
              <FontAwesomeIcon
                icon={faCheckCircle}
                style={{ fontSize: "20px" }}
              />
            }
            severity="success"
          >
            <Box sx={{ flex: 1 }}>
              <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                ¡Retiro Disponible!
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Has operado los días minimos requeridos y ahora puedes realizar
                tu retiro.
              </Typography>
            </Box>
            <WithdrawButton
              startIcon={<FontAwesomeIcon icon={faCoins} />}
              onClick={applyWithdraw}
            >
              Retirar Fondos
            </WithdrawButton>
          </WithdrawAlert>
        )}

        {/* Historial de operaciones */}
        <Grid container mt={3}>
          <Grid item xs={12}>
            <TradeHistoryTable rows={orders} />
          </Grid>
        </Grid>
      </PageContainer>
    </>
  );
}
