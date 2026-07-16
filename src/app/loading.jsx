"use client";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { styled, keyframes } from "@mui/material/styles";

// Animaciones personalizadas
const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -468px 0;
  }
  100% {
    background-position: 468px 0;
  }
`;

const glow = keyframes`
  0%, 100% {
    filter: drop-shadow(0 0 5px rgba(7, 255, 114, 0.3));
  }
  50% {
    filter: drop-shadow(0 0 15px rgba(7, 255, 114, 0.6));
  }
`;

// Styled components
const LoadingContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100vh",
  background: `linear-gradient(135deg, 
    #122034 0%, 
    #1a2d47 50%, 
    #122034 100%)`,
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(ellipse at center, 
      rgba(7, 255, 114, 0.1) 0%, 
      transparent 50%)`,
    animation: `${pulse} 3s ease-in-out infinite`,
  },
}));

const LoadingCard = styled(Box)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(26, 45, 71, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  borderRadius: "24px",
  padding: theme.spacing(4),
  boxShadow: `
    0 20px 40px rgba(0, 0, 0, 0.5),
    0 10px 20px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.1),
    0 0 30px rgba(7, 255, 114, 0.1)
  `,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  textAlign: "center",
  position: "relative",
  zIndex: 2,
  animation: `${fadeInUp} 0.8s ease-out`,
  maxWidth: "400px",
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
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  position: "relative",
  display: "inline-block",
  animation: `${pulse} 2s ease-in-out infinite`,
}));

const LogoText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "2rem",
  marginBottom: theme.spacing(1),
  letterSpacing: "0.5px",
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.4))",
}));

const CrownIcon = styled(Box)(({ theme }) => ({
  fontSize: "3rem",
  marginBottom: theme.spacing(1),
  color: "#07ff72",
  animation: `${glow} 2s ease-in-out infinite`,
  display: "inline-block",
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.6))",
}));

const StyledCircularProgress = styled(CircularProgress)(({ theme }) => ({
  color: "#07ff72",
  marginBottom: theme.spacing(2),
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.5))",
  "& .MuiCircularProgress-circle": {
    strokeLinecap: "round",
  },
}));

const LoadingText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 500,
  opacity: 0.9,
  marginBottom: theme.spacing(1),
  animation: `${fadeInUp} 0.8s ease-out 0.3s both`,
  textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
}));

const SubText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "0.875rem",
  animation: `${fadeInUp} 0.8s ease-out 0.6s both`,
  textShadow: "0 1px 2px rgba(0, 0, 0, 0.3)",
}));

const ProgressBar = styled(Box)(({ theme }) => ({
  width: "100%",
  height: "4px",
  background: "rgba(7, 255, 114, 0.15)",
  borderRadius: "2px",
  marginTop: theme.spacing(3),
  overflow: "hidden",
  position: "relative",
  boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.3)",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    width: "100%",
    background: `linear-gradient(90deg, 
      transparent,
      rgba(7, 255, 114, 0.8),
      transparent)`,
    animation: `${shimmer} 2s infinite`,
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const FloatingElement = styled(Box)(({ theme }) => ({
  position: "absolute",
  borderRadius: "50%",
  background: `radial-gradient(circle, 
    rgba(7, 255, 114, 0.15), 
    rgba(7, 255, 114, 0.05))`,
  animation: `${pulse} 4s ease-in-out infinite`,
  boxShadow: "0 0 20px rgba(7, 255, 114, 0.2)",
  "&.element-1": {
    width: "80px",
    height: "80px",
    top: "15%",
    left: "15%",
    animationDelay: "0s",
  },
  "&.element-2": {
    width: "60px",
    height: "60px",
    top: "20%",
    right: "20%",
    animationDelay: "1s",
  },
  "&.element-3": {
    width: "100px",
    height: "100px",
    bottom: "20%",
    left: "10%",
    animationDelay: "2s",
  },
  "&.element-4": {
    width: "70px",
    height: "70px",
    bottom: "15%",
    right: "15%",
    animationDelay: "0.5s",
  },
}));

const LoadingDots = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(1),
  marginTop: theme.spacing(2),
  "& .dot": {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#07ff72",
    animation: `${pulse} 1.5s ease-in-out infinite`,
    boxShadow: "0 0 8px rgba(7, 255, 114, 0.6)",
    "&:nth-of-type(1)": { animationDelay: "0s" },
    "&:nth-of-type(2)": { animationDelay: "0.3s" },
    "&:nth-of-type(3)": { animationDelay: "0.6s" },
  },
}));

export default function Loading() {
  return (
    <LoadingContainer>
      {/* Elementos flotantes decorativos */}
      <FloatingElement className="element-1" />
      <FloatingElement className="element-2" />
      <FloatingElement className="element-3" />
      <FloatingElement className="element-4" />

      <LoadingCard>
        <LogoContainer>
          <CrownIcon>💎</CrownIcon>
          <LogoText variant="h4">Veltrix Funding</LogoText>
        </LogoContainer>

        <StyledCircularProgress
          size={60}
          thickness={4}
          variant="indeterminate"
        />

        <LoadingText variant="h6">Cargando tu panel</LoadingText>

        <SubText variant="body2">
          Preparando tus herramientas de inversión...
        </SubText>

        <LoadingDots>
          <Box className="dot" />
          <Box className="dot" />
          <Box className="dot" />
        </LoadingDots>

        <ProgressBar />
      </LoadingCard>
    </LoadingContainer>
  );
}
