"use client";
import PageContainer from "@/app/components/container/PageContainer";
import React, { useEffect, useState } from "react";
import Breadcrumb from "@/app/Dashboard/layout/shared/breadcrumb/Breadcrumb";
import {
  Alert,
  Box,
  Card,
  Chip,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Tab,
  Tabs,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CardMyChallenge from "@/app/components/evaluation/my-challenge/CardMyChallenge";
import { useSelector } from "react-redux";
import { getMyAccounts } from "@/controllers/accounts.controller";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faSearch,
  faFilter,
} from "@fortawesome/free-solid-svg-icons";
import useInactivityLogout from "@/hooks/useInactivityLogout";
import Cookies from "js-cookie";
import { useClient } from "@/hooks/useClient";
import Image from "next/image";

// Styled Components con nueva paleta de colores
const PageHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const FilterContainer = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "16px",
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 4px 16px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
  `,
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  "& .MuiTabs-indicator": {
    background: `linear-gradient(90deg, #07ff72 0%, #05cc5b 100%)`,
    height: "3px",
    borderRadius: "2px",
    boxShadow: "0 2px 8px rgba(7, 255, 114, 0.3)",
  },
  "& .MuiTab-root": {
    color: "#ffffff",
    opacity: 0.7,
    fontWeight: 600,
    textTransform: "none",
    fontSize: "1rem",
    minHeight: "48px",
    transition: "all 0.3s ease",
    "&:hover": {
      color: "#07ff72",
      opacity: 1,
    },
    "&.Mui-selected": {
      color: "#07ff72",
      opacity: 1,
      fontWeight: 700,
    },
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  color: "#ffffff",
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "rgba(7, 255, 114, 0.3)",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "rgba(7, 255, 114, 0.5)",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#07ff72",
    boxShadow: "0 0 0 2px rgba(7, 255, 114, 0.1)",
  },
  "& .MuiSvgIcon-root": {
    color: "#07ff72",
  },
  "& .MuiMenuItem-root": {
    backgroundColor: "#122034",
    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.08)",
    },
  },
}));

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  "& .MuiInputLabel-root": {
    color: "#ffffff",
    opacity: 0.8,
    "&.Mui-focused": {
      color: "#07ff72",
    },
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
  "& .MuiInputAdornment-root": {
    color: "#07ff72",
  },
}));

const ResultsContainer = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

const ResultsHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(2),
  padding: theme.spacing(0, 1),
}));

const ResultsCount = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.8,
  fontSize: "0.875rem",
  fontWeight: 500,
}));

const StatusChip = styled(Chip)(({ theme, status }) => {
  const statusColors = {
    cursando: {
      bg: "rgba(7, 255, 114, 0.15)",
      color: "#07ff72",
      border: "rgba(7, 255, 114, 0.3)",
    },
    fondeado: {
      bg: "rgba(138, 43, 226, 0.15)",
      color: "#ba68c8",
      border: "rgba(138, 43, 226, 0.3)",
    },
    aprobada: {
      bg: "rgba(7, 255, 114, 0.15)",
      color: "#07ff72",
      border: "rgba(7, 255, 114, 0.3)",
    },
    revision: {
      bg: "rgba(255, 193, 7, 0.15)",
      color: "#ffc107",
      border: "rgba(255, 193, 7, 0.3)",
    },
    reprobada: {
      bg: "rgba(244, 67, 54, 0.15)",
      color: "#f44336",
      border: "rgba(244, 67, 54, 0.3)",
    },
  };

  const colors = statusColors[status] || statusColors.cursando;

  return {
    backgroundColor: colors.bg,
    color: colors.color,
    border: `1px solid ${colors.border}`,
    fontWeight: 600,
    fontSize: "0.75rem",
  };
});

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

const FilterIcon = styled(FontAwesomeIcon)(({ theme }) => ({
  color: "#07ff72",
  marginRight: theme.spacing(1),
}));

export default function MyChallenge() {
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();
  const user = Cookies.get("user");
  useInactivityLogout(token);

  const [myAccountsChallenge, setMyAccountsChallenge] = useState(null);
  const [listMyAccountsChallenge, setlistMyAccountsChallenge] = useState(null);
  const [filtros, setFiltros] = useState({
    status: "all",
    typeMarket: "",
    typeChallenge: "",
    search: "",
  });

  // Status tabs
  const statusTabs = [
    { value: "all", label: "Todos", count: 0 },
    { value: "cursando", label: "En Curso", count: 0 },
    { value: "fondeado", label: "Fondeados", count: 0 },
    { value: "aprobada", label: "Aprobados", count: 0 },
    { value: "reprobada", label: "Reprobados", count: 0 },
  ];

  const [tabCounts, setTabCounts] = useState(statusTabs);

  const filterMyAccountsChallenge = async () => {
    if (!listMyAccountsChallenge) return;

    let filtered = listMyAccountsChallenge.filter(
      (account) => account.typeChallenge !== "demo"
    );

    // Aplicar filtros
    if (filtros.status !== "all") {
      filtered = filtered.filter(
        (account) => account.status === filtros.status
      );
    }

    if (filtros.typeMarket) {
      filtered = filtered.filter(
        (account) => account.typeMarket === filtros.typeMarket
      );
    }

    if (filtros.typeChallenge) {
      filtered = filtered.filter(
        (account) => account.typeChallenge === filtros.typeChallenge
      );
    }

    if (filtros.search) {
      filtered = filtered.filter(
        (account) =>
          account.account
            .toString()
            .toLowerCase()
            .includes(filtros.search.toLowerCase()) ||
          account.typeMarket
            .toLowerCase()
            .includes(filtros.search.toLowerCase()) ||
          account.typeChallenge
            .toLowerCase()
            .includes(filtros.search.toLowerCase())
      );
    }

    // Ordenar por fecha
    filtered.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    setMyAccountsChallenge(filtered);
  };

  const getMyAccountChallenge = async () => {
    const result = await getMyAccounts(token, client._id);
    const sortedData = result.data.sort(
      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
    );

    setlistMyAccountsChallenge(sortedData);

    // Calcular conteos para tabs
    const counts = statusTabs.map((tab) => ({
      ...tab,
      count:
        tab.value === "all"
          ? sortedData.filter((acc) => acc.typeChallenge !== "demo").length
          : sortedData.filter(
              (acc) => acc.status === tab.value && acc.typeChallenge !== "demo"
            ).length,
    }));
    setTabCounts(counts);
  };

  useEffect(() => {
    if (client && user) {
      getMyAccountChallenge();
    }
  }, [client, user]);

  useEffect(() => {
    filterMyAccountsChallenge();
  }, [filtros, listMyAccountsChallenge]);

  const market = [
    { value: "", label: "Todos los mercados" },
    { value: "Synthetics", label: "Synthetics" },
    { value: "Forex", label: "Forex" },
  ];

  const listTypeChallenge = [
    { value: "", label: "Todos los tipos" },
    { value: "Sundry", label: "Sundry" },
    { value: "Single", label: "Single" },
  ];

  const handleTabChange = (event, newValue) => {
    setFiltros({ ...filtros, status: newValue });
  };

  const getStatusDisplay = (status) => {
    const statusMap = {
      cursando: "En Curso",
      fondeado: "Fondeado",
      aprobada: "Aprobado",
      revision: "En Revisión",
      reprobada: "Reprobado",
    };
    return statusMap[status] || status;
  };

  return (
    <PageContainer
      title="Mis Desafíos"
      description="Visualiza y gestiona todos tus desafíos de trading"
    >
      <PageHeader>
        <Breadcrumb
          title="Hola Trader"
          subtitle="En esta sección puedes verificar tus desafíos adquiridos"
        />
      </PageHeader>

      <FilterContainer>
        {/* Tabs de estado */}
        <Box sx={{ borderBottom: "1px solid rgba(7, 255, 114, 0.2)", mb: 3 }}>
          <StyledTabs
            value={filtros.status}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
          >
            {tabCounts.map((tab) => (
              <Tab
                key={tab.value}
                value={tab.value}
                label={
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    {tab.label}
                    <StatusChip
                      status={tab.value}
                      label={tab.count}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                }
              />
            ))}
          </StyledTabs>
        </Box>

        {/* Filtros adicionales */}
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <SearchField
              fullWidth
              label="Buscar desafíos"
              placeholder="Login, mercado, tipo..."
              value={filtros.search}
              onChange={(e) =>
                setFiltros({ ...filtros, search: e.target.value })
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <FontAwesomeIcon
                      icon={faSearch}
                      style={{ color: "#07ff72" }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <StyledFormControl fullWidth>
              <InputLabel>Mercado</InputLabel>
              <StyledSelect
                value={filtros.typeMarket}
                label="Mercado"
                onChange={(e) =>
                  setFiltros({ ...filtros, typeMarket: e.target.value })
                }
              >
                {market.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </StyledSelect>
            </StyledFormControl>
          </Grid>

          <Grid item xs={12} md={4}>
            <StyledFormControl fullWidth>
              <InputLabel>Tipo de Desafío</InputLabel>
              <StyledSelect
                value={filtros.typeChallenge}
                label="Tipo de Desafío"
                onChange={(e) =>
                  setFiltros({ ...filtros, typeChallenge: e.target.value })
                }
              >
                {listTypeChallenge.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </StyledSelect>
            </StyledFormControl>
          </Grid>
        </Grid>
      </FilterContainer>

      <ResultsContainer>
        <ResultsHeader>
          <ResultsCount>
            {myAccountsChallenge ? (
              <>
                {myAccountsChallenge.length} desafío
                {myAccountsChallenge.length !== 1 ? "s" : ""} encontrado
                {myAccountsChallenge.length !== 1 ? "s" : ""}
                {filtros.status !== "all" &&
                  ` • ${getStatusDisplay(filtros.status)}`}
              </>
            ) : (
              "Cargando..."
            )}
          </ResultsCount>
        </ResultsHeader>

        {/* Resultados */}
        {myAccountsChallenge !== null && myAccountsChallenge.length > 0 ? (
          <Grid container spacing={2}>
            {myAccountsChallenge.map((challenge, index) => (
              <Grid item xs={12} key={index}>
                <CardMyChallenge data={challenge} />
              </Grid>
            ))}
          </Grid>
        ) : myAccountsChallenge === null ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
            <Typography color="#ffffff" variant="h6">
              Cargando tus desafíos...
            </Typography>
          </Box>
        ) : (
          <EmptyState>
            <Image src="/images/kings/kingsicon.svg" width={70} height={70} />
            <Typography variant="h6" sx={{ color: "#ffffff", mt: 2, mb: 1 }}>
              No se encontraron desafíos
            </Typography>
            <Typography variant="body2" sx={{ color: "#ffffff", opacity: 0.7 }}>
              {filtros.search ||
              filtros.typeMarket ||
              filtros.typeChallenge ||
              filtros.status !== "all"
                ? "Intenta ajustar los filtros para encontrar más resultados"
                : "Aún no tienes desafíos creados. ¡Comienza tu primera evaluación!"}
            </Typography>
          </EmptyState>
        )}
      </ResultsContainer>
    </PageContainer>
  );
}
