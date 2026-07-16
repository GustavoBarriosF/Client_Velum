"use client";
import PageContainer from "@/app/components/container/PageContainer";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getTourneyById } from "@/controllers/tourney.controller";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Box,
  Container,
  Alert,
  Typography,
  CircularProgress,
  Fade,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrophy,
  faExclamationTriangle,
  faSpinner,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import TournamentLeaderboard from "@/app/components/myComponents/TournamentLeaderboard ";
import { useClient } from "@/hooks/useClient";

// Styled Components con nueva paleta de colores
const TournamentPageContainer = styled(Container)(({ theme }) => ({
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
  minHeight: "60vh",
  padding: theme.spacing(4),
  textAlign: "center",
}));

const LoadingSpinner = styled(CircularProgress)(({ theme }) => ({
  color: "#07ff72",
  marginBottom: theme.spacing(3),
  "& .MuiCircularProgress-circle": {
    strokeLinecap: "round",
  },
}));

const LoadingText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.25rem",
  fontWeight: 600,
  marginBottom: theme.spacing(1),
}));

const LoadingSubtext = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1rem",
  opacity: 0.7,
  maxWidth: "400px",
  lineHeight: 1.6,
}));

const ErrorContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "60vh",
  padding: theme.spacing(4),
  textAlign: "center",
}));

const ErrorAlert = styled(Alert)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(244, 67, 54, 0.1) 0%, 
    rgba(211, 47, 47, 0.05) 100%)`,
  border: "1px solid rgba(244, 67, 54, 0.3)",
  borderRadius: "20px",
  backdropFilter: "blur(20px)",
  color: "#f44336",
  maxWidth: "600px",
  width: "100%",
  padding: theme.spacing(3),
  boxShadow: `
    0 8px 32px rgba(244, 67, 54, 0.2),
    0 4px 16px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(244, 67, 54, 0.1)
  `,

  "& .MuiAlert-icon": {
    color: "#f44336",
    fontSize: "2rem",
  },

  "& .MuiAlert-message": {
    fontSize: "1rem",
    fontWeight: 600,
    color: "#ffffff",
  },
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
  marginBottom: theme.spacing(2),
  maxWidth: "500px",
  lineHeight: 1.6,
}));

export default function TournamentDetailsPage() {
  const token = Cookies.get("token");
  const client = useClient();
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get("id");
  const [tournament, setTournament] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTournamentInfo = async () => {
    if (!id) {
      setError("ID del torneo no proporcionado");
      setLoading(false);
      return;
    }

    if (!token) {
      setError("Token de autenticación no encontrado");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Simular un pequeño delay para mostrar el loading state
      await new Promise((resolve) => setTimeout(resolve, 800));

      const res = await getTourneyById(token, id);

      if (res) {
        setTournament(res);
      } else {
        setError("No se pudo cargar la información del torneo");
      }
    } catch (err) {
      console.error("Error fetching tournament:", err);
      setError("Error al cargar el torneo. Por favor, intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  useEffect(() => {
    fetchTournamentInfo();
  }, [token, id]);

  // Loading state
  if (loading) {
    return (
      <TournamentPageContainer maxWidth="xl">
        <PageContainer
          title="Cargando Torneo"
          description="Cargando información del torneo"
        >
          <Fade in timeout={600}>
            <LoadingContainer>
              <LoadingSpinner size={60} thickness={4} />
              <LoadingText>Cargando información del torneo...</LoadingText>
              <LoadingSubtext>
                Obteniendo los datos más recientes de la competencia y
                preparando la tabla de posiciones
              </LoadingSubtext>
            </LoadingContainer>
          </Fade>
        </PageContainer>
      </TournamentPageContainer>
    );
  }

  // Error state
  if (error) {
    return (
      <TournamentPageContainer maxWidth="xl">
        <PageContainer title="Error" description="Error al cargar el torneo">
          <Fade in timeout={600}>
            <ErrorContainer>
              <ErrorIcon>
                <FontAwesomeIcon icon={faExclamationTriangle} />
              </ErrorIcon>
              <ErrorTitle>Error al cargar el torneo</ErrorTitle>
              <ErrorMessage>{error}</ErrorMessage>
              <ErrorAlert
                severity="error"
                icon={
                  <FontAwesomeIcon
                    icon={faExclamationTriangle}
                    style={{ fontSize: "24px" }}
                  />
                }
              >
                <Box>
                  <Typography variant="h6" component="div" sx={{ mb: 1 }}>
                    No se pudo cargar la información
                  </Typography>
                  <Typography variant="body2">
                    Verifica tu conexión a internet e intenta recargar la
                    página. Si el problema persiste, contacta al administrador.
                  </Typography>
                </Box>
              </ErrorAlert>
            </ErrorContainer>
          </Fade>
        </PageContainer>
      </TournamentPageContainer>
    );
  }

  // Success state - render leaderboard
  return (
    <TournamentPageContainer maxWidth="xl">
      <PageContainer
        title={`${tournament?.title || "Torneo"} - Tabla de Posiciones`}
        description="Tabla de posiciones del torneo"
      >
        <Fade in timeout={800}>
          <Box>
            <TournamentLeaderboard
              tournament={tournament}
              onBack={handleBack}
              token={token}
              currentClientId={client.client._id}
            />
          </Box>
        </Fade>
      </PageContainer>
    </TournamentPageContainer>
  );
}
