import React from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Card,
  CardContent,
  Chip,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  daysBetweenDates,
  formatDate3,
  formatter,
  getCurrentDateTimeISO,
} from "@/utils/formatDate";
import { useClient } from "@/hooks/useClient";
import {
  calculateUniqueDaysOperated,
  countPositivesAndNegatives,
  sumarSwapYCommission,
} from "@/utils/helpFunction";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInfo } from "@fortawesome/free-solid-svg-icons";

// Styled Components con nueva paleta de colores
const DetailsCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "16px",
  height: "100%",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 4px 16px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(7, 255, 114, 0.1)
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
      #05cc5b 50%, 
      #07ff72 100%)`,
    borderRadius: "16px 16px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const CardHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 2, 1, 2),
  borderBottom: "1px solid rgba(7, 255, 114, 0.1)",
}));

const CardTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.25rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",
}));

const StyledTable = styled(Table)(({ theme }) => ({
  "& .MuiTableCell-root": {
    border: "none",
    padding: theme.spacing(1, 2),
    height: "40px",
  },
}));

const LabelCell = styled(TableCell)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.875rem",
  opacity: 0.9,
  textTransform: "uppercase",
  width: "50%",
  position: "relative",

  "&::after": {
    content: '""',
    position: "absolute",
    right: theme.spacing(1),
    top: "50%",
    transform: "translateY(-50%)",
    width: "2px",
    height: "16px",
    background: "rgba(7, 255, 114, 0.3)",
    borderRadius: "1px",
  },
}));

const ValueCell = styled(TableCell)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 500,
  fontSize: "0.875rem",
  textAlign: "right",
  width: "50%",
}));

const StatusChip = styled(Chip)(({ theme, status }) => {
  const statusColors = {
    cursando: { bg: "rgba(7, 255, 114, 0.2)", color: "#07ff72" },
    fondeado: { bg: "rgba(138, 43, 226, 0.2)", color: "#ba68c8" },
    aprobada: { bg: "rgba(7, 255, 114, 0.2)", color: "#07ff72" },
    revision: { bg: "rgba(255, 193, 7, 0.2)", color: "#ffc107" },
    reprobada: { bg: "rgba(244, 67, 54, 0.2)", color: "#f44336" },
  };

  const colors = statusColors[status] || statusColors.cursando;

  return {
    backgroundColor: colors.bg,
    color: colors.color,
    fontWeight: 700,
    fontSize: "0.75rem",
    textTransform: "uppercase",
    height: "24px",
    borderRadius: "12px",
    border: `1px solid ${colors.color}40`,
    boxShadow: `0 2px 8px ${colors.color}30`,
    "& .MuiChip-label": {
      padding: "0 8px",
    },
  };
});

const HighlightValue = styled(Typography)(({ theme, variant = "default" }) => {
  const variants = {
    default: "#ffffff",
    positive: "#07ff72",
    negative: "#f44336",
    warning: "#ffc107",
    primary: "#07ff72",
  };

  return {
    color: variants[variant],
    fontWeight: 600,
    fontSize: "0.875rem",
    display: "inline",
  };
});

const InfoRow = styled(TableRow)(({ theme }) => ({
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.05)",

    "& .MuiTableCell-root": {
      color: "#07ff72",
    },

    "& .label-cell::after": {
      background: "rgba(7, 255, 114, 0.6)",
      boxShadow: "0 0 4px rgba(7, 255, 114, 0.4)",
    },
  },
}));

const ChallengeDetails = ({ account, orders }) => {
  const { client, loading, error } = useClient();

  const { positives, negatives } = countPositivesAndNegatives(orders);
  const { totalSwap, totalCommission } = sumarSwapYCommission(orders);

  const uniqueDaysOperated = calculateUniqueDaysOperated(orders);

  const getTotalDays = () => {
    if (!account) return 0;
    return account.finalAt
      ? daysBetweenDates(account.createdAt, account.finalAt)
      : daysBetweenDates(account.createdAt, getCurrentDateTimeISO());
  };

  const getWinRate = () => {
    const total = positives + negatives;
    if (total === 0) return 0;
    return ((positives / total) * 100).toFixed(1);
  };

  return (
    <DetailsCard>
      <CardHeader>
        <CardTitle variant="h5">
          <FontAwesomeIcon icon={faInfo} />
          Detalles del Desafío
        </CardTitle>
      </CardHeader>

      <CardContent sx={{ padding: "0 !important" }}>
        <StyledTable>
          <TableBody>
            <InfoRow>
              <LabelCell className="label-cell">Estado:</LabelCell>
              <ValueCell>
                <StatusChip
                  status={account?.status || "cursando"}
                  label={account?.status.toUpperCase() || ""}
                  size="small"
                />
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">Account ID:</LabelCell>
              <ValueCell>
                <HighlightValue variant="primary">
                  {account?.account || ""}
                </HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">Cliente:</LabelCell>
              <ValueCell>
                <HighlightValue>
                  {client ? `${client.firstname} ${client.lastname}` : ""}
                </HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">Fecha de Inicio:</LabelCell>
              <ValueCell>
                <HighlightValue>
                  {account ? formatDate3(account.createdAt) : ""}
                </HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">Capital Inicial:</LabelCell>
              <ValueCell>
                <HighlightValue variant="primary">
                  {account ? formatter.format(account.capital) : ""}
                </HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">Comisiones:</LabelCell>
              <ValueCell>
                <HighlightValue variant="negative">
                  {formatter.format(totalCommission)}
                </HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">Swap:</LabelCell>
              <ValueCell>
                <HighlightValue
                  variant={totalSwap >= 0 ? "positive" : "negative"}
                >
                  {formatter.format(totalSwap)}
                </HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">Días Totales:</LabelCell>
              <ValueCell>
                <HighlightValue variant="primary">
                  {getTotalDays()} días
                </HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">Días Operados:</LabelCell>
              <ValueCell>
                <HighlightValue variant="primary">
                  {uniqueDaysOperated} días
                </HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">Operaciones Totales:</LabelCell>
              <ValueCell>
                <HighlightValue variant="primary">
                  {orders.length}
                </HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">
                Operaciones Positivas:
              </LabelCell>
              <ValueCell>
                <HighlightValue variant="positive">{positives}</HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">
                Operaciones Negativas:
              </LabelCell>
              <ValueCell>
                <HighlightValue variant="negative">{negatives}</HighlightValue>
              </ValueCell>
            </InfoRow>

            <InfoRow>
              <LabelCell className="label-cell">Tasa de Éxito:</LabelCell>
              <ValueCell>
                <HighlightValue
                  variant={
                    parseFloat(getWinRate()) >= 50 ? "positive" : "warning"
                  }
                >
                  {getWinRate()}%
                </HighlightValue>
              </ValueCell>
            </InfoRow>
          </TableBody>
        </StyledTable>
      </CardContent>
    </DetailsCard>
  );
};

export default ChallengeDetails;
