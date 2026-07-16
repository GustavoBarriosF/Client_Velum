import React from "react";
import {
  Modal,
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Card,
  CardContent,
  Fade,
  Slide,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTimes,
  faCheckCircle,
  faExclamationTriangle,
  faUser,
  faCalendarAlt,
  faDollarSign,
  faPercentage,
  faListCheck,
  faCoins,
  faUsers,
  faChartLine,
  faWallet,
  faStarOfLife as faSparkles,
  faGem,
} from "@fortawesome/free-solid-svg-icons";
import {
  formatDateTimezone,
  formatDateWithTimezone,
  formatter,
} from "@/utils/formatDate";

// Paleta Veltrix Funding
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark Veltrix Funding - RESPONSIVE
const StyledModal = styled(Modal)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1300,
  padding: theme.spacing(1),

  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    backdropFilter: "blur(8px)",
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(0.5),
  },
}));

const ModalContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  maxWidth: "1200px",
  maxHeight: "90vh",
  overflow: "hidden",
  borderRadius: "24px",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(38, 38, 39, 0.97) 100%)`,
  backdropFilter: "blur(20px)",
  border: `1px solid rgba(7, 255, 114, 0.35)`,
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.7),
    0 10px 30px rgba(7, 255, 114, 0.18),
    inset 0 1px 0 rgba(7, 255, 114, 0.2)
  `,
  outline: "none",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, 
      ${SECONDARY} 0%, 
      ${PRIMARY} 50%, 
      ${SECONDARY} 100%)`,
    borderRadius: "24px 24px 0 0",
  },

  [theme.breakpoints.down("lg")]: {
    maxWidth: "95vw",
    borderRadius: "20px",

    "&::before": {
      borderRadius: "20px 20px 0 0",
    },
  },

  [theme.breakpoints.down("md")]: {
    maxWidth: "98vw",
    borderRadius: "16px",

    "&::before": {
      borderRadius: "16px 16px 0 0",
    },
  },

  [theme.breakpoints.down("sm")]: {
    margin: theme.spacing(0.5),
    maxWidth: "calc(100vw - 8px)",
    maxHeight: "calc(100vh - 8px)",
    borderRadius: "12px",

    "&::before": {
      borderRadius: "12px 12px 0 0",
    },
  },
}));

const ModalHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.12) 0%, 
    rgba(18, 32, 52, 0.95) 100%)`,
  padding: theme.spacing(3, 4),
  borderBottom: `1px solid rgba(7, 255, 114, 0.3)`,

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2.5, 3),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(2),
  right: theme.spacing(2),
  color: LIGHT,
  backgroundColor: "rgba(244, 67, 54, 0.12)",
  border: "1px solid rgba(244, 67, 54, 0.4)",
  width: "40px",
  height: "40px",
  transition: "all 0.3s ease",

  "&:hover": {
    backgroundColor: "rgba(244, 67, 54, 0.25)",
    borderColor: "#f44336",
    transform: "scale(1.1)",
    boxShadow: "0 4px 12px rgba(244, 67, 54, 0.4)",
  },

  [theme.breakpoints.down("md")]: {
    width: "36px",
    height: "36px",
    top: theme.spacing(1.5),
    right: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    width: "32px",
    height: "32px",
    top: theme.spacing(1),
    right: theme.spacing(1),
  },
}));

const StatusTitle = styled(Typography)(({ theme, status }) => {
  const statusColors = {
    liquidado: SECONDARY,
    pendiente: "#ff9800",
    rechazado: "#f44336",
  };

  const base = statusColors[status] || "#ff9800";

  return {
    background: `linear-gradient(135deg, ${base}, ${base}cc)`,
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontWeight: 800,
    fontSize: "2rem",
    textTransform: "uppercase",
    letterSpacing: "2px",
    marginBottom: theme.spacing(1),
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),

    [theme.breakpoints.down("lg")]: {
      fontSize: "1.75rem",
      letterSpacing: "1.5px",
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "1.5rem",
      letterSpacing: "1px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "1.25rem",
      letterSpacing: "0.5px",
      flexDirection: "column",
      gap: theme.spacing(0.5),
      alignItems: "flex-start",
    },
  };
});

const ClientName = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "1.25rem",
  fontWeight: 600,
  opacity: 0.9,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),

  [theme.breakpoints.down("lg")]: {
    fontSize: "1.15rem",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1.1rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1rem",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: theme.spacing(0.5),
  },
}));

const ModalContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
  maxHeight: "calc(90vh - 200px)",
  overflowY: "auto",

  "&::-webkit-scrollbar": {
    width: "6px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(18, 32, 52, 0.5)",
    borderRadius: "3px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: `linear-gradient(180deg, ${SECONDARY}, ${PRIMARY})`,
    borderRadius: "3px",
    "&:hover": {
      background: `linear-gradient(180deg, ${PRIMARY}, ${SECONDARY})`,
    },
  },

  [theme.breakpoints.down("sm")]: {
    maxHeight: "calc(100vh - 160px)",
  },
}));

const SummaryCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.08) 0%, 
    rgba(18, 32, 52, 0.9) 100%)`,
  border: `1px solid rgba(7, 255, 114, 0.3)`,
  borderRadius: "16px",
  margin: theme.spacing(2, 2, 1.5, 2),
  overflow: "hidden",
  position: "relative",
  width: "97%",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, ${SECONDARY}, ${PRIMARY})`,
  },

  [theme.breakpoints.down("md")]: {
    margin: theme.spacing(1.5, 1.5, 1, 1.5),
    borderRadius: "14px",
  },

  [theme.breakpoints.down("sm")]: {
    margin: theme.spacing(1),
    borderRadius: "12px",
    width: "calc(100% - 16px)",
  },
}));

const SummaryContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2.5),

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.5),
  },
}));

const SummaryGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(2),

  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
    gap: theme.spacing(1),
    marginBottom: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.75),
    marginBottom: theme.spacing(1),
  },
}));

const SummaryItem = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.75),
  },
}));

const SummaryLabel = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.875rem",
  fontWeight: 600,
  opacity: 0.8,

  [theme.breakpoints.down("md")]: {
    fontSize: "0.8rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.75rem",
  },
}));

const SummaryValue = styled(Typography)(
  ({ theme, variant: valueVariant = "default" }) => {
    const variants = {
      default: LIGHT,
      primary: SECONDARY,
      success: SECONDARY,
      error: "#f44336",
    };

    return {
      color: variants[valueVariant],
      fontSize: "0.875rem",
      fontWeight: 700,

      [theme.breakpoints.down("md")]: {
        fontSize: "0.8rem",
      },

      [theme.breakpoints.down("sm")]: {
        fontSize: "0.75rem",
      },
    };
  }
);

const TotalSection = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(2),
  background: "rgba(18, 32, 52, 0.9)",
  borderRadius: "12px",
  border: `1px solid rgba(7, 255, 114, 0.35)`,

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(1.5),
    borderRadius: "10px",
  },

  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    gap: theme.spacing(1),
    padding: theme.spacing(1.25),
    borderRadius: "8px",
  },
}));

const TotalLabel = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "1.1rem",
  fontWeight: 600,

  [theme.breakpoints.down("md")]: {
    fontSize: "1rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.9rem",
    textAlign: "center",
  },
}));

const TotalAmount = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${SECONDARY}, ${LIGHT})`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontSize: "1.5rem",
  fontWeight: 800,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),

  [theme.breakpoints.down("md")]: {
    fontSize: "1.35rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.2rem",
    justifyContent: "center",
  },
}));

const TransactionsCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(7, 255, 114, 0.06) 100%)`,
  border: `1px solid rgba(7, 255, 114, 0.3)`,
  borderRadius: "16px",
  margin: theme.spacing(0, 2, 2, 2),
  overflow: "hidden",
  position: "relative",
  width: "97%",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, ${SECONDARY}, ${PRIMARY})`,
  },

  [theme.breakpoints.down("md")]: {
    margin: theme.spacing(0, 1.5, 1.5, 1.5),
    borderRadius: "14px",
  },

  [theme.breakpoints.down("sm")]: {
    margin: theme.spacing(0, 1, 1, 1),
    borderRadius: "12px",
    width: "calc(100% - 16px)",
  },
}));

const TableHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.1) 0%, 
    rgba(18, 32, 52, 0.95) 100%)`,
  borderBottom: `1px solid rgba(7, 255, 114, 0.3)`,

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.25),
  },
}));

const TableTitle = styled(Typography)(({ theme }) => ({
  color: SECONDARY,
  fontWeight: 700,
  fontSize: "1.1rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",

  [theme.breakpoints.down("md")]: {
    fontSize: "1rem",
    letterSpacing: "0.5px",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.9rem",
    letterSpacing: "0.25px",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: theme.spacing(0.5),
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  background: "transparent",
  boxShadow: "none",
  overflow: "hidden",

  "&::-webkit-scrollbar": {
    display: "none",
  },

  [theme.breakpoints.down("sm")]: {
    overflowX: "auto",
  },
}));

const StyledTable = styled(Table)(({ theme }) => ({
  "& .MuiTableHead-root": {
    background: `linear-gradient(135deg, 
      rgba(7, 255, 114, 0.08) 0%, 
      rgba(18, 32, 52, 0.95) 100%)`,
  },

  "& .MuiTableCell-head": {
    color: SECONDARY,
    fontWeight: 700,
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    borderBottom: `1px solid rgba(7, 255, 114, 0.3)`,
    padding: theme.spacing(1.5, 1),

    [theme.breakpoints.down("md")]: {
      fontSize: "0.7rem",
      padding: theme.spacing(1.25, 0.75),
      letterSpacing: "0.25px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.65rem",
      padding: theme.spacing(1, 0.5),
      letterSpacing: "0.1px",
    },
  },

  "& .MuiTableRow-root": {
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.04)",
    },
  },

  "& .MuiTableCell-root": {
    color: LIGHT,
    borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
    padding: theme.spacing(1, 1),
    fontSize: "0.8rem",

    [theme.breakpoints.down("md")]: {
      fontSize: "0.75rem",
      padding: theme.spacing(0.75, 0.75),
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.7rem",
      padding: theme.spacing(0.5, 0.5),
    },
  },

  [theme.breakpoints.down("sm")]: {
    minWidth: "600px",
  },
}));

const ClientCell = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.5),

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.25),
  },
}));

const ClientNameCell = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 600,
  fontSize: "0.8rem",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.75rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.7rem",
  },
}));

const PlanCell = styled(Typography)(({ theme }) => ({
  color: SECONDARY,
  fontWeight: 600,
  fontSize: "0.75rem",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.7rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.65rem",
  },
}));

const AmountCell = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 600,
  fontSize: "0.8rem",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.75rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.7rem",
  },
}));

const ComissionCell = styled(Typography)(({ theme }) => ({
  color: SECONDARY,
  fontWeight: 700,
  fontSize: "0.8rem",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.75rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.7rem",
  },
}));

const DateCell = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.75rem",
  opacity: 0.8,

  [theme.breakpoints.down("md")]: {
    fontSize: "0.7rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.65rem",
  },
}));

const StatusIcon = styled(Box)(({ theme, status }) => {
  const statusColors = {
    liquidado: SECONDARY,
    pendiente: "#ff9800",
    rechazado: "#f44336",
  };

  return {
    color: statusColors[status] || "#ff9800",
    fontSize: "1.5rem",

    [theme.breakpoints.down("md")]: {
      fontSize: "1.35rem",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "1.2rem",
    },
  };
});

const PaymentModal = ({ open, handleClose, data }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case "liquidado":
        return faCheckCircle;
      case "rechazado":
        return faTimes;
      default:
        return faExclamationTriangle;
    }
  };

  if (!data) return null;

  return (
    <StyledModal open={open} onClose={handleClose}>
      <Fade in={open} timeout={400}>
        <ModalContainer>
          {/* Header */}
          <ModalHeader>
            <CloseButton onClick={handleClose}>
              <FontAwesomeIcon icon={faTimes} style={{ fontSize: "16px" }} />
            </CloseButton>

            <StatusTitle status={data.status}>
              <StatusIcon status={data.status}>
                <FontAwesomeIcon icon={getStatusIcon(data.status)} />
              </StatusIcon>
              {data.status}
            </StatusTitle>

            <ClientName>
              <FontAwesomeIcon
                icon={faUser}
                style={{ fontSize: "16px", color: SECONDARY }}
              />
              {`${data.idClient.firstname} ${data.idClient.lastname}`}
            </ClientName>
          </ModalHeader>

          <ModalContent>
            {/* Summary Card */}
            <Slide in direction="up" timeout={600}>
              <SummaryCard>
                <SummaryContent>
                  <SummaryGrid>
                    <SummaryItem>
                      <FontAwesomeIcon
                        icon={faCalendarAlt}
                        style={{ color: SECONDARY, fontSize: "14px" }}
                      />
                      <SummaryLabel>Fecha de solicitud:</SummaryLabel>
                      <SummaryValue>
                        {formatDateWithTimezone(data.createdAt)}
                      </SummaryValue>
                    </SummaryItem>

                    {data.status === "liquidado" && (
                      <SummaryItem>
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          style={{ color: SECONDARY, fontSize: "14px" }}
                        />
                        <SummaryLabel>Fecha de pago:</SummaryLabel>
                        <SummaryValue variant="success">
                          {formatDateWithTimezone(data.updatedAt)}
                        </SummaryValue>
                      </SummaryItem>
                    )}

                    <SummaryItem>
                      <FontAwesomeIcon
                        icon={faListCheck}
                        style={{ color: SECONDARY, fontSize: "14px" }}
                      />
                      <SummaryLabel>No. Comisiones:</SummaryLabel>
                      <SummaryValue variant="primary">
                        {data.transaccionesReferidos.length}
                      </SummaryValue>
                    </SummaryItem>

                    <SummaryItem>
                      <FontAwesomeIcon
                        icon={faChartLine}
                        style={{ color: SECONDARY, fontSize: "14px" }}
                      />
                      <SummaryLabel>Estado actual:</SummaryLabel>
                      <SummaryValue
                        variant={
                          data.status === "liquidado"
                            ? "success"
                            : data.status === "rechazado"
                            ? "error"
                            : "default"
                        }
                      >
                        {data.status.toUpperCase()}
                      </SummaryValue>
                    </SummaryItem>
                  </SummaryGrid>

                  <TotalSection>
                    <TotalLabel>
                      <FontAwesomeIcon
                        icon={faWallet}
                        style={{
                          color: SECONDARY,
                          fontSize: "16px",
                          marginRight: "8px",
                        }}
                      />
                      Total de la solicitud:
                    </TotalLabel>
                    <TotalAmount>
                      <FontAwesomeIcon
                        icon={faCoins}
                        style={{ fontSize: "20px" }}
                      />
                      {formatter.format(data.amount)}
                    </TotalAmount>
                  </TotalSection>
                </SummaryContent>
              </SummaryCard>
            </Slide>

            {/* Transactions Table */}
            <Slide in direction="up" timeout={800}>
              <TransactionsCard>
                <TableHeader>
                  <TableTitle>
                    <FontAwesomeIcon icon={faSparkles} />
                    Detalle de Comisiones
                  </TableTitle>
                </TableHeader>

                <StyledTableContainer>
                  <StyledTable>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ width: "30%" }}>
                          <Box display="flex" alignItems="center" gap={1}>
                            <FontAwesomeIcon
                              icon={faUsers}
                              style={{ fontSize: "12px" }}
                            />
                            Cliente
                          </Box>
                        </TableCell>
                        <TableCell sx={{ width: "25%" }}>
                          <Box display="flex" alignItems="center" gap={1}>
                            <FontAwesomeIcon
                              icon={faGem}
                              style={{ fontSize: "12px" }}
                            />
                            Plan
                          </Box>
                        </TableCell>
                        <TableCell sx={{ width: "18%" }}>
                          <Box display="flex" alignItems="center" gap={1}>
                            <FontAwesomeIcon
                              icon={faCalendarAlt}
                              style={{ fontSize: "12px" }}
                            />
                            Fecha
                          </Box>
                        </TableCell>
                        <TableCell align="right" sx={{ width: "13.5%" }}>
                          <Box
                            display="flex"
                            alignItems="center"
                            justifyContent="flex-end"
                            gap={1}
                          >
                            <FontAwesomeIcon
                              icon={faDollarSign}
                              style={{ fontSize: "12px" }}
                            />
                            Compra
                          </Box>
                        </TableCell>
                        <TableCell align="right" sx={{ width: "13.5%" }}>
                          <Box
                            display="flex"
                            alignItems="center"
                            justifyContent="flex-end"
                            gap={1}
                          >
                            <FontAwesomeIcon
                              icon={faPercentage}
                              style={{ fontSize: "12px" }}
                            />
                            Comisión
                          </Box>
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {data.transaccionesReferidos.map((transaction, index) => (
                        <Slide
                          key={index}
                          in
                          direction="right"
                          timeout={400}
                          style={{ transitionDelay: `${index * 50}ms` }}
                        >
                          <TableRow>
                            <TableCell sx={{ width: "30%" }}>
                              <ClientCell>
                                <ClientNameCell>
                                  {`${transaction.idClient.firstname} ${transaction.idClient.lastname}`}
                                </ClientNameCell>
                              </ClientCell>
                            </TableCell>
                            <TableCell sx={{ width: "25%" }}>
                              <PlanCell>{transaction.idPlan.namePlan}</PlanCell>
                            </TableCell>
                            <TableCell sx={{ width: "18%" }}>
                              <DateCell>
                                {formatDateTimezone(transaction.createdAt)}
                              </DateCell>
                            </TableCell>
                            <TableCell align="right" sx={{ width: "13.5%" }}>
                              <AmountCell>
                                {formatter.format(transaction.valor)}
                              </AmountCell>
                            </TableCell>
                            <TableCell align="right" sx={{ width: "13.5%" }}>
                              <ComissionCell>
                                {formatter.format(transaction.comision)}
                              </ComissionCell>
                            </TableCell>
                          </TableRow>
                        </Slide>
                      ))}
                    </TableBody>
                  </StyledTable>
                </StyledTableContainer>
              </TransactionsCard>
            </Slide>
          </ModalContent>
        </ModalContainer>
      </Fade>
    </StyledModal>
  );
};

export default PaymentModal;
