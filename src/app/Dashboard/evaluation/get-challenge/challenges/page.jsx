"use client";
import PageContainer from "@/app/components/container/PageContainer";
import { useEffect, useState } from "react";
import {
  Button,
  Grid,
  Stack,
  MenuItem,
  Select,
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Chip,
  Badge,
  Fade,
  Slide,
  Zoom,
  Skeleton,
  InputAdornment,
  TextField,
  Switch,
  FormControlLabel,
  Tooltip,
  IconButton,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CardGetChallenge from "@/app/components/evaluation/get-challenge/CardGetChallenge";
import Cookies from "js-cookie";
import useInactivityLogout from "@/hooks/useInactivityLogout";
import Loading from "@/app/components/myComponents/Loading";
import { listPlans } from "@/controllers/plans.controller";
import { useSearchParams } from "next/navigation";
import { planTypesAllController } from "@/controllers/catalogs.controller";
import Breadcrumb from "@/app/Dashboard/layout/shared/breadcrumb/Breadcrumb";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCrown,
  faRocket,
  faGem,
  faFire,
  faStar,
  faChartLine,
  faDollarSign,
  faFilter,
  faSearch,
  faSort,
  faTrophy,
  faShield,
  faLightbulb,
  faMagic,
  faStarOfLife as faSparkles,
  faEye,
  faLayerGroup,
  faAtom,
  faInfinity,
  faBolt,
  faCogs,
  faRefresh,
  faSync,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const MarketplaceContainer = styled(Container)(({ theme }) => ({
  minHeight: "100vh",
  // background: `linear-gradient(145deg,
  //   rgba(18, 32, 52, 0.95) 0%,
  //   rgba(38, 38, 39, 0.9) 50%,
  //   rgba(18, 32, 52, 0.95) 100%)`,
  position: "relative",
  padding: 0,
  maxWidth: "none !important",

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

const MarketplaceWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0, 3),
  maxWidth: "1400px",
  margin: "0 auto",

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(0, 2),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(0, 1),
  },
}));

const PageHeader = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(5),
  position: "relative",
  padding: theme.spacing(6, 0, 4, 0),
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 900,
  fontSize: "1.8rem",
  lineHeight: 1.1,
  marginBottom: theme.spacing(2),
  textTransform: "uppercase",
  letterSpacing: "3px",
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(2),
  filter: "drop-shadow(0 0 20px rgba(7, 255, 114, 0.3))",

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-12px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "120px",
    height: "6px",
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    borderRadius: "3px",
    boxShadow: "0 0 20px rgba(7, 255, 114, 0.5)",
  },

  [theme.breakpoints.down("lg")]: {
    fontSize: "3.5rem",
  },
  [theme.breakpoints.down("md")]: {
    fontSize: "2.8rem",
    flexDirection: "column",
    gap: theme.spacing(1),
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "2.2rem",
  },
}));

const Subtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1rem",
  fontWeight: 400,
  opacity: 0.9,
  maxWidth: "800px",
  margin: "0 auto",
  lineHeight: 1.6,
  marginBottom: theme.spacing(1),

  [theme.breakpoints.down("md")]: {
    fontSize: "1.2rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1rem",
  },
}));

const FeaturesContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  gap: theme.spacing(4),
  marginTop: theme.spacing(3),
  flexWrap: "wrap",

  [theme.breakpoints.down("md")]: {
    gap: theme.spacing(2),
  },
}));

const FeatureChip = styled(Chip)(
  ({ theme, variant: chipVariant = "default" }) => {
    const variants = {
      default: {
        bg: "rgba(7, 255, 114, 0.15)",
        color: "#07ff72",
        border: "rgba(7, 255, 114, 0.4)",
      },
      success: {
        bg: "rgba(7, 255, 114, 0.15)",
        color: "#07ff72",
        border: "rgba(7, 255, 114, 0.4)",
      },
      premium: {
        bg: "rgba(3, 169, 244, 0.15)",
        color: "#03a9f4",
        border: "rgba(3, 169, 244, 0.4)",
      },
      fire: {
        bg: "rgba(255, 87, 34, 0.15)",
        color: "#ff5722",
        border: "rgba(255, 87, 34, 0.4)",
      },
    };

    const colors = variants[chipVariant];

    return {
      backgroundColor: colors.bg,
      color: colors.color,
      border: `1px solid ${colors.border}`,
      fontSize: "0.5rem",
      fontWeight: 600,
      height: "30px",
      minWidth: "140px",
      borderRadius: "10px",
      backdropFilter: "blur(10px)",
      boxShadow: `0 4px 12px ${colors.border}30`,
      transition: "all 0.3s ease",
      textTransform: "uppercase",
      letterSpacing: "0.5px",

      "& .MuiChip-label": {
        padding: "0 16px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
      },

      "& .MuiChip-icon": {
        fontSize: "16px",
        marginLeft: "4px",
        marginRight: "-4px",
      },

      "&:hover": {
        backgroundColor: colors.bg.replace("0.15", "0.25"),
        borderColor: colors.color,
        transform: "translateY(-3px) scale(1.05)",
        boxShadow: `0 8px 25px ${colors.border}50`,
      },

      [theme.breakpoints.down("sm")]: {
        fontSize: "0.75rem",
        height: "32px",
        minWidth: "100px",
        "& .MuiChip-label": {
          padding: "0 12px",
        },
      },
    };
  }
);

const FiltersSection = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(25px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "24px",
  marginBottom: theme.spacing(4),
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 12px 40px rgba(0, 0, 0, 0.4),
    0 6px 20px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5b 25%, 
      #07ff72 50%,
      #05cc5b 75%,
      #07ff72 100%)`,
    backgroundSize: "200% 100%",
    animation: "shimmer 3s ease-in-out infinite",
  },

  "@keyframes shimmer": {
    "0%, 100%": {
      backgroundPosition: "0% 50%",
    },
    "50%": {
      backgroundPosition: "100% 50%",
    },
  },
}));

const FiltersHeader = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.1) 0%, 
    rgba(5, 204, 91, 0.05) 100%)`,
  padding: theme.spacing(3, 4),
  borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
}));

const FiltersTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 800,
  fontSize: "1rem",
  lineHeight: 1.3,
  display: "flex",
  alignItems: "center",
  textAlign: "center",
  width: "100%",
  justifyContent: "center",
  paddingBottom: "25px",
  gap: theme.spacing(1.5),
  textTransform: "uppercase",
  letterSpacing: "1.5px",
  marginBottom: theme.spacing(0.5),
}));

const FiltersSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.8rem",
  opacity: 0.8,
  fontWeight: 500,
}));

const FiltersContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(4),
}));

const FilterGroup = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),

  "&:last-child": {
    marginBottom: 0,
  },
}));

const FilterLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.8rem",
  marginBottom: theme.spacing(2),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

const MarketButtonsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  flexWrap: "wrap",
  justifyContent: "space-between",

  [theme.breakpoints.down("md")]: {
    gap: theme.spacing(1),
  },
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    gap: theme.spacing(1),
  },
}));

const MarketButton = styled(Button)(
  ({ theme, variant: buttonVariant = "default", active = false }) => {
    const variants = {
      sinteticos: {
        bg: active
          ? "linear-gradient(135deg, #07ff72, #05cc5b)"
          : "linear-gradient(135deg, #07ff72, #05cc5b)",
        color: active ? "#122034" : "#122034",
        borderGradient: "linear-gradient(135deg, #07ff72, #05cc5b)",
        icon: faAtom,
      },
      forex: {
        bg: "transparent",
        color: active ? "#07ff72" : "#07ff72",
        borderGradient: "linear-gradient(135deg, #07ff72, #05cc5b)",
        icon: faBolt,
      },
      weltrade: {
        bg: active
          ? "linear-gradient(135deg, #f44336, #d32f2f)"
          : "rgba(244, 67, 54, 0.1)",
        color: active ? "#fff" : "#f44336",
        borderGradient: "linear-gradient(135deg, #07ff72, #05cc5b)",
        icon: faChartLine,
      },
      all: {
        bg: active
          ? "linear-gradient(135deg, #07ff72, #05cc5b)"
          : "rgba(7, 255, 114, 0.1)",
        color: active ? "#122034" : "#07ff72",
        borderGradient: "linear-gradient(135deg, #07ff72, #05cc5b)",
        icon: faInfinity,
      },
      default: {
        bg: "rgba(7, 255, 114, 0.1)",
        color: "#07ff72",
        borderGradient: "linear-gradient(135deg, #07ff72, #05cc5b)",
        icon: faInfinity,
      },
    };

    const style = variants[buttonVariant] || variants.default;

    return {
      background: style.bg,
      color: style.color,
      border: "2px solid transparent",
      fontWeight: 700,
      fontSize: "0.8rem",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      borderRadius: "16px",
      padding: theme.spacing(1, 2),
      minWidth: "160px",
      minHeight: "35px",
      position: "relative",
      overflow: "hidden",
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      backdropFilter: "blur(10px)",
      boxShadow: active
        ? `0 4px 10px rgba(7, 255, 114, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.2)`
        : `0 4px 6px rgba(7, 255, 114, 0.3)`,

      "&::after": {
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: "16px",
        padding: "2px",
        background: style.borderGradient,
        mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        maskComposite: "xor",
        WebkitMask:
          "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        pointerEvents: "none",
        zIndex: -1,
      },

      "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: "-100%",
        width: "100%",
        height: "100%",
        background: `linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)`,
        transition: "left 0.6s ease",
        zIndex: 1,
      },

      "&:hover": {
        background: active
          ? style.bg
          : style.bg.includes("gradient")
          ? style.bg
          : `linear-gradient(135deg, ${style.color}20, ${style.color}10)`,
        transform: "translateY(-3px) scale(1.05)",
        boxShadow: `0 12px 35px rgba(7, 255, 114, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.1)`,

        "&::before": {
          left: "100%",
        },
      },

      "&:active": {
        transform: "translateY(-1px) scale(1.02)",
      },

      [theme.breakpoints.down("sm")]: {
        minWidth: "100%",
        fontSize: "0.8rem",
        padding: theme.spacing(1.2, 2),
      },
    };
  }
);

const StyledSelect = styled(Select)(({ theme }) => ({
  minWidth: "250px",

  "& .MuiOutlinedInput-root": {
    background: "rgba(7, 255, 114, 0.08)",
    border: "2px solid rgba(7, 255, 114, 0.3)",
    borderRadius: "16px",
    color: "#ffffff",
    fontWeight: 600,
    transition: "all 0.3s ease",

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      background: "rgba(7, 255, 114, 0.12)",
      borderColor: "rgba(7, 255, 114, 0.5)",
      transform: "translateY(-2px)",
      boxShadow: "0 8px 25px rgba(7, 255, 114, 0.2)",
    },

    "&.Mui-focused": {
      background: "rgba(7, 255, 114, 0.15)",
      borderColor: "#07ff72",
      boxShadow: "0 0 0 4px rgba(7, 255, 114, 0.25)",
    },
  },

  "& .MuiSelect-icon": {
    color: "#07ff72",
    fontSize: "1.5rem",
  },

  "& .MuiMenuItem-root": {
    fontWeight: 600,
    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.1)",
    },
    "&.Mui-selected": {
      backgroundColor: "rgba(7, 255, 114, 0.2)",
      color: "#07ff72",
    },
  },

  [theme.breakpoints.down("sm")]: {
    minWidth: "100%",
  },
}));

const ProductsSection = styled(Box)(({ theme }) => ({
  position: "relative",
}));

const ProductsHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(4),
  flexWrap: "wrap",
  gap: theme.spacing(2),

  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    textAlign: "center",
  },
}));

const ProductsTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1.5rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),

  [theme.breakpoints.down("md")]: {
    fontSize: "1.5rem",
  },
}));

const ProductsCounter = styled(Chip)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  color: "#122034",
  fontWeight: 700,
  fontSize: "0.875rem",
  height: "40px",
  minWidth: "120px",
  borderRadius: "20px",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",

  "& .MuiChip-label": {
    padding: "0 16px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
}));

const LoadingGrid = styled(Grid)(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

const SkeletonCard = styled(Card)(({ theme }) => ({
  height: "400px",
  borderRadius: "20px",
  background: "rgba(7, 255, 114, 0.05)",
  border: "1px solid rgba(7, 255, 114, 0.1)",
}));

const EmptyState = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "400px",
  textAlign: "center",
  padding: theme.spacing(4),
}));

const EmptyIcon = styled(Box)(({ theme }) => ({
  fontSize: "100px",
  color: "#07ff72",
  opacity: 0.6,
  marginBottom: theme.spacing(3),
  animation: "float 3s ease-in-out infinite",

  "@keyframes float": {
    "0%, 100%": {
      transform: "translateY(0px)",
    },
    "50%": {
      transform: "translateY(-15px)",
    },
  },
}));

const EmptyTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "2rem",
  marginBottom: theme.spacing(2),
}));

const EmptySubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "1.1rem",
  maxWidth: "500px",
  lineHeight: 1.6,
}));

const RefreshButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  color: "#122034",
  fontWeight: 700,
  fontSize: "1rem",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  borderRadius: "16px",
  padding: theme.spacing(1.5, 3),
  marginTop: theme.spacing(3),
  minHeight: "48px",
  boxShadow: "0 6px 20px rgba(7, 255, 114, 0.3)",
  transition: "all 0.3s ease",

  "&:hover": {
    background: `linear-gradient(135deg, #05cc5b, #07ff72)`,
    transform: "translateY(-3px)",
    boxShadow: "0 8px 30px rgba(7, 255, 114, 0.5)",
  },
}));

export default function GetChallenge() {
  const token = Cookies.get("token");
  useInactivityLogout(token);
  const router = useSearchParams();
  const cuponCode = router.get("cuponCode");
  const [process, setProcess] = useState(false);
  const [dataPlans, setDataPlans] = useState([]);
  const [listDataPlans, setListDataPlans] = useState([]);
  const [typeMarket, setTypeMarket] = useState("Sinteticos");
  const [typeChallenge, setTypeChallenge] = useState("2 Fases");
  const [isLoading, setIsLoading] = useState(true);

  const getAllPlans = async () => {
    setProcess(true);
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const result = await listPlans(token);
      if (result.status === "success") {
        const filteredPlans = result.data.filter(
          (plan) => plan.estado !== "INACTIVO"
        );
        setDataPlans(filteredPlans);
      }
    } catch (error) {
      console.error("Error loading plans:", error);
    } finally {
      setProcess(false);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (dataPlans !== null && dataPlans.length > 0) {
      setListDataPlans(dataPlans);
    }
  }, [dataPlans]);

  useEffect(() => {
    getAllPlans();
  }, []);

  const handleSelectChange = (event) => {
    setTypeChallenge(event);
    if (event === "") {
      setTypeMarket("");
    }
  };

  const handleMarketFilter = (market) => {
    setTypeMarket(market);
    if (market === "") {
      setTypeChallenge("");
    }
  };

  useEffect(() => {
    filter();
  }, [typeChallenge, typeMarket, dataPlans]);

  const filter = () => {
    const resultPlans = dataPlans.filter((plan) => {
      return (
        (!typeMarket || plan.typeMarket === typeMarket) &&
        (!typeChallenge || plan.typeChallenge === typeChallenge)
      );
    });

    setListDataPlans(resultPlans);
  };

  const renderLoadingSkeleton = () => (
    <LoadingGrid container spacing={3}>
      {[...Array(8)].map((_, index) => (
        <Grid item xs={12} sm={6} lg={3} key={index}>
          <Zoom
            in
            timeout={600}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <SkeletonCard>
              <Skeleton variant="rectangular" height={200} />
              <CardContent>
                <Skeleton variant="text" height={40} sx={{ mb: 2 }} />
                <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
                <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
                <Skeleton variant="text" height={20} sx={{ mb: 2 }} />
                <Box display="flex" gap={1}>
                  <Skeleton
                    variant="rectangular"
                    height={40}
                    sx={{ flex: 1, borderRadius: "12px" }}
                  />
                  <Skeleton
                    variant="rectangular"
                    height={40}
                    sx={{ flex: 1, borderRadius: "12px" }}
                  />
                </Box>
              </CardContent>
            </SkeletonCard>
          </Zoom>
        </Grid>
      ))}
    </LoadingGrid>
  );

  const renderEmptyState = () => (
    <Fade in timeout={600}>
      <EmptyState>
        <EmptyIcon>
          <FontAwesomeIcon icon={faRocket} />
        </EmptyIcon>
        <EmptyTitle>No se encontraron desafíos</EmptyTitle>
        <EmptySubtitle>
          No hay desafíos disponibles con los filtros seleccionados. Prueba
          ajustando los criterios de búsqueda o vuelve más tarde.
        </EmptySubtitle>
        <RefreshButton
          onClick={getAllPlans}
          startIcon={
            <FontAwesomeIcon icon={faRefresh} style={{ fontSize: "16px" }} />
          }
        >
          Actualizar
        </RefreshButton>
      </EmptyState>
    </Fade>
  );

  return (
    <>
      <Loading show={process} />
      <PageContainer
        title="Obtener Desafío"
        description="Paginas para comprar desafios Veltrix Funding"
      >
        <MarketplaceContainer>
          <MarketplaceWrapper>
            <Fade in timeout={800}>
              <PageHeader>
                <MainTitle>Desafíos Veltrix Funding</MainTitle>
                <Subtitle>
                  Obtén tu desafío y Conviértete en trader Veltrix Funding
                </Subtitle>
              </PageHeader>
            </Fade>

            <Slide in direction="up" timeout={1000}>
              <FiltersSection>
                <FiltersContent>
                  <FilterGroup>
                    <FiltersTitle>DESAFÍOS DISPONIBLES</FiltersTitle>
                    <MarketButtonsContainer>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          width: "100%",
                          py: { xs: 1, md: 0 },
                          flexDirection: { xs: "column", md: "row" },
                        }}
                      >
                        <MarketButton
                          variant="all"
                          sx={{ marginRight: "5px" }}
                          active={typeMarket === "Sinteticos"}
                          onClick={() => handleMarketFilter("Sinteticos")}
                        >
                          Sintéticos
                        </MarketButton>
                        <MarketButton
                          variant="all"
                          active={typeMarket === "Forex"}
                          onClick={() => handleMarketFilter("Forex")}
                        >
                          Forex
                        </MarketButton>
                        {/* <MarketButton
                          variant="all"
                          active={typeMarket === "Full"}
                          onClick={() => handleMarketFilter("Full")}
                        >
                          Full Simbolos
                        </MarketButton> */}
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          width: { xs: "100%", md: "auto" },
                          py: { xs: 1, md: 0 },
                          flexDirection: { xs: "column", md: "row" },
                        }}
                      >
                        <MarketButton
                          variant="all"
                          sx={{ marginRight: "5px" }}
                          active={typeChallenge === "1 Fase"}
                          onClick={() => handleSelectChange("1 Fase")}
                        >
                          1 Fase
                        </MarketButton>
                        <MarketButton
                          variant="all"
                          sx={{ marginRight: "5px" }}
                          active={typeChallenge === "2 Fases"}
                          onClick={() => handleSelectChange("2 Fases")}
                        >
                          2 Fases
                        </MarketButton>
                        <MarketButton
                          variant="all"
                          active={typeChallenge === "Veltrix Directo"}
                          onClick={() => handleSelectChange("Veltrix Directo")}
                        >
                          VELTRIX DIRECTO
                        </MarketButton>
                      </Box>
                      <MarketButton
                        variant="all"
                        active={typeMarket === "" || typeMarket === null}
                        onClick={() => {
                          handleMarketFilter("");
                          handleSelectChange("");
                        }}
                      >
                        Todos
                      </MarketButton>
                    </MarketButtonsContainer>
                    <Stack>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "flex-end",
                          paddingTop: 2,
                        }}
                      >
                        <Typography sx={{ color: "#07ff72" }}>
                          <FontAwesomeIcon
                            icon={faStar}
                            style={{ fontSize: "14px" }}
                          />
                          {listDataPlans?.length || 0} Desafíos
                        </Typography>
                      </Box>
                    </Stack>
                  </FilterGroup>
                </FiltersContent>
              </FiltersSection>
            </Slide>

            <ProductsSection>
              {isLoading ? (
                renderLoadingSkeleton()
              ) : listDataPlans && listDataPlans.length > 0 ? (
                <Grid container spacing={3}>
                  {listDataPlans.map((plan, index) => (
                    <CardGetChallenge
                      key={plan._id}
                      data={plan}
                      cuponCode={cuponCode}
                      index={index}
                    />
                  ))}
                </Grid>
              ) : (
                renderEmptyState()
              )}
            </ProductsSection>
          </MarketplaceWrapper>
        </MarketplaceContainer>
      </PageContainer>
    </>
  );
}
