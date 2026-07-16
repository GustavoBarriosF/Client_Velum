"use client";
import PageContainer from "@/app/components/container/PageContainer";
import CardCupon from "@/app/components/myComponents/CardCupon";
import {
  Box,
  Grid,
  Typography,
  Container,
  Card,
  CardContent,
  Chip,
  Fade,
  Slide,
  Zoom,
  Skeleton,
  CircularProgress,
  Backdrop,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import React, { useEffect, useState } from "react";
import Breadcrumb from "../../layout/shared/breadcrumb/Breadcrumb";
import { useClient } from "@/hooks/useClient";
import Loading from "@/app/components/myComponents/Loading";
import {
  filtrarCuponesParaCliente,
  getAllCupons,
  validaCupon,
  validaUso,
} from "@/controllers/cupones.controller";
import { getReferidoByIdClientController } from "@/controllers/referidos.controller";
import Cookies from "js-cookie";
import { getReferentByCodReferentController } from "@/controllers/referents.controller";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGift,
  faGem,
  faCrown,
  faUsers,
  faStarOfLife as faSparkles,
  faExclamationTriangle,
  faRocket,
  faMagic,
  faStopwatch,
  faTicket,
  faTrophy,
  faFire,
  faStar,
  faCoins,
  faPercent,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const CouponsContainer = styled(Box)(({ theme }) => ({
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

const PageHeaderSection = styled(Box)(({ theme }) => ({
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
  fontSize: "1.8rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(2),
  paddingTop: "8px",
  paddingBottom: "8px",
  textShadow: "0 0 40px rgba(7, 255, 114, 0.4)",
  letterSpacing: "2px",
  textTransform: "uppercase",
  position: "relative",
  overflow: "visible",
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
    lineHeight: 1.3,
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "2rem",
    lineHeight: 1.4,
  },
}));

const PageSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1rem",
  fontWeight: 400,
  opacity: 0.85,
  maxWidth: "600px",
  margin: "0 auto",
  lineHeight: 1.6,
}));

const LegendCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "20px",
  marginBottom: theme.spacing(4),
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.4),
    0 4px 16px rgba(7, 255, 114, 0.1),
    inset 0 1px 0 rgba(7, 255, 114, 0.15),
    0 0 30px rgba(7, 255, 114, 0.05)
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
      #05cc5c 50%, 
      #07ff72 100%)`,
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 15px rgba(7, 255, 114, 0.4)",
  },
}));

const LegendContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const LegendTitle = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "1rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(2),
  paddingTop: "4px",
  paddingBottom: "4px",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",
  overflow: "visible",
  textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
}));

const LegendGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: theme.spacing(2),

  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
  },
}));

const LegendItem = styled(Box)(({ theme, variant = "general" }) => {
  const variants = {
    general: {
      color: "#07ff72",
      bg: "rgba(7, 255, 114, 0.1)",
      border: "rgba(7, 255, 114, 0.3)",
      icon: faGem,
    },
    personal: {
      color: "#00d4ff",
      bg: "rgba(0, 212, 255, 0.1)",
      border: "rgba(0, 212, 255, 0.3)",
      icon: faCrown,
    },
    referral: {
      color: "#ff2e97",
      bg: "rgba(255, 46, 151, 0.1)",
      border: "rgba(255, 46, 151, 0.3)",
      icon: faUsers,
    },
  };

  const style = variants[variant];

  return {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1.5),
    padding: theme.spacing(1.5, 2),
    background: style.bg,
    border: `1px solid ${style.border}`,
    borderRadius: "12px",
    transition: "all 0.3s ease",
    position: "relative",
    overflow: "hidden",

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `radial-gradient(circle at center, ${style.color}15 0%, transparent 70%)`,
      opacity: 0,
      transition: "opacity 0.3s ease",
    },

    "&:hover": {
      backgroundColor: style.bg.replace("0.1", "0.15"),
      borderColor: style.color,
      transform: "translateY(-2px)",
      boxShadow: `0 4px 20px ${style.color}40, 0 0 30px ${style.color}20`,

      "&::before": {
        opacity: 1,
      },
    },
  };
});

const LegendIcon = styled(Box)(({ theme, variant = "general" }) => {
  const variants = {
    general: "#07ff72",
    personal: "#00d4ff",
    referral: "#ff2e97",
  };

  return {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    background: `linear-gradient(135deg, ${variants[variant]}, #122034)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: "bold",
    boxShadow: `0 4px 15px ${variants[variant]}50, 0 0 20px ${variants[variant]}30`,
    position: "relative",

    "&::after": {
      content: '""',
      position: "absolute",
      inset: "-2px",
      borderRadius: "12px",
      padding: "2px",
      background: `linear-gradient(135deg, ${variants[variant]}, transparent)`,
      WebkitMask:
        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
      WebkitMaskComposite: "xor",
      maskComposite: "exclude",
      opacity: 0.5,
    },
  };
});

const LegendText = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const LegendLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.95rem",
  marginBottom: theme.spacing(0.25),
}));

const LegendDescription = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.8rem",
  opacity: 0.7,
  lineHeight: 1.4,
}));

const StatsContainer = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(4),
}));

const StatCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.9) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "16px",
  overflow: "hidden",
  position: "relative",
  transition: "all 0.3s ease",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #07ff72, #05cc5c)`,
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: `radial-gradient(circle at 50% 0%, rgba(7, 255, 114, 0.1) 0%, transparent 70%)`,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },

  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow:
      "0 8px 30px rgba(7, 255, 114, 0.25), 0 0 40px rgba(7, 255, 114, 0.1)",
    borderColor: "#07ff72",

    "&::after": {
      opacity: 1,
    },
  },
}));

const StatContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2.5),
  textAlign: "center",
  position: "relative",
  zIndex: 1,
}));

const StatIcon = styled(Box)(({ theme }) => ({
  fontSize: "2rem",
  color: "#07ff72",
  marginBottom: theme.spacing(1),
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.4))",
}));

const StatValue = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72 0%, #05cc5c 100%)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "2rem",
  lineHeight: 1,
  marginBottom: theme.spacing(0.5),
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",
}));

const StatLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  fontWeight: 600,
  opacity: 0.8,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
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

const EmptyState = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "400px",
  textAlign: "center",
  color: "#ffffff",
  padding: theme.spacing(4),
}));

const EmptyIcon = styled(Box)(({ theme }) => ({
  fontSize: "80px",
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
  maxWidth: "400px",
}));

const LoadingSkeleton = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
}));

const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: "rgba(18, 32, 52, 0.9)",
  backdropFilter: "blur(8px)",
}));

const LoadingSpinner = styled(CircularProgress)(({ theme }) => ({
  color: "#07ff72",
  "& .MuiCircularProgress-circle": {
    strokeLinecap: "round",
    filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.4))",
  },
}));

export default function Coupons() {
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();
  const [cupons, setCupons] = useState([]);
  const [process, setProcess] = useState(false);
  const [retrying, setRetrying] = useState(false);

  // Estadísticas de cupones
  const getStats = () => {
    const generalCount = cupons.filter(
      (c) => !c.LimitByClient && !c.LimitByAfiliado
    ).length;
    const personalCount = cupons.filter((c) => c.LimitByClient).length;
    const referralCount = cupons.filter((c) => c.LimitByAfiliado).length;
    const totalDiscount = cupons.reduce((sum, c) => sum + c.importe * 100, 0);

    return {
      total: cupons.length,
      general: generalCount,
      personal: personalCount,
      referral: referralCount,
      averageDiscount: cupons.length
        ? (totalDiscount / cupons.length).toFixed(0)
        : 0,
    };
  };

  const stats = getStats();

  const filtroUso = async (d) => {
    let array = [];
    for (let r of d) {
      const resUsoUser = await validaUso(r._id, client._id, token);
      const resUso = await validaCupon(r._id, token);
      if (resUsoUser < r.usos && resUso < r.uso_limite) {
        array.push(r);
      }
    }
    return array;
  };

  const getCupons = async (isRetry = false) => {
    if (isRetry) {
      setRetrying(true);
    } else {
      setProcess(true);
    }

    try {
      let resReferente = null;

      const resCupon = await getAllCupons(token);
      const resReferido = await getReferidoByIdClientController(
        client._id,
        token
      );

      if (resReferido.status) {
        resReferente = await getReferentByCodReferentController(
          resReferido?.data?.codReferente,
          token
        );
      }

      const filtroCupones = filtrarCuponesParaCliente(
        resCupon,
        client._id,
        resReferente?.Data?._id
      );

      if (filtroCupones.length > 0) {
        const res = await filtroUso(filtroCupones);
        setCupons(res);
      } else {
        setCupons([]);
      }
    } catch (err) {
      console.error("Error fetching coupons:", err);
      setCupons([]);
    } finally {
      setProcess(false);
      setRetrying(false);
    }
  };

  useEffect(() => {
    if (client) {
      getCupons();
    }
  }, [client]);

  const renderLoadingState = () => (
    <Fade in timeout={600}>
      <LoadingContainer>
        <LoadingIcon>
          <LoadingSpinner size={60} thickness={4} />
        </LoadingIcon>
        <LoadingText>
          {retrying ? "Actualizando cupones..." : "Cargando tus cupones..."}
        </LoadingText>
        <LoadingSubtext>
          {retrying
            ? "Obteniendo la información más reciente"
            : "Preparando tus descuentos exclusivos"}
        </LoadingSubtext>
      </LoadingContainer>
    </Fade>
  );

  const renderLoadingSkeleton = () => (
    <Grid container spacing={3}>
      {[...Array(6)].map((_, index) => (
        <Grid item xs={12} sm={6} lg={4} xl={3} key={index}>
          <Card
            sx={{
              height: "100%",
              borderRadius: "20px",
              overflow: "hidden",
              background: "rgba(18, 32, 52, 0.6)",
              border: "1px solid rgba(7, 255, 114, 0.2)",
            }}
          >
            <LoadingSkeleton>
              <Skeleton
                variant="rectangular"
                height={220}
                sx={{
                  bgcolor: "rgba(7, 255, 114, 0.1)",
                }}
              />
              <CardContent>
                <Skeleton
                  variant="text"
                  height={40}
                  sx={{
                    mb: 2,
                    bgcolor: "rgba(7, 255, 114, 0.1)",
                  }}
                />
                <Skeleton
                  variant="text"
                  height={20}
                  sx={{
                    mb: 1,
                    bgcolor: "rgba(7, 255, 114, 0.1)",
                  }}
                />
                <Skeleton
                  variant="text"
                  height={20}
                  sx={{
                    mb: 2,
                    bgcolor: "rgba(7, 255, 114, 0.1)",
                  }}
                />
                <Box display="flex" gap={1}>
                  <Skeleton
                    variant="rectangular"
                    height={36}
                    sx={{
                      flex: 1,
                      borderRadius: "10px",
                      bgcolor: "rgba(7, 255, 114, 0.1)",
                    }}
                  />
                  <Skeleton
                    variant="rectangular"
                    height={36}
                    sx={{
                      flex: 1,
                      borderRadius: "10px",
                      bgcolor: "rgba(7, 255, 114, 0.1)",
                    }}
                  />
                </Box>
              </CardContent>
            </LoadingSkeleton>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  const renderEmptyState = () => (
    <Fade in timeout={600}>
      <EmptyState>
        <EmptyIcon>
          <FontAwesomeIcon icon={faGift} />
        </EmptyIcon>
        <EmptyTitle>No tienes cupones disponibles</EmptyTitle>
        <EmptySubtitle>
          No te preocupes, pronto tendrás nuevos cupones con descuentos
          exclusivos para potenciar tu trading
        </EmptySubtitle>
      </EmptyState>
    </Fade>
  );

  return (
    <CouponsContainer sx={{ py: 3 }}>
      <Loading show={process} />

      <PageContainer title="Cupones" description="Cupones promocionales">
        <Container maxWidth="xl">
          {/* Header */}
          <Fade in timeout={800}>
            <PageHeaderSection>
              <PageTitle variant="h1">Mis Cupones</PageTitle>
              <PageSubtitle variant="h6">
                Aprovecha los cupones de descuento para sacarle el máximo
                potencial a tu habilidad como trader
              </PageSubtitle>
            </PageHeaderSection>
          </Fade>

          {/* Estadísticas */}
          {cupons.length > 0 && (
            <Slide in direction="up" timeout={1000}>
              <StatsContainer>
                <StatCard>
                  <StatContent>
                    <StatIcon>
                      <FontAwesomeIcon icon={faTicket} />
                    </StatIcon>
                    <StatValue>{stats.total}</StatValue>
                    <StatLabel>Cupones Total</StatLabel>
                  </StatContent>
                </StatCard>

                <StatCard>
                  <StatContent>
                    <StatIcon>
                      <FontAwesomeIcon icon={faPercent} />
                    </StatIcon>
                    <StatValue>{stats.averageDiscount}%</StatValue>
                    <StatLabel>Descuento Promedio</StatLabel>
                  </StatContent>
                </StatCard>

                <StatCard>
                  <StatContent>
                    <StatIcon>
                      <FontAwesomeIcon icon={faCoins} />
                    </StatIcon>
                    <StatValue>
                      {cupons
                        .reduce((sum, c) => sum + c.importe * 100, 0)
                        .toFixed(0)}
                      %
                    </StatValue>
                    <StatLabel>Ahorro Total</StatLabel>
                  </StatContent>
                </StatCard>
              </StatsContainer>
            </Slide>
          )}

          {/* Leyenda de tipos */}
          <Fade in timeout={1000} style={{ transitionDelay: "200ms" }}>
            <LegendCard>
              <LegendContent>
                <LegendTitle>
                  <FontAwesomeIcon icon={faSparkles} />
                  Tipos de Cupones
                </LegendTitle>

                <LegendGrid>
                  <LegendItem variant="general">
                    <LegendIcon variant="general">
                      <FontAwesomeIcon icon={faGem} />
                    </LegendIcon>
                    <LegendText>
                      <LegendLabel>Cupones Generales</LegendLabel>
                      <LegendDescription>
                        Cupones para todos nuestros traders
                      </LegendDescription>
                    </LegendText>
                  </LegendItem>

                  <LegendItem variant="personal">
                    <LegendIcon variant="personal">
                      <FontAwesomeIcon icon={faCrown} />
                    </LegendIcon>
                    <LegendText>
                      <LegendLabel>Cupones exclusivos</LegendLabel>
                      <LegendDescription>
                        Cupones personales, solo funcionan en tu cuenta
                      </LegendDescription>
                    </LegendText>
                  </LegendItem>

                  <LegendItem variant="referral">
                    <LegendIcon variant="referral">
                      <FontAwesomeIcon icon={faUsers} />
                    </LegendIcon>
                    <LegendText>
                      <LegendLabel>Cupones Afiliados</LegendLabel>
                      <LegendDescription>
                        Cupón especial de la comunidad
                      </LegendDescription>
                    </LegendText>
                  </LegendItem>
                </LegendGrid>
              </LegendContent>
            </LegendCard>
          </Fade>

          {/* Contenido principal */}
          <Box>
            {loading || process ? (
              renderLoadingState()
            ) : cupons.length > 0 ? (
              <Fade in timeout={1000}>
                <Grid container spacing={3}>
                  {cupons.map((data, index) => (
                    <CardCupon key={index} data={data} userId={client?._id} />
                  ))}
                </Grid>
              </Fade>
            ) : (
              renderEmptyState()
            )}

            {/* Loading de skeleton al actualizar */}
            {retrying && renderLoadingSkeleton()}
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
            Actualizando cupones...
          </Typography>
        </Box>
      </StyledBackdrop>
    </CouponsContainer>
  );
}
