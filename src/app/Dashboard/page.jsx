"use client";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";

import PageContainer from "@/app/components/container/PageContainer";
// components
import TopCards from "@/app/components/dashboards/modern/TopCards";
import SyntheticSymbols from "../components/dashboards/chart/SyntheticSymbols";
import ForexSymbols from "../components/dashboards/chart/ForexSymbols";
import ProfitLastChallenge from "../components/dashboards/chart/ProfitLastChallenge";
import useInactivityLogout from "@/hooks/useInactivityLogout";
import Cookies from "js-cookie";
import { getStatisticController } from "@/controllers/dashboard.controller";
import { useClient } from "@/hooks/useClient";
import LoadingNew from "../components/myComponents/Loading";
import { Alert, Button, Card } from "@mui/material";
import { useUser } from "@/hooks/useUser";
import { resendVerificationController } from "@/controllers/users.controller";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";
import Breadcrumb from "./layout/shared/breadcrumb/Breadcrumb";
import Swal from "sweetalert2";

// Paleta centralizada
const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

// Styled components con el nuevo tema
const DashboardContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  padding: theme.spacing(0, 0, 1, 0),
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${COLORS.light}, ${COLORS.secondary})`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.2rem",
  marginBottom: theme.spacing(1.5),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    fontSize: "1rem",
  },
}));

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: "12px",
  background: `linear-gradient(145deg,
    ${COLORS.primary} 0%,
    ${COLORS.dark} 100%)`,
  backdropFilter: "blur(20px)",
  border: `1px solid rgba(7, 255, 114, 0.25)`,
  boxShadow: `
    0 6px 24px rgba(0, 0, 0, 0.35),
    0 3px 12px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.04)
  `,
  transition: "all 0.3s ease",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg,
      ${COLORS.secondary} 0%,
      ${COLORS.light} 50%,
      ${COLORS.secondary} 100%)`,
    opacity: 0.7,
  },
  "&:hover": {
    transform: "translateY(-3px)",
    boxShadow: `
      0 8px 30px rgba(0, 0, 0, 0.45),
      0 4px 15px rgba(7, 255, 114, 0.15),
      inset 0 1px 0 rgba(255, 255, 255, 0.06)
    `,
    "&::before": {
      opacity: 1,
    },
  },
}));

const MetricsSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

const ChartsSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

const AnalyticsSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(1.5),
}));

const StyledGrid = styled(Grid)(({ theme }) => ({
  "& .MuiGrid-item": {
    display: "flex",
    flexDirection: "column",
  },
}));

const EmptyState = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(4),
  color: COLORS.light,
  opacity: 0.85,
  "& .empty-icon": {
    fontSize: "3rem",
    marginBottom: theme.spacing(1.5),
    background: `linear-gradient(135deg, ${COLORS.secondary}, ${COLORS.light})`,
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
}));

const LoadingOverlay = styled(Box)(({ theme }) => ({
  position: "relative",
  "&.loading": {
    opacity: 0.6,
    pointerEvents: "none",
    "&::after": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(18, 32, 52, 0.7)",
      backdropFilter: "blur(2px)",
      zIndex: 10,
    },
  },
}));

const QuickStats = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(1.5),
  flexWrap: "wrap",
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

const StatBadge = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(0.5, 1.5),
  borderRadius: "10px",
  background: `linear-gradient(135deg,
    rgba(7, 255, 114, 0.16) 0%,
    rgba(7, 255, 114, 0.08) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.45)",
  color: COLORS.light,
  fontWeight: 600,
  fontSize: "0.75rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  transition: "all 0.3s ease",
  "&:hover": {
    background: `linear-gradient(135deg,
      rgba(7, 255, 114, 0.24) 0%,
      rgba(7, 255, 114, 0.12) 100%)`,
    borderColor: "rgba(7, 255, 114, 0.7)",
    transform: "translateY(-1px)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.2)",
  },
}));

const GreetingContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(1.5),
  padding: theme.spacing(0, 1),
}));

const GreetingTitle = styled(Typography)(({ theme }) => ({
  color: COLORS.light,
  fontWeight: 600,
  marginBottom: theme.spacing(0.25),
  fontSize: "1.75rem",
  background: `linear-gradient(135deg, ${COLORS.light}, ${COLORS.secondary})`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
}));

const GreetingSubtitle = styled(Typography)(({ theme }) => ({
  color: COLORS.light,
  opacity: 0.8,
  fontSize: "0.875rem",
}));

const EmptyStateTitle = styled(Typography)(({ theme }) => ({
  color: COLORS.light,
  opacity: 0.85,
  marginBottom: theme.spacing(1),
}));

const EmptyStateSubtitle = styled(Typography)(({ theme }) => ({
  color: COLORS.light,
  opacity: 0.6,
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

const StyledAlert = styled(Alert)(({ theme }) => ({
  marginTop: theme.spacing(1),
  marginBottom: theme.spacing(2),
  borderRadius: "12px",
  border: "1px solid rgba(7, 255, 114, 0.4)",
  background: `linear-gradient(135deg,
    rgba(18, 32, 52, 0.9) 0%,
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(10px)",
  "& .MuiAlert-icon": {
    color: COLORS.secondary,
  },
  "& .MuiAlert-message": {
    color: COLORS.light,
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    flexWrap: "wrap",
    gap: theme.spacing(1),
  },
}));

const ResendButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg,
    ${COLORS.secondary} 0%,
    ${COLORS.light} 100%)`,
  color: COLORS.primary,
  fontWeight: 600,
  fontSize: "0.875rem",
  textTransform: "none",
  borderRadius: 8,
  padding: "6px 16px",
  boxShadow: "0 2px 8px rgba(7, 255, 114, 0.4)",
  border: "none",
  transition: "all 0.3s ease",
  "&:hover": {
    background: `linear-gradient(135deg,
      ${COLORS.light} 0%,
      ${COLORS.secondary} 100%)`,
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.5)",
    transform: "translateY(-1px)",
  },
  "&:active": {
    transform: "translateY(0)",
  },
  [theme.breakpoints.down("sm")]: {
    marginTop: theme.spacing(1),
    width: "100%",
  },
}));

export default function Dashboard() {
  const user = useUser();
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();
  useInactivityLogout(token);
  const [isLoading, setLoading] = useState(true);
  const [statistics, setStatistics] = useState(null);
  const [process, setProcess] = useState(false);

  const showSuccessAlert = (message) => {
    Swal.fire({
      ...swalConfig,
      title: "¡Correo Enviado!",
      color: "#ffffff",
      text: message,
      icon: "success",
      confirmButtonText: "Entendido",
      width: 400,
    });
  };

  const showErrorAlert = (message) => {
    Swal.fire({
      ...swalConfig,
      title: "Error",
      color: "#ffffff",
      text: message || "No se pudo enviar el correo de verificación",
      icon: "error",
      confirmButtonText: "Intentar de nuevo",
      width: 400,
    });
  };

  const resendverification = async () => {
    try {
      const result = await resendVerificationController({
        email: user.email,
        nameUser: user.nameUser,
      });

      if (result.status) {
        showSuccessAlert(result.data.message);
      } else {
        showErrorAlert(result.message);
      }
    } catch (error) {
      showErrorAlert("Error al enviar el correo de verificación");
    }
  };

  const getStatisticDashboard = async () => {
    setProcess(true);
    try {
      const result = await getStatisticController(client._id, token);
      setStatistics(result.data);
    } catch (error) {
      console.error("Error fetching statistics:", error);
    } finally {
      setProcess(false);
    }
  };

  useEffect(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    if (client && !loading) {
      getStatisticDashboard();
    }
  }, [client, loading]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Buenos días";
    if (hour < 18) return "Buenas tardes";
    return "Buenas noches";
  };

  return (
    <>
      <LoadingNew show={process} />
      <PageContainer
        title="Dashboard - Veltrix Funding"
        description="Panel de control principal de Veltrix Funding"
      >
        <Breadcrumb
          title="Bienvenido Trader"
          subtitle="Gestiona tus desafíos y cuentas fondeadas desde la plataforma Veltrix Funding"
        />
        <DashboardContainer>
          {!user?.emailVerified && (
            <StyledAlert
              sx={{ display: "flex", alignItems: "center" }}
              icon={
                <FontAwesomeIcon
                  icon={faTriangleExclamation}
                  width={20}
                  height={20}
                />
              }
              severity="warning"
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  flexWrap: { xs: "wrap", sm: "nowrap" },
                  gap: 1,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: COLORS.light,
                    fontWeight: 500,
                    flex: 1,
                  }}
                >
                  Verificación de correo pendiente. Revisa tu bandeja de
                  entrada.
                </Typography>
                <ResendButton onClick={resendverification}>
                  Reenviar Correo
                </ResendButton>
              </Box>
            </StyledAlert>
          )}

          <GreetingContainer>
            <GreetingTitle variant="h4">
              Hola {client?.firstname ? ` ${client.firstname}` : ""}
            </GreetingTitle>
            <GreetingSubtitle variant="body1">
              Que tengas un exitoso día de trading
            </GreetingSubtitle>
          </GreetingContainer>

          {statistics?.estadistica && (
            <QuickStats>
              <StatBadge elevation={0}>📊 Dashboard Actualizado</StatBadge>
              <StatBadge elevation={0}>🔄 Datos en Tiempo Real</StatBadge>
              <StatBadge elevation={0}>⚡ Análisis Avanzado</StatBadge>
            </QuickStats>
          )}

          <LoadingOverlay className={process ? "loading" : ""}>
            <StyledGrid container spacing={1.5}>
              <Grid item xs={12} sm={4}>
                <MetricsSection>
                  <StyledCard>
                    <TopCards data={statistics?.estadistica} />
                  </StyledCard>
                </MetricsSection>
              </Grid>

              <Grid item xs={12} sm={8}>
                <AnalyticsSection>
                  <StyledCard>
                    <ProfitLastChallenge
                      data={statistics?.ultimoDesafioCliente}
                    />
                  </StyledCard>
                </AnalyticsSection>
              </Grid>

              <Grid item xs={12}>
                <ChartsSection>
                  <Grid container spacing={1.5}>
                    <Grid item xs={12} lg={6}>
                      <StyledCard sx={{ height: "100%" }}>
                        <SyntheticSymbols data={statistics?.simbolosMasUsado} />
                      </StyledCard>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      <StyledCard sx={{ height: "100%" }}>
                        <ForexSymbols data={statistics?.simbolosMasBeneficio} />
                      </StyledCard>
                    </Grid>
                  </Grid>
                </ChartsSection>
              </Grid>

              {statistics && false && (
                <Grid item xs={12} lg={8}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      minHeight: "200px",
                    }}
                  >
                    <EmptyState>
                      <EmptyStateTitle variant="h6">
                        Más análisis próximamente
                      </EmptyStateTitle>
                      <EmptyStateSubtitle variant="body2">
                        Estamos preparando más herramientas para tu dashboard
                      </EmptyStateSubtitle>
                    </EmptyState>
                  </Box>
                </Grid>
              )}
            </StyledGrid>
          </LoadingOverlay>

          {!process && !statistics && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "250px",
                mt: 3,
              }}
            >
              <EmptyState>
                <EmptyStateTitle variant="h5">
                  Cargando tu dashboard
                </EmptyStateTitle>
                <EmptyStateSubtitle variant="body1">
                  Estamos preparando tus datos de Veltrix Funding
                </EmptyStateSubtitle>
              </EmptyState>
            </Box>
          )}
        </DashboardContainer>
      </PageContainer>
    </>
  );
}
