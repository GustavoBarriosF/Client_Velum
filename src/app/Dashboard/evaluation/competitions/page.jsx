"use client";
import PageContainer from "@/app/components/container/PageContainer";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getTournamentsForRegistration } from "@/controllers/tourney.controller";
import ClientTourneyMarketplace from "@/app/components/myComponents/ClientTourneyMarketplace";
import { useRouter } from "next/navigation";
import TournamentRegistrationModal from "@/app/components/myComponents/TournamentRegistrationModal";
import Breadcrumb from "@/app/Dashboard/layout/shared/breadcrumb/Breadcrumb";
import {
  Box,
  Typography,
  Alert,
  Skeleton,
  Card,
  CardContent,
  Fade,
  Slide,
  Zoom,
  Container,
  Grid,
  CircularProgress,
  Backdrop,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrophy,
  faRocket,
  faExclamationTriangle,
  faWifi,
  faRefresh,
  faCrown,
  faGem,
  faFire,
  faStar,
  faStarOfLife as faSparkles,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const CompetitionsContainer = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  // background: `linear-gradient(145deg,
  //   rgba(18, 32, 52, 0.95) 0%,
  //   rgba(38, 38, 39, 0.9) 50%,
  //   rgba(18, 32, 52, 0.95) 100%)`,
  position: "relative",

  "&::before": {
    content: '""',
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 20% 50%, rgba(7, 255, 114, 0.05) 0%, transparent 50%),
                 radial-gradient(circle at 80% 20%, rgba(5, 204, 91, 0.05) 0%, transparent 50%),
                 radial-gradient(circle at 40% 80%, rgba(7, 255, 114, 0.03) 0%, transparent 50%)`,
    pointerEvents: "none",
    zIndex: -1,
  },
}));

const PageHeaderSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 0, 1, 0),
  position: "relative",
}));

const WelcomeCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
  marginBottom: theme.spacing(1),
  overflow: "hidden",
  position: "relative",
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
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const WelcomeContent = styled(CardContent)(({ theme }) => ({
  textAlign: "center",
  position: "relative",
}));

const WelcomeTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "2.5rem",
  textTransform: "uppercase",
  letterSpacing: "2px",
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(2),
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",

  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
    flexDirection: "column",
    gap: theme.spacing(1),
  },
}));

const WelcomeSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.25rem",
  fontWeight: 400,
  opacity: 0.9,
  maxWidth: "700px",
  margin: "0 auto",
  lineHeight: 1.6,

  [theme.breakpoints.down("md")]: {
    fontSize: "1.1rem",
  },
}));

const WelcomeIcons = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  gap: theme.spacing(3),
  marginTop: theme.spacing(2),
  opacity: 0.7,

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(2),
  },
}));

const FloatingIcon = styled(Box)(({ theme, delay = 0 }) => ({
  fontSize: "2rem",
  color: "#07ff72",
  animation: `float 3s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",

  "@keyframes float": {
    "0%, 100%": {
      transform: "translateY(0px)",
    },
    "50%": {
      transform: "translateY(-10px)",
    },
  },

  "&:hover": {
    transform: "scale(1.2)",
    transition: "transform 0.3s ease",
    filter: "drop-shadow(0 0 12px rgba(7, 255, 114, 0.5))",
  },
}));

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "400px",
  padding: theme.spacing(2),
}));

const LoadingIcon = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(1),
  position: "relative",
}));

const LoadingText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.1rem",
  fontWeight: 600,
  marginBottom: theme.spacing(1),
  textAlign: "center",
}));

const LoadingSubtext = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  opacity: 0.7,
  textAlign: "center",
}));

const ErrorContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "400px",
  padding: theme.spacing(2),
  textAlign: "center",
}));

const ErrorCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(244, 67, 54, 0.1) 0%, 
    rgba(211, 47, 47, 0.05) 100%)`,
  border: "1px solid rgba(244, 67, 54, 0.3)",
  borderRadius: "16px",
  padding: theme.spacing(2),
  maxWidth: "500px",
  width: "100%",
  textAlign: "center",
}));

const ErrorIcon = styled(Box)(({ theme }) => ({
  fontSize: "4rem",
  color: "#f44336",
  marginBottom: theme.spacing(2),
  animation: "pulse 2s ease-in-out infinite",

  "@keyframes pulse": {
    "0%, 100%": {
      opacity: 1,
    },
    "50%": {
      opacity: 0.7,
    },
  },
}));

const ErrorTitle = styled(Typography)(({ theme }) => ({
  color: "#f44336",
  fontWeight: 700,
  fontSize: "1.5rem",
  marginBottom: theme.spacing(1),
}));

const ErrorMessage = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1rem",
  opacity: 0.8,
  marginBottom: theme.spacing(1),
}));

const RetryButton = styled(Box)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1.5, 1),
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  color: "#122034",
  borderRadius: "12px",
  fontWeight: 600,
  fontSize: "0.875rem",
  cursor: "pointer",
  transition: "all 0.3s ease",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  border: "none",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",

  "&:hover": {
    background: `linear-gradient(135deg, #05cc5b, #07ff72)`,
    transform: "translateY(-2px)",
    boxShadow: "0 6px 20px rgba(7, 255, 114, 0.4)",
  },

  "&:active": {
    transform: "translateY(0)",
  },
}));

const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: "rgba(0, 0, 0, 0.8)",
  backdropFilter: "blur(8px)",
}));

const LoadingSpinner = styled(CircularProgress)(({ theme }) => ({
  color: "#07ff72",
  "& .MuiCircularProgress-circle": {
    strokeLinecap: "round",
  },
}));

export default function Competitions() {
  const token = Cookies.get("token");
  const router = useRouter();
  const [listTournaments, setListTournaments] = useState([]);
  const [openRegister, setOpenRegister] = useState(false);
  const [selectTourney, setSelectTourney] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retrying, setRetrying] = useState(false);

  const handleOpenRegister = () => setOpenRegister(true);
  const handleCloseRegister = () => setOpenRegister(false);

  const onRegisterTourney = (tourney) => {
    setSelectTourney(tourney);
    handleOpenRegister();
  };

  const onViewTourney = async (data) => {
    router.push(`/Dashboard/evaluation/competitions/detailed?id=${data?._id}`);
  };

  const fetchTournaments = async (isRetry = false) => {
    if (isRetry) {
      setRetrying(true);
    } else {
      setLoading(true);
    }

    setError(null);

    try {
      // Simular un pequeño delay para mostrar los loading states
      await new Promise((resolve) => setTimeout(resolve, isRetry ? 800 : 1200));

      const res = await getTournamentsForRegistration(token);

      if (res && res.length > 0) {
        setListTournaments(res);
      } else {
        setListTournaments([]);
      }
    } catch (err) {
      console.error("Error fetching tournaments:", err);
      setError({
        title: "Error al cargar torneos",
        message:
          "No pudimos cargar los torneos disponibles. Verifica tu conexión e intenta nuevamente.",
        code: "FETCH_ERROR",
      });
    } finally {
      setLoading(false);
      setRetrying(false);
    }
  };

  const handleRetry = () => {
    fetchTournaments(true);
  };

  const handleRegistrationSuccess = () => {
    // Actualizar la lista después de un registro exitoso
    fetchTournaments(true);
  };

  useEffect(() => {
    if (token) {
      fetchTournaments();
    } else {
      setError({
        title: "Sesión requerida",
        message: "Necesitas iniciar sesión para ver los torneos disponibles.",
        code: "AUTH_ERROR",
      });
      setLoading(false);
    }
  }, [token]);

  const renderLoadingState = () => (
    <Fade in timeout={600}>
      <LoadingContainer>
        <LoadingIcon>
          <LoadingSpinner size={60} thickness={4} />
        </LoadingIcon>
        <LoadingText>
          {retrying
            ? "Actualizando torneos..."
            : "Cargando torneos disponibles..."}
        </LoadingText>
        <LoadingSubtext>
          {retrying
            ? "Obteniendo la información más reciente"
            : "Preparando las mejores competencias para ti"}
        </LoadingSubtext>
      </LoadingContainer>
    </Fade>
  );

  const renderErrorState = () => (
    <Fade in timeout={600}>
      <ErrorContainer>
        <ErrorCard>
          <ErrorIcon>
            <FontAwesomeIcon
              icon={
                error?.code === "AUTH_ERROR" ? faExclamationTriangle : faWifi
              }
            />
          </ErrorIcon>
          <ErrorTitle>{error?.title || "Error inesperado"}</ErrorTitle>
          <ErrorMessage>
            {error?.message || "Algo salió mal al cargar los torneos."}
          </ErrorMessage>
          {error?.code !== "AUTH_ERROR" && (
            <RetryButton onClick={handleRetry} disabled={retrying}>
              <FontAwesomeIcon
                icon={faRefresh}
                style={{
                  fontSize: "14px",
                  animation: retrying ? "spin 1s linear infinite" : "none",
                }}
              />
              {retrying ? "Reintentando..." : "Reintentar"}
            </RetryButton>
          )}
        </ErrorCard>
      </ErrorContainer>
    </Fade>
  );

  return (
    <CompetitionsContainer>
      <TournamentRegistrationModal
        open={openRegister}
        handleClose={handleCloseRegister}
        tournament={selectTourney}
        onRegistrationSuccess={handleRegistrationSuccess}
      />

      <PageContainer title="Torneos" description="Pagina de Torneo">
        <Breadcrumb
          title="Hola Trader"
          subtitle="Demuestra tu habilidad al mundo y gana grandes premios"
        />
        <Container maxWidth="xl">
          {/* Content Area */}
          <Box>
            {loading ? (
              renderLoadingState()
            ) : error ? (
              renderErrorState()
            ) : (
              <Fade in timeout={1000}>
                <Box>
                  <ClientTourneyMarketplace
                    tournaments={listTournaments}
                    onViewTourney={onViewTourney}
                    onRegisterTourney={onRegisterTourney}
                    loading={retrying}
                  />
                </Box>
              </Fade>
            )}
          </Box>
        </Container>
      </PageContainer>

      {/* Global Loading Backdrop */}
      <StyledBackdrop open={retrying}>
        <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
          <LoadingSpinner size={50} thickness={4} />
          <Typography
            variant="h6"
            sx={{
              color: "#ffffff",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Actualizando torneos...
          </Typography>
        </Box>
      </StyledBackdrop>
    </CompetitionsContainer>
  );
}
