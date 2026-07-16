"use client";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@mui/material/styles";
import PageContainer from "@/app/components/container/PageContainer";
import Breadcrumb from "@/app/Dashboard/layout/shared/breadcrumb/Breadcrumb";
import {
  Stack,
  Button,
  Box,
  Typography,
  Container,
  Fade,
  Slide,
  Zoom,
  CircularProgress,
  Backdrop,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useRouter, useSearchParams } from "next/navigation";
import Cookies from "js-cookie";
import { getChallengeById } from "@/controllers/challenge.controller";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { getAccountV2 } from "@/controllers/accounts.controller";
import Certificate from "@/app/components/myComponents/certificate";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCertificate,
  faDownload,
  faArrowLeft,
  faFileAlt,
  faMagic,
  faCrown,
  faGem,
  faTrophy,
  faStar,
  faStarOfLife as faSparkles,
  faRocket,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

// Styled Components con tema dark moderno - Nueva paleta de colores
const CertificateContainer = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  background: `linear-gradient(145deg, 
    #122034 0%, 
    #0f1a2b 50%,
    #122034 100%)`,
  position: "relative",
  paddingBottom: theme.spacing(4),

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
    zIndex: -1,
  },
}));

const PageHeader = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(4),
  position: "relative",
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72 0%, #05cc5c 50%, #07ff72 100%)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "2.5rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(2),
  paddingTop: "8px",
  paddingBottom: "8px",
  textShadow: "0 0 40px rgba(7, 255, 114, 0.4)",
  letterSpacing: "2px",
  textTransform: "uppercase",
  position: "relative",
  overflow: "visible",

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
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.6)",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
  },
}));

const PageSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.1rem",
  fontWeight: 400,
  opacity: 0.85,
  maxWidth: "500px",
  margin: "0 auto",
  lineHeight: 1.6,
}));

const CertificateFrame = styled(Box)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.03) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "24px",
  padding: theme.spacing(4),
  marginBottom: theme.spacing(4),
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.5),
    0 10px 30px rgba(7, 255, 114, 0.2),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,
  position: "relative",
  overflow: "hidden",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  transition: "all 0.4s ease",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #05cc5c 50%, 
      #07ff72 100%)`,
    borderRadius: "24px 24px 0 0",
    boxShadow: "0 0 15px rgba(7, 255, 114, 0.6)",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "120%",
    height: "120%",
    background: `radial-gradient(circle, rgba(7, 255, 114, 0.04) 0%, transparent 60%)`,
    animation: "glow 4s ease-in-out infinite alternate",
    zIndex: -1,
  },

  "@keyframes glow": {
    "0%": {
      transform: "translate(-50%, -50%) scale(1)",
      opacity: 0.5,
    },
    "100%": {
      transform: "translate(-50%, -50%) scale(1.1)",
      opacity: 0.8,
    },
  },

  "&:hover": {
    transform: "translateY(-8px) scale(1.02)",
    boxShadow: `
      0 30px 80px rgba(0, 0, 0, 0.6),
      0 15px 40px rgba(7, 255, 114, 0.3),
      inset 0 1px 0 rgba(7, 255, 114, 0.25)
    `,
    borderColor: "rgba(7, 255, 114, 0.5)",
  },
}));

const FloatingElements = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  pointerEvents: "none",
  overflow: "hidden",
  zIndex: 1,
}));

const FloatingIcon = styled(Box)(({ theme, delay = 0, x = 0, y = 0 }) => ({
  position: "absolute",
  left: `${x}%`,
  top: `${y}%`,
  fontSize: "24px",
  color: "#07ff72",
  opacity: 0.25,
  animation: `floatAround 8s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.6))",

  "@keyframes floatAround": {
    "0%, 100%": {
      transform: "translateY(0px) rotate(0deg)",
      opacity: 0.25,
    },
    "25%": {
      transform: "translateY(-20px) rotate(90deg)",
      opacity: 0.5,
    },
    "50%": {
      transform: "translateY(-10px) rotate(180deg)",
      opacity: 0.35,
    },
    "75%": {
      transform: "translateY(-30px) rotate(270deg)",
      opacity: 0.6,
    },
  },
}));

const ActionButtons = styled(Stack)(({ theme }) => ({
  alignItems: "center",
  gap: theme.spacing(3),
  marginTop: theme.spacing(4),
}));

const DownloadButton = styled(Button)(({ theme, loading }) => ({
  background: loading
    ? "rgba(38, 38, 39, 0.4)"
    : `linear-gradient(135deg, #07ff72 0%, #05cc5c 100%)`,
  color: loading ? "rgba(255, 255, 255, 0.5)" : "#122034",
  fontWeight: 700,
  fontSize: "1.1rem",
  textTransform: "none",
  borderRadius: "16px",
  padding: theme.spacing(1.5, 4),
  minWidth: "200px",
  minHeight: "56px",
  boxShadow: loading
    ? "none"
    : `0 8px 24px rgba(7, 255, 114, 0.4),
       0 0 20px rgba(7, 255, 114, 0.2)`,
  transition: "all 0.4s ease",
  position: "relative",
  overflow: "hidden",
  border: "none",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `linear-gradient(135deg, rgba(255, 255, 255, 0.2), transparent)`,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },

  "&:hover": {
    background: loading
      ? "rgba(38, 38, 39, 0.4)"
      : `linear-gradient(135deg, #05cc5c 0%, #07ff72 100%)`,
    transform: loading ? "none" : "translateY(-4px) scale(1.05)",
    boxShadow: loading
      ? "none"
      : `0 12px 36px rgba(7, 255, 114, 0.5),
         0 0 30px rgba(7, 255, 114, 0.3)`,

    "&::before": {
      opacity: 1,
    },
  },

  "&:active": {
    transform: loading ? "none" : "translateY(-2px) scale(1.02)",
  },

  "&:disabled": {
    background: "rgba(38, 38, 39, 0.4)",
    color: "rgba(255, 255, 255, 0.5)",
    boxShadow: "none",
    transform: "none",
    cursor: "not-allowed",
  },
}));

const BackButton = styled(Button)(({ theme }) => ({
  background: "transparent",
  color: "#ffffff",
  border: "2px solid rgba(7, 255, 114, 0.4)",
  fontWeight: 600,
  fontSize: "1rem",
  textTransform: "none",
  borderRadius: "12px",
  padding: theme.spacing(1, 2.5),
  minWidth: "140px",
  transition: "all 0.3s ease",
  backdropFilter: "blur(10px)",

  "&:hover": {
    background: "rgba(7, 255, 114, 0.15)",
    borderColor: "#07ff72",
    transform: "translateY(-2px)",
    boxShadow: `0 4px 15px rgba(7, 255, 114, 0.3),
                0 0 20px rgba(7, 255, 114, 0.2)`,
  },

  "&:active": {
    transform: "translateY(0)",
  },
}));

const LoadingOverlay = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: "rgba(18, 32, 52, 0.95)",
  backdropFilter: "blur(12px)",
  flexDirection: "column",
  gap: theme.spacing(3),
}));

const LoadingContent = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(2),
  textAlign: "center",
}));

const LoadingText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "1.25rem",
  fontWeight: 600,
}));

const LoadingSubtext = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  opacity: 0.7,
}));

const CustomCircularProgress = styled(CircularProgress)(({ theme }) => ({
  color: "#07ff72",
  "& .MuiCircularProgress-circle": {
    strokeLinecap: "round",
    filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.6))",
  },
}));

const StatusIndicator = styled(Box)(({ theme, status = "success" }) => {
  const statusStyles = {
    success: {
      color: "#07ff72",
      icon: faCheckCircle,
      text: "Certificado Verificado",
      bgColor: "rgba(7, 255, 114, 0.15)",
      borderColor: "rgba(7, 255, 114, 0.4)",
    },
    loading: {
      color: "#07ff72",
      icon: faRocket,
      text: "Preparando Certificado",
      bgColor: "rgba(7, 255, 114, 0.1)",
      borderColor: "rgba(7, 255, 114, 0.3)",
    },
    ready: {
      color: "#07ff72",
      icon: faTrophy,
      text: "Listo para Descargar",
      bgColor: "rgba(7, 255, 114, 0.15)",
      borderColor: "rgba(7, 255, 114, 0.4)",
    },
  };

  const style = statusStyles[status];

  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing(1),
    padding: theme.spacing(1, 2),
    background: style.bgColor,
    border: `1px solid ${style.borderColor}`,
    borderRadius: "25px",
    color: style.color,
    fontWeight: 600,
    fontSize: "0.875rem",
    marginBottom: theme.spacing(2),
    boxShadow: `0 0 15px ${style.borderColor}`,
  };
});

export default function CertificadoAprobado() {
  const theme = useTheme();
  const router = useRouter();
  const params = useSearchParams();
  const account = params.get("account");
  const token = Cookies.get("token");
  const certificadoRef = useRef(null);

  const [dataAccount, setDataAccount] = useState(null);
  const [infoChallenge, setInfoChallenge] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [certificateStatus, setCertificateStatus] = useState("loading");

  const BCrumb = [
    {
      to: "/evaluation/certificates",
      title: "Certificados",
    },
    {
      title: "Certificado Individual",
    },
  ];

  const info = async () => {
    try {
      setCertificateStatus("loading");
      const resAccount = await getAccountV2(token, account);
      const resChallenge = await getChallengeById(
        token,
        resAccount?.data?.idChallenge
      );

      setDataAccount(resAccount.data);
      setInfoChallenge(resChallenge?.data);

      console.log(resChallenge.data.plan.namePlan);

      // Simular tiempo de preparación
      setTimeout(() => {
        setCertificateStatus("ready");
      }, 1500);
    } catch (error) {
      console.error("Error loading certificate data:", error);
      setCertificateStatus("ready");
    }
  };

  const handleDescargarPDF = async () => {
    if (isDownloading) return;

    const element = certificadoRef.current;
    if (!element) return;

    setIsDownloading(true);

    try {
      // Simular tiempo de procesamiento
      await new Promise((resolve) => setTimeout(resolve, 800));

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.98);

      const pdf = new jsPDF("landscape", "mm", "a4");
      const imgWidth = pdf.internal.pageSize.getWidth();
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, "JPEG", 0, 0, imgWidth, imgHeight);
      pdf.save(`certificado_aprobacion_${account}.pdf`);

      setCertificateStatus("success");
      setTimeout(() => setCertificateStatus("ready"), 3000);
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  useEffect(() => {
    if (account && token) {
      info();
    }
  }, [account, token]);

  return (
    <CertificateContainer>
      <PageContainer
        title="Certificado"
        description="Certificado de Aprobación"
      >
        <Container maxWidth="lg">
          {/* Header */}
          <Fade in timeout={800}>
            <PageHeader>
              <PageTitle variant="h1">
                <FontAwesomeIcon
                  icon={faCertificate}
                  style={{ marginRight: "16px" }}
                />
                Certificado de Excelencia
              </PageTitle>
              <PageSubtitle variant="h6">
                Documento oficial que certifica tu éxito en el desafío de
                trading
              </PageSubtitle>
            </PageHeader>
          </Fade>

          {/* Breadcrumb personalizado */}
          <Slide in direction="down" timeout={600}>
            <Box mb={4}>
              <Breadcrumb
                title="Certificado de Aprobación"
                items={BCrumb}
                imagen="/icons/public-service.png"
                goBack={() => router.back()}
              />
            </Box>
          </Slide>

          {/* Estado del certificado */}
          <Zoom in timeout={800}>
            <Box display="flex" justifyContent="center">
              <StatusIndicator status={certificateStatus}>
                <FontAwesomeIcon
                  icon={
                    certificateStatus === "success"
                      ? faCheckCircle
                      : certificateStatus === "loading"
                      ? faRocket
                      : faTrophy
                  }
                  style={{ fontSize: "16px" }}
                />
                {certificateStatus === "success"
                  ? "Certificado Descargado"
                  : certificateStatus === "loading"
                  ? "Preparando Certificado..."
                  : "Certificado Listo"}
              </StatusIndicator>
            </Box>
          </Zoom>

          {/* Marco del certificado */}
          <Slide
            in
            direction="up"
            timeout={1000}
            style={{ transitionDelay: "400ms" }}
          >
            <CertificateFrame>
              {/* Elementos flotantes decorativos */}
              <FloatingElements>
                <FloatingIcon delay={0} x={10} y={20}>
                  <FontAwesomeIcon icon={faStar} />
                </FloatingIcon>
                <FloatingIcon delay={1} x={85} y={15}>
                  <FontAwesomeIcon icon={faGem} />
                </FloatingIcon>
                <FloatingIcon delay={2} x={15} y={80}>
                  <FontAwesomeIcon icon={faTrophy} />
                </FloatingIcon>
                <FloatingIcon delay={3} x={90} y={75}>
                  <FontAwesomeIcon icon={faCrown} />
                </FloatingIcon>
                <FloatingIcon delay={4} x={50} y={10}>
                  <FontAwesomeIcon icon={faSparkles} />
                </FloatingIcon>
                <FloatingIcon delay={5} x={50} y={90}>
                  <FontAwesomeIcon icon={faMagic} />
                </FloatingIcon>
              </FloatingElements>

              {/* Certificado */}
              <Box
                ref={certificadoRef}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "white",
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                {dataAccount && (
                  <Certificate
                    firstName={dataAccount.client?.firstname}
                    lastName={dataAccount.client?.lastname}
                    fase={dataAccount.phase}
                    fecha={dataAccount.finalAt}
                    typeChallenge={dataAccount.typeChallenge}
                    typeMarket={dataAccount.typeMarket}
                    account={account}
                    namePlan={infoChallenge?.plan?.namePlan}
                  />
                )}
              </Box>
            </CertificateFrame>
          </Slide>

          {/* Botones de acción */}
          <Zoom in timeout={1200} style={{ transitionDelay: "800ms" }}>
            <ActionButtons>
              <DownloadButton
                variant="contained"
                loading={isDownloading}
                disabled={isDownloading || certificateStatus === "loading"}
                onClick={handleDescargarPDF}
                startIcon={
                  isDownloading ? (
                    <CustomCircularProgress size={20} thickness={4} />
                  ) : (
                    <FontAwesomeIcon
                      icon={faDownload}
                      style={{ fontSize: "18px" }}
                    />
                  )
                }
              >
                {isDownloading
                  ? "Generando PDF..."
                  : "Descargar Certificado en PDF"}
              </DownloadButton>

              <BackButton
                variant="outlined"
                onClick={() => router.back()}
                startIcon={
                  <FontAwesomeIcon
                    icon={faArrowLeft}
                    style={{ fontSize: "16px" }}
                  />
                }
              >
                Volver Atrás
              </BackButton>
            </ActionButtons>
          </Zoom>
        </Container>
      </PageContainer>

      {/* Loading Overlay */}
      <LoadingOverlay open={isDownloading}>
        <LoadingContent>
          <CustomCircularProgress size={60} thickness={4} />
          <LoadingText>Generando tu certificado...</LoadingText>
          <LoadingSubtext>
            Creando un documento PDF de alta calidad
          </LoadingSubtext>
        </LoadingContent>
      </LoadingOverlay>
    </CertificateContainer>
  );
}
