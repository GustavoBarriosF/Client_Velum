import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  IconButton,
  Typography,
  Tooltip,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { formatter } from "@/utils/formatDate";
import { useRouter } from "next/navigation";
import CustomModal from "./CustomModal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy, faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const ChallengeCard = styled(Card)(({ theme, status }) => {
  const statusColors = {
    cursando: {
      bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.95) 0%, 
        rgba(7, 255, 114, 0.05) 100%)`,
      border: "rgba(7, 255, 114, 0.3)",
      accent: "#07ff72",
    },
    fondeado: {
      bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.95) 0%, 
        rgba(138, 43, 226, 0.05) 100%)`,
      border: "rgba(138, 43, 226, 0.3)",
      accent: "#ba68c8",
    },
    aprobada: {
      bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.95) 0%, 
        rgba(7, 255, 114, 0.05) 100%)`,
      border: "rgba(7, 255, 114, 0.3)",
      accent: "#07ff72",
    },
    revision: {
      bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.95) 0%, 
        rgba(255, 193, 7, 0.05) 100%)`,
      border: "rgba(255, 193, 7, 0.3)",
      accent: "#ffc107",
    },
    reprobada: {
      bg: `linear-gradient(145deg, 
        rgba(18, 32, 52, 0.95) 0%, 
        rgba(244, 67, 54, 0.05) 100%)`,
      border: "rgba(244, 67, 54, 0.3)",
      accent: "#f44336",
    },
  };

  const colors = statusColors[status] || statusColors.cursando;

  return {
    background: colors.bg,
    backdropFilter: "blur(20px)",
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: `
      0 4px 20px rgba(0, 0, 0, 0.15),
      0 2px 8px rgba(7, 255, 114, 0.1),
      inset 0 1px 0 rgba(7, 255, 114, 0.1)
    `,
    margin: theme.spacing(0.5, 0),

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: `linear-gradient(90deg, 
        ${colors.accent} 0%, 
        ${colors.accent}aa 100%)`,
      borderRadius: "16px 16px 0 0",
      boxShadow: `0 0 10px ${colors.accent}66`,
    },

    "&:hover": {
      transform: "translateY(-4px) scale(1.01)",
      borderColor: colors.accent,
      boxShadow: `
        0 8px 32px rgba(0, 0, 0, 0.2),
        0 4px 16px rgba(7, 255, 114, 0.2),
        inset 0 1px 0 rgba(7, 255, 114, 0.15)
      `,
    },
  };
});

const IconContainer = styled(Box)(({ theme, status }) => {
  const statusColors = {
    cursando: "#07ff72",
    fondeado: "#ba68c8",
    aprobada: "#07ff72",
    revision: "#ffc107",
    reprobada: "#f44336",
  };

  const color = statusColors[status] || statusColors.cursando;

  return {
    width: "80px",
    height: "80px",
    borderRadius: "20px",
    background: `linear-gradient(135deg, ${color}20, ${color}10)`,
    border: `2px solid ${color}40`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginRight: theme.spacing(2),
    transition: "all 0.3s ease",
    boxShadow: `0 4px 12px ${color}20`,

    "&::after": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: "20px",
      background: `linear-gradient(135deg, ${color}15, transparent)`,
      opacity: 0,
      transition: "opacity 0.3s ease",
    },

    "&:hover::after": {
      opacity: 1,
    },
  };
});

const ChallengeInfo = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
}));

const ChallengeTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1.1rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.5),
}));

const InfoRow = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(3),
  flexWrap: "wrap",
  [theme.breakpoints.down("md")]: {
    gap: theme.spacing(2),
  },
}));

const InfoItem = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.25),
}));

const InfoLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "0.75rem",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

const InfoValue = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  fontWeight: 600,
}));

const StatusChip = styled(Chip)(({ theme, status }) => {
  const statusColors = {
    cursando: { bg: "#07ff72", color: "#122034" },
    fondeado: { bg: "#ba68c8", color: "#ffffff" },
    aprobada: { bg: "#07ff72", color: "#122034" },
    revision: { bg: "#ffc107", color: "#122034" },
    reprobada: { bg: "#f44336", color: "#ffffff" },
  };

  const colors = statusColors[status] || statusColors.cursando;

  return {
    backgroundColor: colors.bg,
    color: colors.color,
    fontWeight: 700,
    fontSize: "0.75rem",
    textTransform: "uppercase",
    height: "28px",
    borderRadius: "14px",
    boxShadow: `0 2px 8px ${colors.bg}40`,
    "& .MuiChip-label": {
      padding: "0 12px",
    },
  };
});

const ActionsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
  alignItems: "flex-end",
  justifyContent: "center",
  [theme.breakpoints.down("md")]: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: theme.spacing(2),
  },
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: "linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)",
        color: "#122034",
        hoverBg: "linear-gradient(135deg, #05cc5b 0%, #07ff72 100%)",
        shadow: "0 4px 12px rgba(7, 255, 114, 0.3)",
        hoverShadow: "0 6px 20px rgba(7, 255, 114, 0.4)",
      },
      secondary: {
        bg: "transparent",
        color: "#07ff72",
        border: "1px solid rgba(7, 255, 114, 0.4)",
        hoverBg: "rgba(7, 255, 114, 0.1)",
        shadow: "none",
        hoverShadow: "0 4px 12px rgba(7, 255, 114, 0.2)",
      },
    };

    const style = variants[buttonVariant] || variants.primary;

    return {
      background: style.bg,
      color: style.color,
      border: style.border || "none",
      fontWeight: 600,
      fontSize: "0.875rem",
      textTransform: "none",
      borderRadius: "10px",
      padding: theme.spacing(1, 2),
      minWidth: "120px",
      height: "40px",
      boxShadow: style.shadow,
      transition: "all 0.3s ease",
      "&:hover": {
        background: style.hoverBg,
        transform: "translateY(-2px)",
        boxShadow: style.hoverShadow,
      },
    };
  }
);

const CopyableText = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  cursor: "pointer",
  padding: theme.spacing(0.25, 0.5),
  borderRadius: "6px",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.1)",
  },
}));

export default function CardMyChallenge({ data }) {
  const router = useRouter();
  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Aquí podrías añadir un toast/notification
  };

  const getStatusLabel = (status) => {
    const statusMap = {
      cursando: "En Curso",
      fondeado: "Fondeado",
      aprobada: "Aprobado",
      revision: "En Revisión",
      reprobada: "Reprobado",
    };
    return statusMap[status] || status;
  };

  const getPhaseLabel = (phase) => {
    return phase === 3 ? "Fase de Fondeo" : `Fase ${phase}`;
  };

  return (
    <>
      <ChallengeCard
        status={data.status}
        onClick={() => {
          router.push(
            `/Dashboard/evaluation/my-challenge/challenges/statistics?account=${data.account}`
          );
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Grid container alignItems="center" spacing={2}>
            {/* Icono y estado */}
            <Grid item>
              <IconContainer status={data.status}>
                <Image
                  src={
                    data.status === "cursando"
                      ? "/images/icons/CapitalEnCurso.svg"
                      : data.status === "fondeado"
                      ? "/images/icons/CapitalFondeado.svg"
                      : data.status === "reprobada"
                      ? "/images/icons/CapitalPerdida.svg"
                      : data.status === "revision"
                      ? "/images/icons/CapitalPendiente.svg"
                      : "/images/icons/CapitalAprovada.svg"
                  }
                  alt="Challenge Icon"
                  width={50}
                  height={50}
                  style={{
                    filter: "brightness(1.2) contrast(1.1)",
                  }}
                />
              </IconContainer>
            </Grid>

            {/* Información principal */}
            <Grid item xs>
              <ChallengeInfo>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
                >
                  <ChallengeTitle variant="h6">
                    {data.typeMarket} {data.typeChallenge} •{" "}
                    {data.sizeChallenge}
                  </ChallengeTitle>
                  <StatusChip
                    status={data.status}
                    label={getStatusLabel(data.status)}
                    size="small"
                  />
                </Box>

                <InfoRow>
                  <InfoItem>
                    <InfoLabel>Login</InfoLabel>
                    <Tooltip
                      title="Hacer clic para copiar"
                      slotProps={{
                        tooltip: {
                          sx: {
                            bgcolor: "#07ff72",
                            color: "#122034",
                          },
                        },
                      }}
                    >
                      <CopyableText
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(data.account);
                        }}
                      >
                        <InfoValue>{data.account}</InfoValue>
                        <FontAwesomeIcon
                          icon={faCopy}
                          style={{ color: "#07ff72", fontSize: "12px" }}
                        />
                      </CopyableText>
                    </Tooltip>
                  </InfoItem>

                  <InfoItem>
                    <InfoLabel>Capital</InfoLabel>
                    <InfoValue>{formatter.format(data.capital)}</InfoValue>
                  </InfoItem>

                  <InfoItem>
                    <InfoLabel>Balance</InfoLabel>
                    <InfoValue>{formatter.format(data.balance)}</InfoValue>
                  </InfoItem>

                  <InfoItem>
                    <InfoLabel>Fase</InfoLabel>
                    <InfoValue>{getPhaseLabel(data.phase)}</InfoValue>
                  </InfoItem>

                  <InfoItem>
                    <InfoLabel>Mercado</InfoLabel>
                    <InfoValue>{data.typeMarket}</InfoValue>
                  </InfoItem>
                </InfoRow>
              </ChallengeInfo>
            </Grid>

            {/* Acciones */}
            <Grid item>
              <ActionsContainer>
                <ActionButton
                  variant="secondary"
                  startIcon={<FontAwesomeIcon icon={faExternalLinkAlt} />}
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(
                      "https://app.veltrixfunding.com/",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                >
                  Operar
                </ActionButton>
              </ActionsContainer>
            </Grid>
          </Grid>
        </CardContent>
      </ChallengeCard>
    </>
  );
}
