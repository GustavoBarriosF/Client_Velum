"use client";
import PageContainer from "@/app/components/container/PageContainer";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getTourneyById } from "@/controllers/tourney.controller";
import { useRouter, useSearchParams } from "next/navigation";
import TournamentDetail from "@/app/components/myComponents/TournamentDetail";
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
  CircularProgress,
  Backdrop,
  Button,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrophy,
  faExclamationTriangle,
  faWifi,
  faRefresh,
  faArrowLeft,
  faSpinner,
  faRocket,
  faGem,
  faFire,
  faStar,
  faStarOfLife as faSparkles,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const DetailPageContainer = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 50%,
    rgba(18, 32, 52, 0.95) 100%)`,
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

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "80vh",
  padding: theme.spacing(4),
}));

const LoadingCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
  padding: theme.spacing(6),
  textAlign: "center",
  maxWidth: "500px",
  width: "100%",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 4px 16px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
  `,
  position: "relative",
  overflow: "hidden",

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

const LoadingIcon = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  position: "relative",
  display: "inline-block",
}));

const LoadingSpinner = styled(CircularProgress)(({ theme }) => ({
  color: "#07ff72",
  "& .MuiCircularProgress-circle": {
    strokeLinecap: "round",
  },
}));

const LoadingTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.5rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(2),
  paddingTop: "4px",
  paddingBottom: "4px",
  textTransform: "uppercase",
  letterSpacing: "1px",
  overflow: "visible",
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",
}));

const LoadingText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1rem",
  fontWeight: 500,
  marginBottom: theme.spacing(1),
  opacity: 0.9,
}));

const LoadingSubtext = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  opacity: 0.7,
}));

const FloatingIcons = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  pointerEvents: "none",
  zIndex: -1,
}));

const FloatingIcon = styled(Box)(({ theme, delay = 0, radius = 100 }) => ({
  position: "absolute",
  fontSize: "2rem",
  color: "#07ff72",
  opacity: 0.1,
  animation: `orbit 8s linear infinite`,
  animationDelay: `${delay}s`,

  "@keyframes orbit": {
    "0%": {
      transform: `rotate(0deg) translateX(${radius}px) rotate(0deg)`,
    },
    "100%": {
      transform: `rotate(360deg) translateX(${radius}px) rotate(-360deg)`,
    },
  },
}));

const ErrorContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "80vh",
  padding: theme.spacing(4),
  textAlign: "center",
}));

const ErrorCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(244, 67, 54, 0.1) 0%, 
    rgba(211, 47, 47, 0.05) 100%)`,
  border: "1px solid rgba(244, 67, 54, 0.3)",
  borderRadius: "20px",
  padding: theme.spacing(4),
  maxWidth: "600px",
  width: "100%",
  textAlign: "center",
  backdropFilter: "blur(20px)",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 4px 16px rgba(244, 67, 54, 0.1),
    inset 0 1px 0 rgba(244, 67, 54, 0.1)
  `,
  position: "relative",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: "#f44336",
    borderRadius: "20px 20px 0 0",
  },
}));

const ErrorIcon = styled(Box)(({ theme }) => ({
  fontSize: "4rem",
  color: "#f44336",
  marginBottom: theme.spacing(3),
  animation: "pulse 2s ease-in-out infinite",

  "@keyframes pulse": {
    "0%, 100%": {
      opacity: 1,
      transform: "scale(1)",
    },
    "50%": {
      opacity: 0.7,
      transform: "scale(1.05)",
    },
  },
}));

const ErrorTitle = styled(Typography)(({ theme }) => ({
  color: "#f44336",
  fontWeight: 700,
  fontSize: "2rem",
  marginBottom: theme.spacing(2),
  textTransform: "uppercase",
  letterSpacing: "1px",
}));

const ErrorMessage = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.1rem",
  opacity: 0.9,
  marginBottom: theme.spacing(3),
  lineHeight: 1.6,
}));

const ActionButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "center",
  flexWrap: "wrap",
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: "linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)",
        color: "#122034",
        hoverBg: "linear-gradient(135deg, #05cc5b 0%, #07ff72 100%)",
        shadow: "0 4px 15px rgba(7, 255, 114, 0.4)",
      },
      secondary: {
        bg: "transparent",
        color: "#ffffff",
        border: "2px solid rgba(7, 255, 114, 0.4)",
        hoverBg: "rgba(7, 255, 114, 0.1)",
        shadow: "0 4px 15px rgba(7, 255, 114, 0.2)",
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
            ? "0 6px 20px rgba(7, 255, 114, 0.5)"
            : "0 6px 20px rgba(7, 255, 114, 0.3)",
      },

      "&:active": {
        transform: "translateY(0)",
      },
    };
  }
);

const SkeletonCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
  marginBottom: theme.spacing(4),
  overflow: "hidden",
  position: "relative",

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

const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: "rgba(0, 0, 0, 0.8)",
  backdropFilter: "blur(8px)",
}));

export default function TournamentDetailPage() {
  const token = Cookies.get("token");
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get("id");
  const [tournament, setTournament] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retrying, setRetrying] = useState(false);

  const fetchTournament = async (isRetry = false) => {
    if (isRetry) {
      setRetrying(true);
    } else {
      setLoading(true);
    }

    setError(null);

    try {
      // Validar que tenemos un ID
      if (!id) {
        throw new Error("ID de torneo requerido");
      }

      // Simular un pequeño delay para mostrar los loading states
      await new Promise((resolve) => setTimeout(resolve, isRetry ? 800 : 1200));

      const res = await getTourneyById(token, id);

      if (res) {
        setTournament(res);
      } else {
        throw new Error("Torneo no encontrado");
      }
    } catch (err) {
      console.error("Error fetching tournament:", err);
      setError({
        title: "Error al cargar torneo",
        message:
          err.message === "Torneo no encontrado"
            ? "El torneo que buscas no existe o ha sido eliminado."
            : "No pudimos cargar los detalles del torneo. Verifica tu conexión e intenta nuevamente.",
        code:
          err.message === "Torneo no encontrado" ? "NOT_FOUND" : "FETCH_ERROR",
      });
    } finally {
      setLoading(false);
      setRetrying(false);
    }
  };

  const handleRetry = () => {
    fetchTournament(true);
  };

  const handleGoBack = () => {
    router.back();
  };

  const handleGoToTournaments = () => {
    router.push("/Dashboard/evaluation/competitions");
  };

  const handleViewLeaderboard = () => {
    router.push(`/Dashboard/evaluation/competitions/standings-table?id=${id}`);
  };

  useEffect(() => {
    if (token && id) {
      fetchTournament();
    } else {
      setError({
        title: "Parámetros requeridos",
        message: !token
          ? "Necesitas iniciar sesión para ver los detalles del torneo."
          : "ID de torneo no válido.",
        code: !token ? "AUTH_ERROR" : "INVALID_ID",
      });
      setLoading(false);
    }
  }, [token, id]);

  const renderLoadingState = () => (
    <Fade in timeout={600}>
      <LoadingContainer>
        <LoadingCard>
          <FloatingIcons>
            <FloatingIcon delay={0} radius={80}>
              <FontAwesomeIcon icon={faGem} />
            </FloatingIcon>
            <FloatingIcon delay={2} radius={80}>
              <FontAwesomeIcon icon={faFire} />
            </FloatingIcon>
            <FloatingIcon delay={4} radius={80}>
              <FontAwesomeIcon icon={faStar} />
            </FloatingIcon>
            <FloatingIcon delay={6} radius={80}>
              <FontAwesomeIcon icon={faSparkles} />
            </FloatingIcon>
          </FloatingIcons>

          <LoadingIcon>
            <LoadingSpinner size={60} thickness={4} />
          </LoadingIcon>

          <LoadingTitle>
            {retrying ? "Actualizando..." : "Cargando Torneo"}
          </LoadingTitle>

          <LoadingText>
            {retrying
              ? "Obteniendo la información más reciente"
              : "Preparando los detalles del torneo para ti"}
          </LoadingText>

          <LoadingSubtext>Esto solo tomará unos segundos...</LoadingSubtext>
        </LoadingCard>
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
                error?.code === "NOT_FOUND"
                  ? faExclamationTriangle
                  : error?.code === "AUTH_ERROR"
                  ? faExclamationTriangle
                  : error?.code === "INVALID_ID"
                  ? faExclamationTriangle
                  : faWifi
              }
            />
          </ErrorIcon>

          <ErrorTitle>{error?.title || "Error inesperado"}</ErrorTitle>

          <ErrorMessage>
            {error?.message || "Algo salió mal al cargar el torneo."}
          </ErrorMessage>

          <ActionButtons>
            {error?.code === "NOT_FOUND" || error?.code === "INVALID_ID" ? (
              <ActionButton
                variant="primary"
                startIcon={
                  <FontAwesomeIcon
                    icon={faTrophy}
                    style={{ fontSize: "16px" }}
                  />
                }
                onClick={handleGoToTournaments}
              >
                Ver Torneos
              </ActionButton>
            ) : error?.code === "AUTH_ERROR" ? (
              <ActionButton
                variant="primary"
                startIcon={
                  <FontAwesomeIcon
                    icon={faArrowLeft}
                    style={{ fontSize: "16px" }}
                  />
                }
                onClick={handleGoBack}
              >
                Volver
              </ActionButton>
            ) : (
              <>
                <ActionButton
                  variant="primary"
                  startIcon={
                    <FontAwesomeIcon
                      icon={faRefresh}
                      style={{
                        fontSize: "16px",
                        animation: retrying
                          ? "spin 1s linear infinite"
                          : "none",
                      }}
                    />
                  }
                  onClick={handleRetry}
                  disabled={retrying}
                >
                  {retrying ? "Reintentando..." : "Reintentar"}
                </ActionButton>

                <ActionButton
                  variant="secondary"
                  startIcon={
                    <FontAwesomeIcon
                      icon={faArrowLeft}
                      style={{ fontSize: "16px" }}
                    />
                  }
                  onClick={handleGoBack}
                >
                  Volver
                </ActionButton>
              </>
            )}
          </ActionButtons>
        </ErrorCard>
      </ErrorContainer>
    </Fade>
  );

  const renderSkeletonState = () => (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Fade in timeout={400}>
        <Box>
          {/* Navigation skeleton */}
          <Box sx={{ mb: 4 }}>
            <Skeleton
              variant="rectangular"
              height={40}
              width={200}
              sx={{ mb: 2, borderRadius: "12px" }}
            />
            <Skeleton variant="text" height={30} width={300} />
          </Box>

          {/* Hero skeleton */}
          <SkeletonCard>
            <Skeleton variant="rectangular" height={450} />
          </SkeletonCard>

          {/* Content skeleton */}
          <Box sx={{ display: "flex", gap: 4 }}>
            <Box sx={{ flex: 1 }}>
              <SkeletonCard>
                <CardContent sx={{ p: 4 }}>
                  <Skeleton
                    variant="text"
                    height={40}
                    width="60%"
                    sx={{ mb: 2 }}
                  />
                  <Skeleton
                    variant="rectangular"
                    height={200}
                    sx={{ borderRadius: "12px" }}
                  />
                </CardContent>
              </SkeletonCard>
            </Box>
            <Box sx={{ width: "300px" }}>
              <SkeletonCard>
                <CardContent sx={{ p: 4 }}>
                  <Skeleton
                    variant="text"
                    height={30}
                    width="80%"
                    sx={{ mb: 2 }}
                  />
                  <Skeleton
                    variant="circular"
                    width={80}
                    height={80}
                    sx={{ mx: "auto", mb: 2 }}
                  />
                  <Skeleton
                    variant="rectangular"
                    height={8}
                    sx={{ mb: 2, borderRadius: "4px" }}
                  />
                  <Skeleton
                    variant="rectangular"
                    height={48}
                    sx={{ borderRadius: "12px" }}
                  />
                </CardContent>
              </SkeletonCard>
            </Box>
          </Box>
        </Box>
      </Fade>
    </Container>
  );

  return (
    <DetailPageContainer>
      <PageContainer
        title="Detalle del Torneo"
        description="Información completa del torneo"
      >
        {loading ? (
          renderLoadingState()
        ) : error ? (
          renderErrorState()
        ) : tournament ? (
          <Fade in timeout={1000}>
            <Box>
              <TournamentDetail
                tournament={tournament}
                onBack={handleGoBack}
                onViewLeaderboard={handleViewLeaderboard}
              />
            </Box>
          </Fade>
        ) : (
          renderSkeletonState()
        )}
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
            Actualizando torneo...
          </Typography>
        </Box>
      </StyledBackdrop>
    </DetailPageContainer>
  );
}
