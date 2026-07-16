"use client";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100vh",
  background: `
    radial-gradient(circle at center, rgba(7,255,114,0.10), transparent 55%),
    ${COLORS.primary}
  `,
  position: "relative",
  gap: theme.spacing(3),
}));

const StyledCircularProgress = styled(CircularProgress)(({ theme }) => ({
  color: COLORS.secondary,
  "& .MuiCircularProgress-circle": {
    strokeLinecap: "round",
  },
  animation: "pulse 1.8s ease-in-out infinite alternate",
  "@keyframes pulse": {
    "0%": {
      filter: "drop-shadow(0 0 6px rgba(7,255,114,0.35))",
    },
    "100%": {
      filter: "drop-shadow(0 0 18px rgba(7,255,114,0.65))",
    },
  },
}));

const LoadingText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${COLORS.light}, ${COLORS.secondary})`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 600,
  fontSize: "1.3rem",
  textAlign: "center",
}));

const LoadingSubtext = styled(Typography)(({ theme }) => ({
  color: COLORS.light,
  opacity: 0.7,
  fontSize: "0.9rem",
  marginTop: theme.spacing(1),
}));

const LoadingDots = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(0.6),
  marginTop: theme.spacing(1),
  "& .dot": {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: COLORS.secondary,
    animation: "bounce 1.4s ease-in-out infinite both",
    "&:nth-child(1)": { animationDelay: "-0.32s" },
    "&:nth-child(2)": { animationDelay: "-0.16s" },
    "&:nth-child(3)": { animationDelay: "0s" },
  },
  "@keyframes bounce": {
    "0%, 80%, 100%": {
      transform: "scale(0.75)",
      opacity: 0.5,
    },
    "40%": {
      transform: "scale(1)",
      opacity: 1,
    },
  },
}));

export default function Loading() {
  return (
    <LoadingContainer>
      <StyledCircularProgress size={64} thickness={3} />

      <Box sx={{ textAlign: "center" }}>
        <LoadingText>Veltrix Funding</LoadingText>
        <LoadingSubtext>Cargando tu panel de control…</LoadingSubtext>

        <LoadingDots>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </LoadingDots>
      </Box>
    </LoadingContainer>
  );
}
