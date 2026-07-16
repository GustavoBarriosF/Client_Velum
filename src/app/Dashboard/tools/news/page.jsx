"use client";
import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Button,
  TextField,
  MenuItem,
  InputAdornment,
  Container,
  Avatar,
  Divider,
  LinearProgress,
  Alert,
  Skeleton,
  Fade,
  Zoom,
  Collapse,
  IconButton,
  Tab,
  Tabs,
  Badge,
  CircularProgress,
  Tooltip,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  Search,
  TrendingUp,
  TrendingDown,
  Schedule,
  Public,
  Notifications,
  FilterList,
  Refresh,
  CalendarToday,
  AttachMoney,
  ShowChart,
  Info,
  Warning,
  CheckCircle,
  Error as ErrorIcon,
  ExpandMore,
  ExpandLess,
  OpenInNew,
} from "@mui/icons-material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrophy,
  faCoins,
  faDollarSign,
  faWallet,
  faPercent,
  faTicket,
  faUserPlus,
  faShoppingCart,
  faTimes,
  faCheckCircle,
  faExclamationTriangle,
  faInfo,
  faCalendarAlt,
  faUsers,
  faCrown,
  faGem,
  faFire,
  faRocket,
  faMagic,
  faStopwatch,
  faTag,
  faChartLine,
  faNewspaper,
  faGlobe,
  faRefresh,
  faSearch,
  faFilter,
  faEye,
  faExternalLinkAlt,
  faChevronDown,
  faChevronUp,
} from "@fortawesome/free-solid-svg-icons";
import PageContainer from "@/app/components/container/PageContainer";

// Styled Components con nueva paleta de colores
const NewsContainer = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  // background: `linear-gradient(145deg,
  //   #122034 0%,
  //   rgba(18, 32, 52, 0.95) 50%,
  //   #122034 100%)`,
  position: "relative",

  "&::before": {
    content: '""',
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 20% 50%, rgba(7, 255, 114, 0.08) 0%, transparent 50%),
                 radial-gradient(circle at 80% 20%, rgba(7, 255, 114, 0.05) 0%, transparent 50%),
                 radial-gradient(circle at 40% 80%, rgba(7, 255, 114, 0.06) 0%, transparent 50%)`,
    pointerEvents: "none",
    zIndex: 0,
  },
}));

const PageHeader = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(4),
  position: "relative",
  zIndex: 1,
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  background: "linear-gradient(135deg, #07ff72 0%, #05cc5c 100%)",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "3rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(2),
  textShadow: "0 0 40px rgba(7, 255, 114, 0.4)",
  letterSpacing: "2px",
  textTransform: "uppercase",
  position: "relative",
  filter: "drop-shadow(0 0 20px rgba(7, 255, 114, 0.3))",

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-2px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "80px",
    height: "4px",
    background: `linear-gradient(90deg, #07ff72, #05cc5c)`,
    borderRadius: "2px",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "2.5rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "2rem",
  },
}));

const PageSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.25rem",
  fontWeight: 400,
  opacity: 0.85,
  maxWidth: "600px",
  margin: "0 auto",
  lineHeight: 1.6,
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  "& .MuiTabs-indicator": {
    background: `linear-gradient(90deg, #07ff72, #05cc5c)`,
    height: "3px",
    borderRadius: "2px",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
  "& .MuiTab-root": {
    color: "#ffffff",
    fontWeight: 600,
    textTransform: "none",
    fontSize: "1rem",
    minHeight: "48px",
    opacity: 0.7,
    transition: "all 0.3s ease",

    "&.Mui-selected": {
      color: "#07ff72",
      opacity: 1,
      textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
    },

    "&:hover": {
      opacity: 1,
      background: "rgba(7, 255, 114, 0.08)",
    },
  },
}));

const ControlsCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "20px",
  marginBottom: theme.spacing(3),
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.4),
    0 4px 16px rgba(7, 255, 114, 0.1),
    inset 0 1px 0 rgba(7, 255, 114, 0.15),
    0 0 30px rgba(7, 255, 114, 0.05)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, #07ff72, #05cc5c)`,
    boxShadow: "0 0 15px rgba(7, 255, 114, 0.4)",
  },
}));

const ControlsContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  height: 45,
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    backgroundColor: "rgba(7, 255, 114, 0.05)",
    border: "1px solid rgba(7, 255, 114, 0.3)",
    borderRadius: "12px",
    transition: "all 0.3s ease",

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.08)",
      borderColor: "rgba(7, 255, 114, 0.4)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(7, 255, 114, 0.1)",
      borderColor: "#07ff72",
      boxShadow:
        "0 0 0 3px rgba(7, 255, 114, 0.2), 0 0 15px rgba(7, 255, 114, 0.2)",
    },
  },

  "& .MuiInputLabel-root": {
    color: "#ffffff",
    opacity: 0.8,
    "&.Mui-focused": {
      color: "#07ff72",
    },
  },

  "& .MuiSelect-icon": {
    color: "#07ff72",
  },

  "& .MuiMenuItem-root": {
    color: "#ffffff",
    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.1)",
    },
    "&.Mui-selected": {
      backgroundColor: "rgba(7, 255, 114, 0.15)",
      "&:hover": {
        backgroundColor: "rgba(7, 255, 114, 0.2)",
      },
    },
  },
}));

const RefreshButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  color: "#122034",
  fontWeight: 700,
  borderRadius: "12px",
  padding: theme.spacing(1, 2),
  minHeight: "48px",
  boxShadow: "0 4px 15px rgba(7, 255, 114, 0.3)",
  transition: "all 0.3s ease",
  textTransform: "uppercase",
  letterSpacing: "0.5px",

  "&:hover": {
    background: `linear-gradient(135deg, #05cc5c, #07ff72)`,
    transform: "translateY(-2px)",
    boxShadow: "0 6px 25px rgba(7, 255, 114, 0.4)",
  },

  "&:disabled": {
    background: "rgba(255, 255, 255, 0.1)",
    color: "rgba(255, 255, 255, 0.5)",
    boxShadow: "none",
    transform: "none",
  },
}));

const NewsCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.03) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  borderRadius: "16px",
  marginBottom: theme.spacing(2),
  overflow: "hidden",
  position: "relative",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  cursor: "pointer",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 4px 16px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.05)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, transparent 0%, #07ff72 50%, transparent 100%)`,
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.4)",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    top: "-50%",
    right: "-20%",
    width: "200px",
    height: "200px",
    background: `radial-gradient(circle, rgba(7, 255, 114, 0.08) 0%, transparent 70%)`,
    borderRadius: "50%",
    opacity: 0,
    transition: "all 0.5s ease",
  },

  "&:hover": {
    transform: "translateY(-6px)",
    borderColor: "#07ff72",
    boxShadow: `
      0 15px 50px rgba(0, 0, 0, 0.4),
      0 8px 25px rgba(7, 255, 114, 0.2),
      0 0 30px rgba(7, 255, 114, 0.1)
    `,

    "&::after": {
      opacity: 1,
      top: "-30%",
      right: "-10%",
    },
  },
}));

const EventCard = styled(Card)(({ theme, impact }) => {
  const impactColors = {
    low: {
      border: "rgba(7, 255, 114, 0.3)",
      glow: "rgba(7, 255, 114, 0.08)",
      topBar: "#07ff72",
    },
    medium: {
      border: "rgba(255, 193, 7, 0.3)",
      glow: "rgba(255, 193, 7, 0.08)",
      topBar: "#ffc107",
    },
    high: {
      border: "rgba(244, 67, 54, 0.3)",
      glow: "rgba(244, 67, 54, 0.08)",
      topBar: "#f44336",
    },
  };

  const style = impactColors[impact] || impactColors.low;

  return {
    background: `linear-gradient(145deg, 
      rgba(18, 32, 52, 0.95) 0%, 
      ${style.glow} 100%)`,
    backdropFilter: "blur(20px)",
    border: `1px solid ${style.border}`,
    borderRadius: "16px",
    marginBottom: theme.spacing(2),
    overflow: "hidden",
    position: "relative",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.3),
      0 4px 16px ${style.glow},
      inset 0 1px 0 rgba(255, 255, 255, 0.05)
    `,

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: style.topBar,
      boxShadow: `0 0 15px ${style.glow}`,
    },

    "&:hover": {
      transform: "translateY(-6px)",
      borderColor: style.topBar,
      boxShadow: `
        0 15px 50px rgba(0, 0, 0, 0.4),
        0 8px 25px ${style.glow}
      `,
    },
  };
});

const ImpactChip = styled(Chip)(({ theme, impact }) => {
  const impactStyles = {
    low: {
      bg: "rgba(7, 255, 114, 0.15)",
      color: "#07ff72",
      border: "rgba(7, 255, 114, 0.5)",
      glow: "rgba(7, 255, 114, 0.3)",
    },
    medium: {
      bg: "rgba(255, 193, 7, 0.15)",
      color: "#ffc107",
      border: "rgba(255, 193, 7, 0.5)",
      glow: "rgba(255, 193, 7, 0.3)",
    },
    high: {
      bg: "rgba(244, 67, 54, 0.15)",
      color: "#f44336",
      border: "rgba(244, 67, 54, 0.5)",
      glow: "rgba(244, 67, 54, 0.3)",
    },
  };

  const style = impactStyles[impact] || impactStyles.low;

  return {
    backgroundColor: style.bg,
    color: style.color,
    border: `1.5px solid ${style.border}`,
    fontWeight: 800,
    fontSize: "0.7rem",
    textTransform: "uppercase",
    height: "28px",
    letterSpacing: "0.5px",
    boxShadow: `0 4px 12px ${style.glow}`,
    backdropFilter: "blur(10px)",
  };
});

const SentimentChip = styled(Chip)(({ theme, sentiment }) => {
  const sentimentStyles = {
    positive: {
      bg: "rgba(7, 255, 114, 0.15)",
      color: "#07ff72",
      border: "rgba(7, 255, 114, 0.5)",
      glow: "rgba(7, 255, 114, 0.3)",
      icon: "trending-up",
    },
    negative: {
      bg: "rgba(244, 67, 54, 0.15)",
      color: "#f44336",
      border: "rgba(244, 67, 54, 0.5)",
      glow: "rgba(244, 67, 54, 0.3)",
      icon: "trending-down",
    },
    neutral: {
      bg: "rgba(255, 255, 255, 0.1)",
      color: "#ffffff",
      border: "rgba(255, 255, 255, 0.3)",
      glow: "rgba(255, 255, 255, 0.1)",
      icon: "minus",
    },
  };

  const style = sentimentStyles[sentiment] || sentimentStyles.neutral;

  return {
    backgroundColor: style.bg,
    color: style.color,
    border: `1.5px solid ${style.border}`,
    fontWeight: 700,
    fontSize: "0.7rem",
    height: "28px",
    letterSpacing: "0.5px",
    boxShadow: `0 4px 12px ${style.glow}`,
    backdropFilter: "blur(10px)",
  };
});

const EmptyState = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "300px",
  textAlign: "center",
  color: "#ffffff",
  padding: theme.spacing(4),
}));

const EmptyIcon = styled(Box)(({ theme }) => ({
  fontSize: "4rem",
  color: "#07ff72",
  opacity: 0.6,
  marginBottom: theme.spacing(2),
  filter: "drop-shadow(0 0 20px rgba(7, 255, 114, 0.4))",
  animation: "float 3s ease-in-out infinite",

  "@keyframes float": {
    "0%, 100%": {
      transform: "translateY(0px)",
    },
    "50%": {
      transform: "translateY(-10px)",
    },
  },
}));

const EmptyTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1.5rem",
  marginBottom: theme.spacing(1),
}));

const EmptySubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "1rem",
}));

const LoadingSkeleton = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1),
}));

const ResultsCounter = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1, 2),
  background: "rgba(7, 255, 114, 0.1)",
  border: "1px solid rgba(7, 255, 114, 0.4)",
  borderRadius: "25px",
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "0.875rem",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.2)",
  textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
}));

// Configuración de APIs
const ALPHA_VANTAGE_API_KEY = "6BYJJ0KVRE1OXOKJ";
const ECONOMIC_CALENDAR_API =
  "https://nfs.faireconomy.media/ff_calendar_thisweek.json";

const EconomicNewsPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [economicEvents, setEconomicEvents] = useState([]);
  const [marketNews, setMarketNews] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [impactFilter, setImpactFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [expandedEvent, setExpandedEvent] = useState(null);
  const [error, setError] = useState(null);

  // Función para obtener noticias de Alpha Vantage
  const fetchMarketNews = async () => {
    try {
      const response = await fetch(
        `https://www.alphavantage.co/query?function=NEWS_SENTIMENT&tickers=AAPL,MSFT,GOOGL,AMZN,TSLA&apikey=${ALPHA_VANTAGE_API_KEY}&limit=50`
      );

      if (!response.ok) {
        throw new Error("Error fetching news from Alpha Vantage");
      }

      const data = await response.json();

      if (data.feed) {
        const processedNews = data.feed.map((item, index) => ({
          id: index + 1,
          headline: item.title,
          summary: item.summary,
          source: item.source,
          time: new Date(item.time_published).toLocaleString(),
          category: item.topics?.[0]?.topic || "General",
          url: item.url,
          sentiment:
            item.overall_sentiment_score > 0.1
              ? "positive"
              : item.overall_sentiment_score < -0.1
              ? "negative"
              : "neutral",
          sentimentScore: parseFloat(item.overall_sentiment_score).toFixed(3),
          relevanceScore: parseFloat(item.relevance_score || 0).toFixed(3),
        }));

        return processedNews;
      }

      return [];
    } catch (error) {
      console.error("Error fetching market news:", error);
      return [];
    }
  };

  // Función para obtener calendario económico
  const fetchEconomicCalendar = async () => {
    try {
      const response = await fetch(ECONOMIC_CALENDAR_API);

      if (!response.ok) {
        throw new Error("Error fetching economic calendar");
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        const processedEvents = data.map((item, index) => ({
          id: index + 1,
          time: item.time || new Date().toLocaleTimeString(),
          currency: item.country || "USD",
          event: item.title || item.event,
          impact: item.impact?.toLowerCase() || "medium",
          actual: item.actual || "N/A",
          forecast: item.forecast || "N/A",
          previous: item.previous || "N/A",
          country: item.country || "Unknown",
          description: item.description || "No description available",
        }));

        return processedEvents;
      }

      return [];
    } catch (error) {
      console.error("Error fetching economic calendar:", error);
      return [];
    }
  };

  // Función para obtener indicadores económicos de Alpha Vantage
  const fetchEconomicIndicators = async () => {
    try {
      const indicators = [
        { function: "REAL_GDP", name: "Real GDP" },
        { function: "UNEMPLOYMENT", name: "Unemployment Rate" },
        { function: "INFLATION", name: "Inflation Rate" },
        { function: "RETAIL_SALES", name: "Retail Sales" },
      ];

      const promises = indicators.map(async (indicator) => {
        try {
          const response = await fetch(
            `https://www.alphavantage.co/query?function=${indicator.function}&apikey=${ALPHA_VANTAGE_API_KEY}`
          );

          if (!response.ok) return null;

          const data = await response.json();

          if (data.data && data.data.length > 0) {
            const latest = data.data[0];
            return {
              id: indicator.function,
              time: new Date(latest.date).toLocaleTimeString(),
              currency: "USD",
              event: indicator.name,
              impact: "high",
              actual: latest.value,
              forecast: "N/A",
              previous: data.data[1]?.value || "N/A",
              country: "United States",
              description: `Latest ${indicator.name} data from Alpha Vantage Economic Indicators API`,
            };
          }

          return null;
        } catch (error) {
          console.error(`Error fetching ${indicator.name}:`, error);
          return null;
        }
      });

      const results = await Promise.all(promises);
      return results.filter((result) => result !== null);
    } catch (error) {
      console.error("Error fetching economic indicators:", error);
      return [];
    }
  };

  // Función principal para cargar todos los datos
  const fetchAllData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [newsData, calendarData, indicatorsData] = await Promise.all([
        fetchMarketNews(),
        fetchEconomicCalendar(),
        fetchEconomicIndicators(),
      ]);

      setMarketNews(newsData);
      setEconomicEvents([...calendarData, ...indicatorsData]);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Error al cargar los datos. Por favor, intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  // Función para actualizar datos
  const handleRefresh = async () => {
    if (refreshing) return;

    setRefreshing(true);

    try {
      await fetchAllData();
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setRefreshing(false);
    }
  };

  // Cambiar pestaña
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Expandir/colapsar eventos
  const toggleEventExpansion = (eventId) => {
    setExpandedEvent(expandedEvent === eventId ? null : eventId);
  };

  // Filtrar eventos
  const getFilteredEvents = () => {
    return economicEvents.filter((event) => {
      const matchesSearch =
        event.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.currency.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.country.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesImpact =
        impactFilter === "all" || event.impact === impactFilter;
      const matchesCountry =
        countryFilter === "all" ||
        event.country.toLowerCase().includes(countryFilter.toLowerCase());

      return matchesSearch && matchesImpact && matchesCountry;
    });
  };

  // Filtrar noticias
  const getFilteredNews = () => {
    return marketNews.filter(
      (news) =>
        news.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
        news.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        news.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        news.source.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  // Cargar datos al montar el componente
  useEffect(() => {
    fetchAllData();

    // Actualizar cada 5 minutos
    const interval = setInterval(() => {
      if (!refreshing && !loading) {
        handleRefresh();
      }
    }, 300000);

    return () => clearInterval(interval);
  }, []);

  // Renderizar skeleton loading
  const renderLoadingSkeleton = () => (
    <LoadingSkeleton>
      {[...Array(5)].map((_, index) => (
        <Card
          key={index}
          sx={{
            mb: 2,
            borderRadius: "16px",
            background: "rgba(18, 32, 52, 0.6)",
            border: "1px solid rgba(7, 255, 114, 0.2)",
          }}
        >
          <CardContent>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Skeleton
                variant="text"
                width={120}
                height={30}
                sx={{ bgcolor: "rgba(7, 255, 114, 0.1)" }}
              />
              <Skeleton
                variant="rectangular"
                width={80}
                height={28}
                sx={{
                  borderRadius: "14px",
                  bgcolor: "rgba(7, 255, 114, 0.1)",
                }}
              />
            </Box>
            <Skeleton
              variant="text"
              width="80%"
              height={24}
              sx={{
                mb: 1,
                bgcolor: "rgba(7, 255, 114, 0.1)",
              }}
            />
            <Box display="flex" gap={2} mt={2}>
              <Skeleton
                variant="text"
                width={80}
                height={20}
                sx={{ bgcolor: "rgba(7, 255, 114, 0.1)" }}
              />
              <Skeleton
                variant="text"
                width={80}
                height={20}
                sx={{ bgcolor: "rgba(7, 255, 114, 0.1)" }}
              />
              <Skeleton
                variant="text"
                width={80}
                height={20}
                sx={{ bgcolor: "rgba(7, 255, 114, 0.1)" }}
              />
            </Box>
          </CardContent>
        </Card>
      ))}
    </LoadingSkeleton>
  );

  // Renderizar calendario económico
  const renderEconomicCalendar = () => {
    const filteredEvents = getFilteredEvents();

    if (loading) {
      return renderLoadingSkeleton();
    }

    if (filteredEvents.length === 0) {
      return (
        <EmptyState>
          <EmptyIcon>
            <FontAwesomeIcon icon={faCalendarAlt} />
          </EmptyIcon>
          <EmptyTitle>No hay eventos programados</EmptyTitle>
          <EmptySubtitle>
            No se encontraron eventos que coincidan con los filtros
            seleccionados
          </EmptySubtitle>
        </EmptyState>
      );
    }

    return (
      <Box>
        {filteredEvents.map((event) => (
          <EventCard key={event.id} impact={event.impact}>
            <CardContent sx={{ p: 3 }}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Box display="flex" alignItems="center" gap={2}>
                  <Typography variant="h6" fontWeight={700} color="#07ff72">
                    {event.time}
                  </Typography>
                  <Chip
                    label={event.currency}
                    size="small"
                    sx={{
                      backgroundColor: "rgba(7, 255, 114, 0.15)",
                      color: "#07ff72",
                      border: "1px solid rgba(7, 255, 114, 0.4)",
                      fontWeight: 700,
                    }}
                  />
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <ImpactChip
                    label={event.impact.toUpperCase()}
                    impact={event.impact}
                    size="small"
                  />
                  <IconButton
                    onClick={() => toggleEventExpansion(event.id)}
                    sx={{
                      color: "#07ff72",
                      "&:hover": {
                        backgroundColor: "rgba(7, 255, 114, 0.1)",
                      },
                    }}
                  >
                    {expandedEvent === event.id ? (
                      <FontAwesomeIcon icon={faChevronUp} />
                    ) : (
                      <FontAwesomeIcon icon={faChevronDown} />
                    )}
                  </IconButton>
                </Box>
              </Box>

              <Typography variant="h6" fontWeight={600} color="#ffffff" mb={2}>
                {event.event}
              </Typography>

              <Box display="flex" gap={3} mb={2}>
                <Box textAlign="center">
                  <Typography variant="caption" color="#ffffff" opacity={0.7}>
                    Actual
                  </Typography>
                  <Typography variant="body2" fontWeight={700} color="#07ff72">
                    {event.actual}
                  </Typography>
                </Box>
                <Box textAlign="center">
                  <Typography variant="caption" color="#ffffff" opacity={0.7}>
                    Pronóstico
                  </Typography>
                  <Typography variant="body2" fontWeight={700} color="#ffc107">
                    {event.forecast}
                  </Typography>
                </Box>
                <Box textAlign="center">
                  <Typography variant="caption" color="#ffffff" opacity={0.7}>
                    Anterior
                  </Typography>
                  <Typography variant="body2" fontWeight={700} color="#ffffff">
                    {event.previous}
                  </Typography>
                </Box>
              </Box>

              <Collapse in={expandedEvent === event.id}>
                <Box
                  mt={2}
                  p={2}
                  sx={{
                    backgroundColor: "rgba(7, 255, 114, 0.05)",
                    borderRadius: "12px",
                    border: "1px solid rgba(7, 255, 114, 0.2)",
                  }}
                >
                  <Typography variant="body2" color="#ffffff" opacity={0.9}>
                    <strong>País:</strong> {event.country}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="#ffffff"
                    opacity={0.9}
                    mt={1}
                  >
                    <strong>Descripción:</strong> {event.description}
                  </Typography>
                </Box>
              </Collapse>
            </CardContent>
          </EventCard>
        ))}
      </Box>
    );
  };

  // Renderizar noticias de mercado
  const renderMarketNews = () => {
    const filteredNews = getFilteredNews();

    if (loading) {
      return renderLoadingSkeleton();
    }

    if (filteredNews.length === 0) {
      return (
        <EmptyState>
          <EmptyIcon>
            <FontAwesomeIcon icon={faNewspaper} />
          </EmptyIcon>
          <EmptyTitle>No hay noticias disponibles</EmptyTitle>
          <EmptySubtitle>
            No se encontraron noticias que coincidan con la búsqueda
          </EmptySubtitle>
        </EmptyState>
      );
    }

    return (
      <Box>
        {filteredNews.map((news) => (
          <NewsCard key={news.id}>
            <CardContent sx={{ p: 3 }}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="flex-start"
                mb={2}
              >
                <Box flex={1}>
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={1}
                    mb={1}
                    flexWrap="wrap"
                  >
                    <Chip
                      label={news.category}
                      size="small"
                      sx={{
                        backgroundColor: "rgba(7, 255, 114, 0.15)",
                        color: "#07ff72",
                        border: "1px solid rgba(7, 255, 114, 0.4)",
                        fontWeight: 600,
                      }}
                    />
                    <SentimentChip
                      label={`${news.sentiment} (${news.sentimentScore})`}
                      sentiment={news.sentiment}
                      size="small"
                    />
                    <Chip
                      label={`Relevancia: ${news.relevanceScore}`}
                      size="small"
                      sx={{
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        color: "#ffffff",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        fontWeight: 600,
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h6"
                    fontWeight={700}
                    color="#ffffff"
                    mb={1}
                  >
                    {news.headline}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="#ffffff"
                    opacity={0.8}
                    mb={2}
                  >
                    {news.summary}
                  </Typography>

                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Typography
                      variant="caption"
                      color="#07ff72"
                      fontWeight={600}
                    >
                      {news.source}
                    </Typography>
                    <Box display="flex" alignItems="center" gap={1}>
                      <FontAwesomeIcon
                        icon={faStopwatch}
                        style={{
                          fontSize: "0.75rem",
                          color: "#ffffff",
                          opacity: 0.6,
                        }}
                      />
                      <Typography
                        variant="caption"
                        color="#ffffff"
                        opacity={0.6}
                      >
                        {news.time}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Tooltip title="Abrir en nueva pestaña" arrow>
                  <IconButton
                    sx={{
                      color: "#07ff72",
                      "&:hover": {
                        backgroundColor: "rgba(7, 255, 114, 0.1)",
                        transform: "scale(1.1)",
                      },
                    }}
                    onClick={() => window.open(news.url, "_blank")}
                  >
                    <FontAwesomeIcon icon={faExternalLinkAlt} />
                  </IconButton>
                </Tooltip>
              </Box>
            </CardContent>
          </NewsCard>
        ))}
      </Box>
    );
  };

  const filteredEvents = getFilteredEvents();
  const filteredNews = getFilteredNews();

  return (
    <PageContainer
      title="CALENDARIO ECONÓMICO"
      description="Noticias y Eventos Económicos"
    >
      <NewsContainer>
        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* Header */}
          <Fade in timeout={800}>
            <PageHeader>
              <PageTitle>
                <FontAwesomeIcon
                  icon={faChartLine}
                  style={{ marginRight: "16px" }}
                />
                CALENDARIO ECONÓMICO
              </PageTitle>
              <PageSubtitle>
                Mantente informado con las últimas noticias y eventos económicos
                del mercado
              </PageSubtitle>
            </PageHeader>
          </Fade>

          {/* Error Alert */}
          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 3,
                borderRadius: "12px",
                backgroundColor: "rgba(244, 67, 54, 0.1)",
                border: "1px solid rgba(244, 67, 54, 0.3)",
                color: "#ffffff",
                "& .MuiAlert-icon": {
                  color: "#f44336",
                },
              }}
              onClose={() => setError(null)}
            >
              {error}
            </Alert>
          )}

          {/* Controls */}
          <Fade in timeout={1000} style={{ transitionDelay: "200ms" }}>
            <ControlsCard>
              <ControlsContent>
                <Grid container spacing={3} alignItems="center">
                  <Grid item xs={12} md={4}>
                    <StyledTextField
                      fullWidth
                      size="small"
                      placeholder="Buscar noticias o eventos..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <FontAwesomeIcon
                              icon={faSearch}
                              style={{ color: "#07ff72", fontSize: "16px" }}
                            />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={2}>
                    <StyledTextField
                      select
                      fullWidth
                      size="small"
                      label="Impacto"
                      value={impactFilter}
                      onChange={(e) => setImpactFilter(e.target.value)}
                    >
                      <MenuItem value="all">Todos</MenuItem>
                      <MenuItem value="high">Alto</MenuItem>
                      <MenuItem value="medium">Medio</MenuItem>
                      <MenuItem value="low">Bajo</MenuItem>
                    </StyledTextField>
                  </Grid>

                  <Grid item xs={12} md={2}>
                    <StyledTextField
                      select
                      fullWidth
                      size="small"
                      label="País"
                      value={countryFilter}
                      onChange={(e) => setCountryFilter(e.target.value)}
                    >
                      <MenuItem value="all">Todos</MenuItem>
                      <MenuItem value="united states">Estados Unidos</MenuItem>
                      <MenuItem value="eurozone">Eurozona</MenuItem>
                      <MenuItem value="united kingdom">Reino Unido</MenuItem>
                      <MenuItem value="japan">Japón</MenuItem>
                      <MenuItem value="canada">Canadá</MenuItem>
                    </StyledTextField>
                  </Grid>

                  <Grid item xs={12} md={2}>
                    <RefreshButton
                      fullWidth
                      onClick={handleRefresh}
                      disabled={refreshing}
                      startIcon={
                        refreshing ? (
                          <CircularProgress
                            size={20}
                            sx={{ color: "#122034" }}
                          />
                        ) : (
                          <FontAwesomeIcon icon={faRefresh} />
                        )
                      }
                    >
                      {refreshing ? "Actualizando..." : "Actualizar"}
                    </RefreshButton>
                  </Grid>

                  <Grid item xs={12} md={2}>
                    <ResultsCounter>
                      <FontAwesomeIcon
                        icon={activeTab === 0 ? faCalendarAlt : faNewspaper}
                        style={{ fontSize: "14px" }}
                      />
                      {activeTab === 0
                        ? `${filteredEvents.length} evento${
                            filteredEvents.length !== 1 ? "s" : ""
                          }`
                        : `${filteredNews.length} noticia${
                            filteredNews.length !== 1 ? "s" : ""
                          }`}
                    </ResultsCounter>
                  </Grid>
                </Grid>
              </ControlsContent>
            </ControlsCard>
          </Fade>

          {/* Tabs */}
          <Fade in timeout={1200} style={{ transitionDelay: "400ms" }}>
            <Box>
              <StyledTabs value={activeTab} onChange={handleTabChange} centered>
                <Tab
                  label={
                    <Box display="flex" alignItems="center" gap={1}>
                      <FontAwesomeIcon icon={faCalendarAlt} />
                      Calendario Económico
                    </Box>
                  }
                />
                <Tab
                  label={
                    <Box display="flex" alignItems="center" gap={1}>
                      <FontAwesomeIcon icon={faGlobe} />
                      Noticias de Mercado
                    </Box>
                  }
                />
              </StyledTabs>

              <Box mt={3}>
                {activeTab === 0
                  ? renderEconomicCalendar()
                  : renderMarketNews()}
              </Box>
            </Box>
          </Fade>
        </Container>
      </NewsContainer>
    </PageContainer>
  );
};

export default EconomicNewsPage;
