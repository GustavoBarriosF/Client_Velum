"use client";
import Breadcrumb from "@/app/Dashboard/layout/shared/breadcrumb/Breadcrumb";
import PageContainer from "@/app/components/container/PageContainer";
import { getMyAccountsV2 } from "@/controllers/accounts.controller";
import { useClient } from "@/hooks/useClient";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Typography,
  IconButton,
  Tooltip,
  TextField,
  InputAdornment,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { formatDateToYYYYMMDD, formatter } from "@/utils/formatDate";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faSearch,
  faChartLine,
  faExternalLinkAlt,
  faCopy,
  faCalendarAlt,
  faCoins,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

// Styled Components con nueva paleta de colores
const PageHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const StatsContainer = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.08) 50%,
    rgba(38, 38, 39, 0.98) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "16px",
  padding: theme.spacing(3),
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

const SearchContainer = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "16px",
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
  boxShadow: `
    0 4px 20px rgba(0, 0, 0, 0.2),
    0 2px 8px rgba(7, 255, 114, 0.08)
  `,
}));

const DemoCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "16px",
  position: "relative",
  overflow: "hidden",
  cursor: "pointer",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  boxShadow: `
    0 4px 20px rgba(0, 0, 0, 0.15),
    0 2px 8px rgba(7, 255, 114, 0.1),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
  `,
  margin: theme.spacing(0.5, 0),

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5b 100%)`,
    borderRadius: "16px 16px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },

  "&:hover": {
    transform: "translateY(-4px) scale(1.01)",
    borderColor: "#07ff72",
    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.2),
      0 4px 16px rgba(7, 255, 114, 0.2),
      inset 0 1px 0 rgba(7, 255, 114, 0.15)
    `,
  },
}));

const IconContainer = styled(Box)(({ theme }) => ({
  width: "80px",
  height: "80px",
  borderRadius: "20px",
  background: `linear-gradient(135deg, rgba(7, 255, 114, 0.2), rgba(5, 204, 91, 0.1))`,
  border: "2px solid rgba(7, 255, 114, 0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  marginRight: theme.spacing(2),
  transition: "all 0.3s ease",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.2)",

  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: "20px",
    background: `linear-gradient(135deg, rgba(7, 255, 114, 0.15), transparent)`,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },

  "&:hover::after": {
    opacity: 1,
  },
}));

const AccountInfo = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
}));

const AccountTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1.1rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.5),
}));

const InfoRow = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(3),
  flexWrap: "wrap",
  [theme.breakpoints.down("md")]: {
    gap: theme.spacing(2),
  },
}));

const InfoItem = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.25),
}));

const InfoLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "0.75rem",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

const InfoValue = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  fontWeight: 600,
}));

const StatusChip = styled(Chip)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.2)",
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "0.75rem",
  textTransform: "uppercase",
  height: "28px",
  borderRadius: "14px",
  border: "1px solid rgba(7, 255, 114, 0.4)",
  boxShadow: "0 2px 8px rgba(7, 255, 114, 0.2)",
  "& .MuiChip-label": {
    padding: "0 12px",
  },
}));

const ActionsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
  alignItems: "flex-end",
  justifyContent: "center",
  [theme.breakpoints.down("md")]: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: theme.spacing(2),
  },
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: "linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)",
        color: "#122034",
        hoverBg: "linear-gradient(135deg, #05cc5b 0%, #07ff72 100%)",
        shadow: "0 4px 12px rgba(7, 255, 114, 0.3)",
        hoverShadow: "0 6px 20px rgba(7, 255, 114, 0.4)",
      },
      secondary: {
        bg: "transparent",
        color: "#07ff72",
        border: "1px solid rgba(7, 255, 114, 0.4)",
        hoverBg: "rgba(7, 255, 114, 0.1)",
        shadow: "none",
        hoverShadow: "0 4px 12px rgba(7, 255, 114, 0.2)",
      },
    };

    const style = variants[buttonVariant] || variants.primary;

    return {
      background: style.bg,
      color: style.color,
      border: style.border || "none",
      fontWeight: 600,
      fontSize: "0.875rem",
      textTransform: "none",
      borderRadius: "10px",
      padding: theme.spacing(1, 2),
      minWidth: "120px",
      height: "40px",
      boxShadow: style.shadow,
      transition: "all 0.3s ease",
      "&:hover": {
        background: style.hoverBg,
        transform: "translateY(-2px)",
        boxShadow: style.hoverShadow,
      },
    };
  }
);

const CopyableText = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  cursor: "pointer",
  padding: theme.spacing(0.25, 0.5),
  borderRadius: "6px",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.1)",
  },
}));

const SearchField = styled(TextField)(({ theme }) => ({
  height: 45,
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    "& fieldset": {
      borderColor: "rgba(7, 255, 114, 0.3)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(7, 255, 114, 0.5)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#07ff72",
      boxShadow: "0 0 0 2px rgba(7, 255, 114, 0.1)",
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

const EmptyState = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(6),
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.6) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  borderRadius: "16px",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  boxShadow: "0 4px 16px rgba(0, 0, 0, 0.2)",
}));

const StatsGrid = styled(Grid)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

const StatItem = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(1),
}));

const StatValue = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.5rem",
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",
}));

const StatLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.8,
  fontSize: "0.875rem",
  fontWeight: 500,
}));

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "300px",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.6) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  borderRadius: "16px",
  border: "1px solid rgba(7, 255, 114, 0.2)",
}));

export default function FreeTrial() {
  const router = useRouter();
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();
  const [accountsList, setAccountsList] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredAccounts, setFilteredAccounts] = useState([]);

  const info = async () => {
    if (!client?._id) return;

    try {
      const resultMyAccounts = await getMyAccountsV2(token, {
        idClient: client._id,
        typeChallenge: "demo",
      });

      const sortedData = resultMyAccounts.data.sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
      );

      setAccountsList(sortedData);
      setFilteredAccounts(sortedData);
    } catch (error) {
      console.error("Error fetching demo accounts:", error);
      setAccountsList([]);
      setFilteredAccounts([]);
    }
  };

  useEffect(() => {
    if (client) {
      info();
    }
  }, [client]);

  useEffect(() => {
    if (!accountsList) return;

    const filtered = accountsList.filter(
      (account) =>
        account.account
          .toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        account.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredAccounts(filtered);
  }, [searchTerm, accountsList]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Aquí podrías añadir un toast/notification
  };

  const getStats = () => {
    if (!accountsList) return { total: 0, active: 0, totalBalance: 0 };

    return {
      total: accountsList.length,
      active: accountsList.filter((acc) => acc.status === "cursando").length,
      totalBalance: accountsList.reduce(
        (sum, acc) => sum + (acc.velum?.balance || 0),
        0
      ),
    };
  };

  const stats = getStats();

  if (loading || accountsList === null) {
    return (
      <PageContainer
        title="Desafíos Demo"
        description="Practica y perfecciona tus habilidades de trading"
      >
        <PageHeader>
          <Breadcrumb
            title="Desafíos Demo"
            subtitle="Practica sin riesgo y perfecciona tu estrategia de trading."
          />
        </PageHeader>
        <LoadingContainer>
          <Typography color="#ffffff" variant="h6">
            Cargando tus cuentas demo...
          </Typography>
        </LoadingContainer>
      </PageContainer>
    );
  }

  return (
    <PageContainer
      title="Desafíos Demo"
      description="Practica y perfecciona tus habilidades de trading"
    >
      <PageHeader>
        <Breadcrumb
          title="Hola Trader"
          subtitle="Practica sin riesgo y perfecciona tu estrategia de trading."
        />
      </PageHeader>

      {/* Estadísticas */}
      <StatsContainer>
        <Typography
          variant="h6"
          sx={{
            color: "#ffffff",
            mb: 2,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <FontAwesomeIcon icon={faRocket} style={{ color: "#07ff72" }} />
          Resumen de Cuentas Demo
        </Typography>
        <StatsGrid container spacing={3}>
          <Grid item xs={12} md={4}>
            <StatItem>
              <StatValue>{stats.total}</StatValue>
              <StatLabel>Total de Cuentas</StatLabel>
            </StatItem>
          </Grid>
          <Grid item xs={12} md={4}>
            <StatItem>
              <StatValue>{stats.active}</StatValue>
              <StatLabel>Cuentas Activas</StatLabel>
            </StatItem>
          </Grid>
          <Grid item xs={12} md={4}>
            <StatItem>
              <StatValue>{formatter.format(stats.totalBalance)}</StatValue>
              <StatLabel>Balance Actual</StatLabel>
            </StatItem>
          </Grid>
        </StatsGrid>
      </StatsContainer>

      {/* Búsqueda
      <SearchContainer>
        <SearchField
          fullWidth
          label="Buscar cuentas demo"
          placeholder="Número de cuenta, estado..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FontAwesomeIcon icon={faSearch} style={{ color: "#07ff72" }} />
              </InputAdornment>
            ),
          }}
        />
      </SearchContainer> */}

      {/* Lista de cuentas */}
      <Box>
        <Box sx={{ mb: 2, px: 1 }}>
          <Typography color="#ffffff" variant="body2" sx={{ opacity: 0.8 }}>
            {filteredAccounts.length} cuenta
            {filteredAccounts.length !== 1 ? "s" : ""} demo encontrada
            {filteredAccounts.length !== 1 ? "s" : ""}
          </Typography>
        </Box>

        {filteredAccounts.length > 0 ? (
          <Grid container spacing={2}>
            {filteredAccounts.map((account) => (
              <Grid item xs={12} key={account._id}>
                <DemoCard
                  onClick={() => {
                    router.push(
                      `/Dashboard/evaluation/my-challenge/challenges/statistics?account=${account.account}`
                    );
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Grid container alignItems="center" spacing={2}>
                      {/* Icono */}
                      <Grid item>
                        <IconContainer>
                          <FontAwesomeIcon
                            icon={faRocket}
                            style={{ color: "#07ff72", fontSize: "24px" }}
                          />
                        </IconContainer>
                      </Grid>

                      {/* Información principal */}
                      <Grid item xs>
                        <AccountInfo>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              mb: 1,
                            }}
                          >
                            <AccountTitle variant="h6">
                              Cuenta Demo
                            </AccountTitle>
                            <StatusChip
                              label={account.status.toUpperCase()}
                              size="small"
                              sx={
                                account.status === "reprobada"
                                  ? {
                                      color: "#f44336",
                                      bgcolor: "rgba(244, 67, 54, 0.2)",
                                      borderColor: "#f44336",
                                    }
                                  : {}
                              }
                            />
                          </Box>

                          <InfoRow>
                            <InfoItem>
                              <InfoLabel>Login</InfoLabel>
                              <Tooltip
                                title="Hacer clic para copiar"
                                slotProps={{
                                  tooltip: {
                                    sx: {
                                      bgcolor: "#07ff72",
                                      color: "#122034",
                                    },
                                  },
                                }}
                              >
                                <CopyableText
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    copyToClipboard(account.account);
                                  }}
                                >
                                  <InfoValue>{account.account}</InfoValue>
                                  <FontAwesomeIcon
                                    icon={faCopy}
                                    style={{
                                      color: "#07ff72",
                                      fontSize: "12px",
                                    }}
                                  />
                                </CopyableText>
                              </Tooltip>
                            </InfoItem>

                            <InfoItem>
                              <InfoLabel>Balance</InfoLabel>
                              <InfoValue>
                                {formatter.format(account.velum?.balance || 0)}
                              </InfoValue>
                            </InfoItem>

                            <InfoItem>
                              <InfoLabel>Fecha Fin</InfoLabel>
                              <InfoValue>
                                {account.finalAt
                                  ? formatDateToYYYYMMDD(account.finalAt)
                                  : "Sin límite"}
                              </InfoValue>
                            </InfoItem>

                            <InfoItem>
                              <InfoLabel>Tipo</InfoLabel>
                              <InfoValue>Demo Trading</InfoValue>
                            </InfoItem>
                          </InfoRow>
                        </AccountInfo>
                      </Grid>

                      {/* Acciones */}
                      <Grid item>
                        <ActionsContainer>
                          <ActionButton
                            variant="secondary"
                            startIcon={
                              <FontAwesomeIcon icon={faExternalLinkAlt} />
                            }
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(
                                "https://app.veltrixfunding.com/",
                                "_blank",
                                "noopener,noreferrer"
                              );
                            }}
                          >
                            Operar
                          </ActionButton>
                        </ActionsContainer>
                      </Grid>
                    </Grid>
                  </CardContent>
                </DemoCard>
              </Grid>
            ))}
          </Grid>
        ) : (
          <EmptyState>
            <Image src="/images/kings/kingsicon.svg" width={70} height={70} />
            <Typography variant="h6" sx={{ color: "#ffffff", mb: 1, mt: 2 }}>
              {searchTerm
                ? "No se encontraron cuentas"
                : "No tienes cuentas demo"}
            </Typography>
            <Typography variant="body2" sx={{ color: "#ffffff", opacity: 0.7 }}>
              {searchTerm
                ? "Intenta ajustar tu búsqueda para encontrar más resultados"
                : "Las cuentas demo te permiten practicar sin riesgo. ¡Solicita una cuenta demo para empezar!"}
            </Typography>
            <Box sx={{ py: 2 }}>
              <ActionButton
                variant="primary"
                onClick={() => {
                  router.push("/Dashboard/evaluation/get-challenge/freeTrial");
                }}
              >
                Adquirir Desafío Demo
              </ActionButton>
            </Box>
          </EmptyState>
        )}
      </Box>
    </PageContainer>
  );
}
