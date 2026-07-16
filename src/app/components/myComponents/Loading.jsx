import { Modal, Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import React from "react";

// Styled components con tema dark usando la paleta de Veltrix Funding
const LoadingContainer = styled(Box)(({ theme }) => ({
  width: "100vw",
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  background: `linear-gradient(135deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.98) 50%, 
    rgba(18, 32, 52, 0.95) 100%)`,
  backdropFilter: "blur(10px)",
  position: "relative",
  gap: theme.spacing(3),

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(ellipse at center, 
      rgba(7, 255, 114, 0.05) 0%, 
      transparent 70%)`,
    pointerEvents: "none",
  },
}));

const BarsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-around",
  alignItems: "center",
  width: "80px",
  height: "60px",
  position: "relative",

  "&::before": {
    content: '""',
    position: "absolute",
    top: "-10px",
    left: "-10px",
    right: "-10px",
    bottom: "-10px",
    background: `radial-gradient(ellipse, 
      rgba(7, 255, 114, 0.15) 0%, 
      transparent 70%)`,
    borderRadius: "50%",
    animation: "pulse 2s ease-in-out infinite",
  },

  "@keyframes pulse": {
    "0%, 100%": {
      opacity: 0.3,
      transform: "scale(1)",
    },
    "50%": {
      opacity: 0.8,
      transform: "scale(1.1)",
    },
  },
}));

const LoadingBar = styled(Box)(({ theme, delay = 0 }) => ({
  background: `linear-gradient(180deg, 
    #07ff72 0%, 
    #04cc5a 100%)`,
  height: "100%",
  width: "8px",
  borderRadius: "4px",
  position: "relative",
  boxShadow: `
    0 0 15px rgba(7, 255, 114, 0.5),
    0 0 30px rgba(7, 255, 114, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.3)
  `,
  animation: `loading 0.8s ease-in-out infinite`,
  animationDelay: `${delay}s`,

  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `linear-gradient(180deg, 
      rgba(255, 255, 255, 0.4) 0%, 
      transparent 50%)`,
    borderRadius: "4px",
  },

  "@keyframes loading": {
    "0%": {
      transform: "scaleY(1)",
      opacity: 1,
    },
    "50%": {
      transform: "scaleY(0.3)",
      opacity: 0.7,
    },
    "100%": {
      transform: "scaleY(1)",
      opacity: 1,
    },
  },
}));

const LoadingText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "1.1rem",
  textAlign: "center",
  opacity: 0.95,
  background: `linear-gradient(135deg, #ffffff, #07ff72)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  animation: "fadeInOut 2s ease-in-out infinite",

  "@keyframes fadeInOut": {
    "0%, 100%": {
      opacity: 0.7,
    },
    "50%": {
      opacity: 1,
    },
  },
}));

const LoadingSubtext = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 400,
  fontSize: "0.875rem",
  textAlign: "center",
  opacity: 0.6,
  marginTop: theme.spacing(0.5),
}));

const BrandContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(1),
  position: "relative",
  zIndex: 1,
}));

export default function Loading({ show }) {
  return (
    <Modal
      open={show}
      sx={{
        "& .MuiBackdrop-root": {
          backgroundColor: "rgba(18, 32, 52, 0.5)",
          backdropFilter: "blur(8px)",
        },
      }}
    >
      <LoadingContainer>
        <BrandContainer>
          <LoadingText variant="h6">Veltrix Funding</LoadingText>
          <LoadingSubtext variant="body2">Cargando...</LoadingSubtext>
        </BrandContainer>

        <BarsContainer>
          <LoadingBar delay={0} />
          <LoadingBar delay={0.1} />
          <LoadingBar delay={0.2} />
          <LoadingBar delay={0.3} />
          <LoadingBar delay={0.4} />
        </BarsContainer>
      </LoadingContainer>
    </Modal>
  );
}
