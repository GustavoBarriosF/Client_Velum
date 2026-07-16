"use client";
import Breadcrumb from "@/app/Dashboard/layout/shared/breadcrumb/Breadcrumb";
import PageContainer from "@/app/components/container/PageContainer";
import {
  newAccountDemo,
  getMyAccountsV2,
} from "@/controllers/accounts.controller";
import { useClient } from "@/hooks/useClient";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Fade,
  Grid,
  Typography,
  Zoom,
  Alert,
  styled,
} from "@mui/material";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAtom,
  faGlobe,
  faChartLine,
  faRocket,
  faPlay,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const PageHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  position: "relative",
}));

const FiltersSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.4) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  borderRadius: "20px",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  padding: theme.spacing(3),
  marginBottom: theme.spacing(4),
  backdropFilter: "blur(10px)",
  boxShadow: "0 4px 20px rgba(7, 255, 114, 0.1)",
}));

const FiltersTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1.1rem",
  marginBottom: theme.spacing(2),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const MarketButtonsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1.5),
  justifyContent: "center",
  [theme.breakpoints.up("md")]: {
    justifyContent: "flex-start",
  },
}));

const MarketButton = styled(Button)(({ theme, variant, active }) => {
  const getStyles = () => {
    if (variant === "synthetics") {
      return {
        bg: active ? "rgba(7, 255, 114, 0.25)" : "rgba(7, 255, 114, 0.1)",
        color: active ? "#07ff72" : "#ffffff",
        border: active ? "#07ff72" : "rgba(255, 255, 255, 0.3)",
        hoverBg: "rgba(7, 255, 114, 0.2)",
      };
    } else if (variant === "forex") {
      return {
        bg: active ? "rgba(5, 204, 91, 0.25)" : "rgba(5, 204, 91, 0.1)",
        color: active ? "#05cc5b" : "#ffffff",
        border: active ? "#05cc5b" : "rgba(255, 255, 255, 0.3)",
        hoverBg: "rgba(5, 204, 91, 0.2)",
      };
    } else {
      return {
        bg: active ? "rgba(7, 255, 114, 0.2)" : "rgba(7, 255, 114, 0.1)",
        color: active ? "#07ff72" : "#ffffff",
        border: active ? "#07ff72" : "rgba(7, 255, 114, 0.3)",
        hoverBg: "rgba(7, 255, 114, 0.25)",
      };
    }
  };

  const styles = getStyles();

  return {
    background: styles.bg,
    color: styles.color,
    border: `2px solid ${styles.border}`,
    borderRadius: "16px",
    padding: theme.spacing(1.5, 3),
    fontWeight: 600,
    fontSize: "0.875rem",
    textTransform: "none",
    minWidth: "120px",
    height: "48px",
    transition: "all 0.3s ease",
    backdropFilter: "blur(10px)",
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),

    "&:hover": {
      background: styles.hoverBg,
      borderColor: styles.color,
      transform: "translateY(-2px)",
      boxShadow: `0 4px 20px ${styles.color}30`,
    },

    "&:active": {
      transform: "translateY(0)",
    },
  };
});

const DemoCard = styled(Card)(({ theme, variant = "default" }) => {
  const getCardVariant = () => {
    switch (variant) {
      case "synthetics":
        return {
          bg: `linear-gradient(145deg, 
            rgba(7, 255, 114, 0.08) 0%, 
            rgba(18, 32, 52, 0.9) 100%)`,
          border: "rgba(7, 255, 114, 0.3)",
          accent: "#07ff72",
        };
      case "forex":
        return {
          bg: `linear-gradient(145deg, 
            rgba(5, 204, 91, 0.08) 0%, 
            rgba(18, 32, 52, 0.9) 100%)`,
          border: "rgba(5, 204, 91, 0.3)",
          accent: "#05cc5b",
        };
      default:
        return {
          bg: `linear-gradient(145deg, 
            rgba(7, 255, 114, 0.08) 0%, 
            rgba(18, 32, 52, 0.9) 100%)`,
          border: "rgba(7, 255, 114, 0.3)",
          accent: "#07ff72",
        };
    }
  };

  const cardStyle = getCardVariant();

  return {
    background: cardStyle.bg,
    border: `1px solid ${cardStyle.border}`,
    borderRadius: "20px",
    overflow: "hidden",
    position: "relative",
    transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    backdropFilter: "blur(20px)",
    cursor: "pointer",

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "4px",
      background: `linear-gradient(90deg, ${cardStyle.accent}, transparent)`,
      opacity: 0,
      transition: "opacity 0.3s ease",
      boxShadow: `0 0 10px ${cardStyle.accent}`,
    },

    "&:hover": {
      transform: "translateY(-8px) scale(1.02)",
      boxShadow: `0 20px 40px ${cardStyle.accent}20, 0 0 0 1px ${cardStyle.accent}40`,
      borderColor: cardStyle.accent,

      "&::before": {
        opacity: 1,
      },

      "& .demo-card-content": {
        transform: "translateY(-2px)",
      },

      "& .action-button": {
        transform: "translateY(-2px)",
        boxShadow: `0 8px 25px ${cardStyle.accent}40`,
      },
    },
  };
});

const CardHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2.5, 3, 1.5, 3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.1)",
}));

const MarketLabel = styled(Chip)(({ theme, variant = "default" }) => {
  const getChipVariant = () => {
    switch (variant) {
      case "synthetics":
        return {
          bg: "rgba(7, 255, 114, 0.15)",
          color: "#07ff72",
          border: "rgba(7, 255, 114, 0.3)",
        };
      case "forex":
        return {
          bg: "rgba(5, 204, 91, 0.15)",
          color: "#05cc5b",
          border: "rgba(5, 204, 91, 0.3)",
        };
      default:
        return {
          bg: "rgba(7, 255, 114, 0.15)",
          color: "#07ff72",
          border: "rgba(7, 255, 114, 0.3)",
        };
    }
  };

  const chipStyle = getChipVariant();

  return {
    backgroundColor: chipStyle.bg,
    color: chipStyle.color,
    border: `1px solid ${chipStyle.border}`,
    fontWeight: 600,
    fontSize: "0.75rem",
    height: "24px",
    borderRadius: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",

    "& .MuiChip-label": {
      padding: "0 8px",
    },
  };
});

const BalanceDisplay = styled(Typography)(({ theme }) => ({
  fontSize: "1.75rem",
  fontWeight: 700,
  background: "linear-gradient(135deg, #07ff72, #05cc5b)",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  marginTop: theme.spacing(0.5),
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",
}));

const CardContentStyled = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2, 3, 3, 3),
  className: "demo-card-content",
  transition: "transform 0.3s ease",
}));

const FeaturesList = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(3),
}));

const FeatureItem = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  marginBottom: theme.spacing(0.5),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  opacity: 0.9,

  "&::before": {
    content: '"✓"',
    color: "#07ff72",
    fontWeight: 700,
    fontSize: "0.75rem",
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    backgroundColor: "rgba(7, 255, 114, 0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
}));

const ActionButton = styled(Button)(
  ({ theme, variant = "primary", loading = false }) => {
    const getButtonVariant = () => {
      if (variant === "primary") {
        return {
          bg: loading
            ? "linear-gradient(135deg, rgba(7, 255, 114, 0.7) 0%, rgba(5, 204, 91, 0.7) 100%)"
            : "linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)",
          color: "#122034",
          hoverBg: loading
            ? "linear-gradient(135deg, rgba(7, 255, 114, 0.7) 0%, rgba(5, 204, 91, 0.7) 100%)"
            : "linear-gradient(135deg, #05cc5b 0%, #07ff72 100%)",
          shadow: "0 4px 15px rgba(7, 255, 114, 0.4)",
          hoverShadow: "0 6px 25px rgba(7, 255, 114, 0.6)",
        };
      }
      return {
        bg: "rgba(7, 255, 114, 0.1)",
        color: "#07ff72",
        hoverBg: "rgba(7, 255, 114, 0.2)",
        shadow: "0 4px 15px rgba(7, 255, 114, 0.2)",
        hoverShadow: "0 6px 25px rgba(7, 255, 114, 0.3)",
      };
    };

    const buttonStyle = getButtonVariant();

    return {
      background: buttonStyle.bg,
      color: buttonStyle.color,
      fontWeight: 600,
      fontSize: "0.875rem",
      textTransform: "none",
      borderRadius: "12px",
      padding: theme.spacing(1.25, 2.5),
      width: "100%",
      boxShadow: buttonStyle.shadow,
      border:
        variant === "primary" ? "none" : "1px solid rgba(7, 255, 114, 0.3)",
      transition: "all 0.3s ease",
      className: "action-button",
      position: "relative",
      overflow: "hidden",

      "&:hover": {
        background: buttonStyle.hoverBg,
        boxShadow: buttonStyle.hoverShadow,
        transform: loading ? "none" : "translateY(-2px)",
      },

      "&:active": {
        transform: loading ? "none" : "translateY(0)",
      },

      "&:disabled": {
        background: "rgba(158, 158, 158, 0.2)",
        color: "rgba(255, 255, 255, 0.5)",
        boxShadow: "none",
        transform: "none",
        cursor: "not-allowed",
      },

      ...(loading && {
        "&::after": {
          content: '""',
          position: "absolute",
          top: 0,
          left: "-100%",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
          animation: "shimmer 1.5s infinite",
        },
        "@keyframes shimmer": {
          "0%": { left: "-100%" },
          "100%": { left: "100%" },
        },
      }),
    };
  }
);

const ResultsContainer = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(4),
}));

const ResultsHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  textAlign: "center",
}));

const ResultsCount = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  opacity: 0.8,
  fontWeight: 500,
}));

// Configuración personalizada para SweetAlert2
const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-dark",
    title: "custom-swal-title-dark",
    content: "custom-swal-content-dark",
    confirmButton: "custom-swal-confirm-dark",
  },
  buttonsStyling: false,
};

// Inyectar estilos CSS personalizados para SweetAlert2
if (typeof document !== "undefined") {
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
      border-radius: 12px !important;
      padding: 12px 24px !important;
      font-weight: 600 !important;
      transition: all 0.3s ease !important;
    }
    .custom-swal-confirm-dark:hover {
      background: linear-gradient(135deg, #05cc5b 0%, #07ff72 100%) !important;
      transform: translateY(-2px) !important;
      box-shadow: 0 6px 20px rgba(7, 255, 114, 0.4) !important;
    }
  `;
  document.head.appendChild(style);
}

// Datos de cuentas demo (6 sintéticos, 6 forex)
const demoAccounts = [
  // Sintéticos
  {
    id: 1,
    balance: 200000,
    market: "Sinteticos",
    marketType: "synthetics",
    title: "Sintéticos Elite",
    description: "Índices sintéticos con volatilidad controlada",
    features: [
      "Volatilidad 75",
      "Volatilidad 100",
      "Boom & Crash",
      "Step Index",
    ],
  },
  {
    id: 2,
    balance: 100000,
    market: "Sinteticos",
    marketType: "synthetics",
    title: "Sintéticos Premium",
    description: "Trading avanzado en mercados sintéticos",
    features: ["Jump Index", "Volatilidad 50", "Drift Switch", "Range Break"],
  },
  {
    id: 3,
    balance: 50000,
    market: "Sinteticos",
    marketType: "synthetics",
    title: "Sintéticos Avanzado",
    description: "Perfecto para estrategias intermedias",
    features: ["Volatilidad 25", "Crash Index", "Boom Index", "Step Index"],
  },
  {
    id: 4,
    balance: 25000,
    market: "Sinteticos",
    marketType: "synthetics",
    title: "Sintéticos Intermedio",
    description: "Ideal para perfeccionar técnicas",
    features: [
      "Volatilidad 10",
      "Basic Indices",
      "Simple Range",
      "Market Practice",
    ],
  },
  {
    id: 5,
    balance: 10000,
    market: "Sinteticos",
    marketType: "synthetics",
    title: "Sintéticos Básico",
    description: "Excelente para principiantes",
    features: [
      "Volatilidad Básica",
      "Índices Simples",
      "Práctica Segura",
      "Aprendizaje",
    ],
  },
  {
    id: 6,
    balance: 5000,
    market: "Sinteticos",
    marketType: "synthetics",
    title: "Sintéticos Inicio",
    description: "Tu primer paso en sintéticos",
    features: [
      "Mercado Controlado",
      "Risk-Free",
      "Tutorial Incluido",
      "Soporte 24/7",
    ],
  },

  // Forex
  {
    id: 7,
    balance: 200000,
    market: "Forex",
    marketType: "forex",
    title: "Forex Elite",
    description: "Trading profesional en divisas principales",
    features: ["EUR/USD", "GBP/USD", "USD/JPY", "Majors & Minors"],
  },
  {
    id: 8,
    balance: 100000,
    market: "Forex",
    marketType: "forex",
    title: "Forex Premium",
    description: "Acceso completo al mercado de divisas",
    features: [
      "Pares Principales",
      "Cruces EUR",
      "Commodities FX",
      "Crypto Pairs",
    ],
  },
  {
    id: 9,
    balance: 50000,
    market: "Forex",
    marketType: "forex",
    title: "Forex Avanzado",
    description: "Trading avanzado en forex",
    features: ["Major Pairs", "Minor Pairs", "Exóticos", "CFDs"],
  },
  {
    id: 10,
    balance: 25000,
    market: "Forex",
    marketType: "forex",
    title: "Forex Intermedio",
    description: "Desarrollo de estrategias forex",
    features: ["EUR/USD", "GBP/USD", "AUD/USD", "USD/CAD"],
  },
  {
    id: 11,
    balance: 10000,
    market: "Forex",
    marketType: "forex",
    title: "Forex Básico",
    description: "Introducción al mercado forex",
    features: ["Pares Básicos", "EUR/USD", "GBP/USD", "Educación Forex"],
  },
  {
    id: 12,
    balance: 5000,
    market: "Forex",
    marketType: "forex",
    title: "Forex Inicio",
    description: "Tu primera experiencia en forex",
    features: ["EUR/USD Only", "Demo Puro", "Sin Riesgo", "Guía Completa"],
  },
];

export default function FreeTrial() {
  const router = useRouter();
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();
  const [accountsList, setAccountsList] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [filteredAccounts, setFilteredAccounts] = useState(demoAccounts);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);

  const info = async () => {
    if (!client?._id) return;

    try {
      const resultMyAccounts = await getMyAccountsV2(token, {
        idClient: client._id,
        typeChallenge: "demo",
        status: "cursando",
      });

      const sortedData = resultMyAccounts.data.sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
      );

      setAccountsList(sortedData);
    } catch (error) {
      console.error("Error fetching demo accounts:", error);
      setAccountsList([]);
    }
  };

  useEffect(() => {
    if (client) {
      info();
    }
  }, [client]);

  const handleMarketFilter = (filter) => {
    setActiveFilter(filter);

    if (filter === "all") {
      setFilteredAccounts(demoAccounts);
    } else if (filter === "Sinteticos") {
      setFilteredAccounts(
        demoAccounts.filter((account) => account.market === "Sinteticos")
      );
    } else if (filter === "Forex") {
      setFilteredAccounts(
        demoAccounts.filter((account) => account.market === "Forex")
      );
    }
  };

  const formatBalance = (balance) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(balance);
  };

  const createDemoAccount = async (accountData) => {
    if (isCreatingAccount) {
      return;
    }

    if (accountsList === null) {
      Swal.fire({
        ...swalConfig,
        text: "Cargando información de cuentas. Por favor espera un momento.",
        icon: "info",
        timer: 2000,
      });
      return;
    }

    if (!client?._id) {
      Swal.fire({
        ...swalConfig,
        text: "Error de autenticación. Por favor, inicia sesión nuevamente.",
        icon: "error",
        timer: 3000,
      });
      return;
    }

    if (accountsList.length > 0) {
      Swal.fire({
        ...swalConfig,
        title: "Cuenta Demo Activa",
        text: `Solo puedes tener una cuenta demo activa simultáneamente para mantener el enfoque en tu proceso de aprendizaje.`,
        icon: "info",
        timer: 4000,
      });
      return;
    }

    setIsCreatingAccount(true);

    try {
      const result = await newAccountDemo(
        token,
        client._id,
        accountData.balance,
        accountData.market
      );

      if (result.status) {
        await info();
        Swal.fire({
          ...swalConfig,
          icon: "success",
          title: "¡Cuenta Demo Creada!",
          text: `Tu cuenta demo de ${formatBalance(accountData.balance)} en ${
            accountData.market
          } ha sido activada exitosamente.`,
          timer: 3000,
        }).then(() => {
          router.push("/Dashboard/evaluation/my-challenge/freeTrial");
        });
      } else {
        Swal.fire({
          ...swalConfig,
          text:
            result.message ||
            "Error al crear la cuenta demo. Inténtalo nuevamente.",
          icon: "error",
          timer: 3000,
        });
      }
    } catch (error) {
      console.error("Error creating demo account:", error);
      Swal.fire({
        ...swalConfig,
        text: "Error de conexión. Por favor, inténtalo más tarde.",
        icon: "error",
        timer: 3000,
      });
    } finally {
      setIsCreatingAccount(false);
    }
  };

  const checkExistingAccount = () => {
    if (accountsList === null) return true;
    return accountsList.length > 0 || isCreatingAccount;
  };

  if (loading) {
    return (
      <PageContainer
        title="Cuentas Demo"
        description="Cargando cuentas demo..."
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "400px",
          }}
        >
          <Typography color="#ffffff" variant="h6">
            Cargando...
          </Typography>
        </Box>
      </PageContainer>
    );
  }

  return (
    <PageContainer
      title="Cuentas Demo"
      description="Practica trading sin riesgo con nuestras cuentas demo"
    >
      <Container maxWidth="xl">
        <Fade in timeout={800}>
          <PageHeader>
            <Breadcrumb
              title="Academia de Trading"
              subtitle="Practica sin riesgo y perfecciona tu estrategia de trading con nuestras cuentas demo."
            />
          </PageHeader>
        </Fade>

        <Fade in timeout={1000}>
          <FiltersSection>
            <FiltersTitle>
              <FontAwesomeIcon icon={faLayerGroup} />
              Selecciona tu Mercado Preferido
            </FiltersTitle>
            <MarketButtonsContainer>
              <MarketButton
                variant="all"
                active={activeFilter === "all"}
                onClick={() => handleMarketFilter("all")}
              >
                <FontAwesomeIcon icon={faChartLine} />
                Todos los Mercados
              </MarketButton>
              <MarketButton
                variant="synthetics"
                active={activeFilter === "Sinteticos"}
                onClick={() => handleMarketFilter("Sinteticos")}
              >
                <FontAwesomeIcon icon={faAtom} />
                Sintéticos
              </MarketButton>
              <MarketButton
                variant="forex"
                active={activeFilter === "Forex"}
                onClick={() => handleMarketFilter("Forex")}
              >
                <FontAwesomeIcon icon={faGlobe} />
                Forex
              </MarketButton>
            </MarketButtonsContainer>
          </FiltersSection>
        </Fade>

        <ResultsContainer>
          <ResultsHeader>
            <ResultsCount>
              {filteredAccounts.length} cuenta
              {filteredAccounts.length !== 1 ? "s" : ""} demo disponible
              {filteredAccounts.length !== 1 ? "s" : ""}
              {activeFilter !== "all" && ` • ${activeFilter}`}
            </ResultsCount>
          </ResultsHeader>

          {accountsList === null && (
            <Fade in timeout={400}>
              <Box sx={{ mb: 3 }}>
                <Alert
                  severity="info"
                  sx={{
                    backgroundColor: "rgba(7, 255, 114, 0.1)",
                    border: "1px solid rgba(7, 255, 114, 0.3)",
                    color: "#ffffff",
                    borderRadius: "12px",
                    "& .MuiAlert-icon": {
                      color: "#07ff72",
                    },
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Verificando cuentas demo...
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.9 }}>
                    Estamos verificando si ya tienes una cuenta demo activa.
                  </Typography>
                </Alert>
              </Box>
            </Fade>
          )}

          {accountsList !== null &&
            accountsList.length > 0 &&
            !isCreatingAccount && (
              <Fade in timeout={800}>
                <Box sx={{ mb: 3 }}>
                  <Alert
                    severity="info"
                    sx={{
                      backgroundColor: "rgba(7, 255, 114, 0.1)",
                      border: "1px solid rgba(7, 255, 114, 0.3)",
                      color: "#ffffff",
                      borderRadius: "12px",
                      "& .MuiAlert-icon": {
                        color: "#07ff72",
                      },
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Ya tienes una cuenta demo activa
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.9 }}>
                      Solo puedes tener una cuenta demo activa simultáneamente
                      para mantener el enfoque en tu proceso de aprendizaje.
                    </Typography>
                  </Alert>
                </Box>
              </Fade>
            )}

          {isCreatingAccount && (
            <Fade in timeout={400}>
              <Box sx={{ mb: 3 }}>
                <Alert
                  severity="warning"
                  sx={{
                    backgroundColor: "rgba(7, 255, 114, 0.15)",
                    border: "1px solid rgba(7, 255, 114, 0.4)",
                    color: "#ffffff",
                    borderRadius: "12px",
                    "& .MuiAlert-icon": {
                      color: "#07ff72",
                    },
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Creando tu cuenta demo...
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.9 }}>
                    Por favor espera mientras procesamos tu solicitud. No
                    cierres esta ventana.
                  </Typography>
                </Alert>
              </Box>
            </Fade>
          )}

          <Grid container spacing={3}>
            {filteredAccounts.map((account, index) => (
              <Grid item xs={12} sm={6} lg={4} key={account.id}>
                <Zoom
                  in
                  timeout={600}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Box
                    sx={{
                      opacity:
                        accountsList === null
                          ? 0.7
                          : accountsList.length > 0
                          ? 0.6
                          : isCreatingAccount
                          ? 0.8
                          : 1,
                      pointerEvents: checkExistingAccount() ? "none" : "auto",
                      transition: "opacity 0.3s ease",
                    }}
                  >
                    <DemoCard variant={account.marketType}>
                      <CardHeader>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            mb: 1,
                          }}
                        >
                          <MarketLabel
                            variant={account.marketType}
                            label={account.market}
                            icon={
                              <FontAwesomeIcon
                                icon={
                                  account.market === "Sinteticos"
                                    ? faAtom
                                    : faGlobe
                                }
                                style={{ fontSize: "12px" }}
                              />
                            }
                          />
                          {accountsList === null && (
                            <Chip
                              size="small"
                              label="Verificando..."
                              sx={{
                                backgroundColor: "rgba(7, 255, 114, 0.1)",
                                color: "#07ff72",
                                fontSize: "0.7rem",
                                height: "20px",
                                border: "1px solid rgba(7, 255, 114, 0.3)",
                              }}
                            />
                          )}
                          {accountsList !== null && accountsList.length > 0 && (
                            <Chip
                              size="small"
                              label="Cuenta Demo Activa"
                              sx={{
                                backgroundColor: "rgba(5, 204, 91, 0.1)",
                                color: "#05cc5b",
                                fontSize: "0.7rem",
                                height: "20px",
                                border: "1px solid rgba(5, 204, 91, 0.3)",
                              }}
                            />
                          )}
                          {isCreatingAccount && (
                            <Chip
                              size="small"
                              label="Creando..."
                              sx={{
                                backgroundColor: "rgba(7, 255, 114, 0.1)",
                                color: "#07ff72",
                                fontSize: "0.7rem",
                                height: "20px",
                                border: "1px solid rgba(7, 255, 114, 0.3)",
                              }}
                            />
                          )}
                        </Box>
                        <Typography
                          variant="h6"
                          sx={{ color: "#ffffff", fontWeight: 600, mb: 0.5 }}
                        >
                          {account.title}
                        </Typography>
                        <BalanceDisplay>
                          {formatBalance(account.balance)}
                        </BalanceDisplay>
                      </CardHeader>

                      <CardContentStyled className="demo-card-content">
                        <Typography
                          variant="body2"
                          sx={{ color: "#ffffff", opacity: 0.8, mb: 2 }}
                        >
                          {account.description}
                        </Typography>

                        <FeaturesList>
                          {account.features.map((feature, idx) => (
                            <FeatureItem key={idx}>{feature}</FeatureItem>
                          ))}
                        </FeaturesList>

                        <ActionButton
                          variant="primary"
                          loading={isCreatingAccount || accountsList === null}
                          onClick={() => createDemoAccount(account)}
                          disabled={checkExistingAccount()}
                          startIcon={
                            <FontAwesomeIcon
                              icon={
                                accountsList === null
                                  ? faRocket
                                  : isCreatingAccount
                                  ? faRocket
                                  : accountsList && accountsList.length > 0
                                  ? faPlay
                                  : faRocket
                              }
                              style={{ fontSize: "14px" }}
                            />
                          }
                        >
                          {accountsList === null
                            ? "Verificando..."
                            : isCreatingAccount
                            ? "Creando Cuenta..."
                            : accountsList && accountsList.length > 0
                            ? "Demo Activa"
                            : "Activar Cuenta"}
                        </ActionButton>
                      </CardContentStyled>
                    </DemoCard>
                  </Box>
                </Zoom>
              </Grid>
            ))}
          </Grid>
        </ResultsContainer>
      </Container>
    </PageContainer>
  );
}
