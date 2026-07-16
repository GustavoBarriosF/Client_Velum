"use client";
import PageContainer from "@/app/components/container/PageContainer";
import React, { useEffect, useState } from "react";
import Breadcrumb from "../../layout/shared/breadcrumb/Breadcrumb";
import {
  Alert,
  Box,
  Button,
  Grid,
  IconButton,
  InputAdornment,
  OutlinedInput,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  Container,
  Fade,
  Slide,
  Zoom,
  Chip,
  Avatar,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faCertificate,
  faSearch,
  faDownload,
  faEye,
  faCrown,
  faGem,
  faTrophy,
  faCheckCircle,
  faExclamationTriangle,
  faCalendarAlt,
  faDollarSign,
  faFilter,
  faFileAlt,
  faMedal,
  faAward,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useClient } from "@/hooks/useClient";
import { getMyAccounts } from "@/controllers/accounts.controller";
import Loading from "@/app/loading";
import { IconDownload, IconSearch } from "@tabler/icons-react";
import { formatDate3, formatter } from "@/utils/formatDate";

// Styled Components con nueva paleta de colores
const CertificatesContainer = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  // background: `linear-gradient(145deg,
  //   rgba(18, 32, 52, 0.95) 0%,
  //   rgba(38, 38, 39, 0.9) 50%,
  //   rgba(18, 32, 52, 0.95) 100%)`,
  position: "relative",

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

const PageHeader = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(4),
  position: "relative",
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  background: "#ffffff",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "1.8rem",
  lineHeight: 1.2,
  marginBottom: theme.spacing(2),
  paddingTop: "8px",
  paddingBottom: "8px",
  textShadow: "0 0 30px rgba(7, 255, 114, 0.3)",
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
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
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
  fontSize: "1rem",
  fontWeight: 400,
  opacity: 0.9,
  maxWidth: "600px",
  margin: "0 auto",
  lineHeight: 1.6,
}));

const ControlsCard = styled(Paper)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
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
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const SearchField = styled(OutlinedInput)(({ theme }) => ({
  "& .MuiOutlinedInput-notchedOutline": {
    border: "1px solid rgba(7, 255, 114, 0.2)",
    borderRadius: "12px",
  },
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    backgroundColor: "rgba(7, 255, 114, 0.05)",
    borderRadius: "12px",
    transition: "all 0.3s ease",

    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "rgba(7, 255, 114, 0.3)",
    },

    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#07ff72",
      boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.2)",
    },
  },
  "& .MuiInputAdornment-root .MuiSvgIcon-root": {
    color: "#07ff72",
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.05) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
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
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },

  "& .MuiTable-root": {
    borderCollapse: "separate",
    borderSpacing: 0,
  },

  "& .MuiTableHead-root": {
    background: `linear-gradient(135deg, 
      rgba(7, 255, 114, 0.15) 0%, 
      rgba(5, 204, 91, 0.1) 100%)`,
  },

  "& .MuiTableCell-head": {
    color: "#07ff72",
    fontWeight: 700,
    fontSize: "0.875rem",
    textTransform: "uppercase",
    letterSpacing: "1px",
    borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
    padding: theme.spacing(2),
    position: "relative",

    "&::after": {
      content: '""',
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: "1px",
      background: `linear-gradient(90deg, transparent, #07ff72, transparent)`,
    },
  },

  "& .MuiTableCell-body": {
    color: "#ffffff",
    borderBottom: "1px solid rgba(7, 255, 114, 0.1)",
    padding: theme.spacing(2),
    transition: "all 0.3s ease",
  },

  "& .MuiTableRow-root": {
    transition: "all 0.3s ease",
    cursor: "pointer",

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.05)",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(7, 255, 114, 0.1)",

      "& .MuiTableCell-body": {
        borderBottomColor: "rgba(7, 255, 114, 0.3)",
      },
    },
  },
}));

const StatusBadge = styled(Chip)(({ status }) => {
  const statusStyles = {
    aprobada: {
      bg: "rgba(7, 255, 114, 0.2)",
      color: "#07ff72",
      border: "1px solid rgba(7, 255, 114, 0.4)",
      icon: faCheckCircle,
    },
    reprobada: {
      bg: "rgba(244, 67, 54, 0.2)",
      color: "#f44336",
      border: "1px solid rgba(244, 67, 54, 0.4)",
      icon: faExclamationTriangle,
    },
    pendiente: {
      bg: "rgba(255, 152, 0, 0.2)",
      color: "#ff9800",
      border: "1px solid rgba(255, 152, 0, 0.4)",
      icon: faExclamationTriangle,
    },
  };

  const style = statusStyles[status] || statusStyles.pendiente;

  return {
    backgroundColor: style.bg,
    color: style.color,
    border: style.border,
    fontWeight: 700,
    fontSize: "0.75rem",
    textTransform: "uppercase",
    height: "32px",
    borderRadius: "16px",
    minWidth: "100px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
    transition: "all 0.3s ease",

    "& .MuiChip-label": {
      padding: "0 12px",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },

    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: `0 6px 20px ${style.color}40`,
    },
  };
});

const PhaseBadge = styled(Avatar)(({ theme }) => ({
  width: 40,
  height: 40,
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  color: "#122034",
  fontWeight: 800,
  fontSize: "1rem",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",
  border: "2px solid rgba(7, 255, 114, 0.5)",
  transition: "all 0.3s ease",

  "&:hover": {
    transform: "scale(1.1) rotate(5deg)",
    boxShadow: "0 6px 20px rgba(7, 255, 114, 0.5)",
  },
}));

const KingsText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "1.1rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",
}));

const ActionButton = styled(IconButton)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  color: "#122034",
  width: "40px",
  height: "40px",
  borderRadius: "12px",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",

  "&:hover": {
    background: `linear-gradient(135deg, #05cc5b, #07ff72)`,
    transform: "translateY(-2px) scale(1.05)",
    boxShadow: "0 6px 20px rgba(7, 255, 114, 0.5)",
  },

  "&:active": {
    transform: "translateY(0) scale(1)",
  },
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

const StyledAlert = styled(Alert)(({ theme }) => ({
  backgroundColor: "rgba(255, 152, 0, 0.1)",
  border: "1px solid rgba(255, 152, 0, 0.3)",
  color: "#ff9800",
  borderRadius: "16px",
  backdropFilter: "blur(10px)",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",

  "& .MuiAlert-icon": {
    color: "#ff9800",
  },

  "& .MuiAlert-message": {
    fontWeight: 600,
    fontSize: "1rem",
  },
}));

const StatsCard = styled(Box)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.1) 0%, 
    rgba(5, 204, 91, 0.05) 100%)`,
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "16px",
  padding: theme.spacing(2),
  textAlign: "center",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.3s ease",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, #07ff72, #05cc5b)`,
    boxShadow: "0 0 8px rgba(7, 255, 114, 0.5)",
  },

  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 8px 25px rgba(7, 255, 114, 0.3)",
  },
}));

const StatsNumber = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "2rem",
  lineHeight: 1,
  filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.3))",
}));

const StatsLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  fontWeight: 600,
  opacity: 0.9,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

export default function Certificates() {
  const router = useRouter();
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();
  const [accountsList, setAccountsList] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const info = async () => {
    const resultMyAccounts = await getMyAccounts(token, client?._id);
    const sortedData = resultMyAccounts.data.sort(
      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
    );

    const resultAccounts = sortedData.filter(
      (account) => account.status === "aprobada"
    );

    setAccountsList(resultAccounts);
  };

  useEffect(() => {
    info();
  }, [client]);

  const filteredAccounts = accountsList?.filter((row) => {
    const account = String(row.account || "").toLowerCase();
    const formattedDate = String(formatDate3(row.finalAt) || "").toLowerCase();
    const search = String(searchTerm || "").toLowerCase();

    const matchesSearch =
      account.includes(search) || formattedDate.includes(search);

    return matchesSearch;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const totalCertificates = accountsList?.length || 0;
  const totalCapital =
    accountsList?.reduce((sum, acc) => sum + (acc.capital || 0), 0) || 0;

  return (
    <CertificatesContainer>
      <PageContainer
        title="Certificados"
        description="Página donde se entregan los certificados de cursado un desafío."
      >
        <Container maxWidth="xl">
          <Fade in timeout={800}>
            <PageHeader>
              <PageTitle variant="h1">Certificados de Excelencia</PageTitle>
              <PageSubtitle variant="h6">
                ¡Certificados de traders que han conquistado el desafío!
              </PageSubtitle>
            </PageHeader>
          </Fade>

          {accountsList ? (
            accountsList.length > 0 ? (
              <Box>
                <Slide in direction="up" timeout={600}>
                  <Grid container spacing={3} mb={4}>
                    <Grid item xs={12} sm={6} md={3}>
                      <StatsCard>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          mb={1}
                        >
                          <FontAwesomeIcon
                            icon={faMedal}
                            style={{
                              fontSize: "24px",
                              color: "#07ff72",
                              marginRight: "8px",
                            }}
                          />
                        </Box>
                        <StatsNumber>{totalCertificates}</StatsNumber>
                        <StatsLabel>Certificados</StatsLabel>
                      </StatsCard>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <StatsCard>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          mb={1}
                        >
                          <FontAwesomeIcon
                            icon={faDollarSign}
                            style={{
                              fontSize: "24px",
                              color: "#07ff72",
                              marginRight: "8px",
                            }}
                          />
                        </Box>
                        <StatsNumber>
                          {formatter.format(totalCapital)}
                        </StatsNumber>
                        <StatsLabel>Capital Total</StatsLabel>
                      </StatsCard>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <StatsCard>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          mb={1}
                        >
                          <FontAwesomeIcon
                            icon={faTrophy}
                            style={{
                              fontSize: "24px",
                              color: "#07ff72",
                              marginRight: "8px",
                            }}
                          />
                        </Box>
                        <StatsNumber>100%</StatsNumber>
                        <StatsLabel>Tasa Éxito</StatsLabel>
                      </StatsCard>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <StatsCard>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          mb={1}
                        >
                          <FontAwesomeIcon
                            icon={faAward}
                            style={{
                              fontSize: "24px",
                              color: "#07ff72",
                              marginRight: "8px",
                            }}
                          />
                        </Box>
                        <StatsNumber>
                          {Math.max(
                            ...(accountsList?.map((acc) => acc.phase) || [0])
                          )}
                        </StatsNumber>
                        <StatsLabel>Fase Máxima</StatsLabel>
                      </StatsCard>
                    </Grid>
                  </Grid>
                </Slide>

                <Fade in timeout={1000} style={{ transitionDelay: "200ms" }}>
                  <ControlsCard>
                    <Grid container spacing={3} alignItems="center">
                      <Grid item xs={12} md={8}>
                        <Typography
                          variant="h6"
                          sx={{
                            color: "#07ff72",
                            fontWeight: 700,
                            fontSize: "1.1rem",
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            textTransform: "uppercase",
                            letterSpacing: "1px",
                          }}
                        >
                          <FontAwesomeIcon icon={faFilter} />
                          Búsqueda y Filtros
                        </Typography>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <SearchField
                          placeholder="Buscar certificados..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          startAdornment={
                            <InputAdornment position="start">
                              <FontAwesomeIcon
                                icon={faSearch}
                                style={{ color: "#07ff72", fontSize: "16px" }}
                              />
                            </InputAdornment>
                          }
                          fullWidth
                          size="small"
                        />
                      </Grid>
                    </Grid>
                  </ControlsCard>
                </Fade>

                <Zoom in timeout={1200} style={{ transitionDelay: "400ms" }}>
                  <StyledTableContainer>
                    <Table size="medium">
                      <TableHead>
                        <TableRow>
                          <TableCell>
                            <Box display="flex" alignItems="center" gap={1}>
                              <FontAwesomeIcon
                                icon={faFileAlt}
                                style={{ fontSize: "14px" }}
                              />
                              Cuenta
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Box display="flex" alignItems="center" gap={1}>
                              <FontAwesomeIcon
                                icon={faStar}
                                style={{ fontSize: "14px" }}
                              />
                              Fase
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Box display="flex" alignItems="center" gap={1}>
                              <FontAwesomeIcon
                                icon={faDollarSign}
                                style={{ fontSize: "14px" }}
                              />
                              Capital
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Box display="flex" alignItems="center" gap={1}>
                              <FontAwesomeIcon
                                icon={faCalendarAlt}
                                style={{ fontSize: "14px" }}
                              />
                              Fecha Aprobación
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Box display="flex" alignItems="center" gap={1}>
                              <FontAwesomeIcon
                                icon={faCheckCircle}
                                style={{ fontSize: "14px" }}
                              />
                              Estado
                            </Box>
                          </TableCell>
                          <TableCell align="center">
                            <Box
                              display="flex"
                              alignItems="center"
                              justifyContent="center"
                              gap={1}
                            >
                              <FontAwesomeIcon
                                icon={faEye}
                                style={{ fontSize: "14px" }}
                              />
                              Acciones
                            </Box>
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredAccounts
                          .slice(
                            page * rowsPerPage,
                            page * rowsPerPage + rowsPerPage
                          )
                          .map((acc, index) => (
                            <Fade
                              in
                              timeout={600}
                              style={{ transitionDelay: `${index * 100}ms` }}
                              key={acc._id}
                            >
                              <TableRow>
                                <TableCell>
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      color: "#ffffff",
                                      fontWeight: 600,
                                      fontFamily: "monospace",
                                      fontSize: "0.9rem",
                                    }}
                                  >
                                    {acc.account}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <PhaseBadge>{acc.phase}</PhaseBadge>
                                </TableCell>
                                <TableCell>
                                  <KingsText>
                                    <FontAwesomeIcon
                                      icon={faDollarSign}
                                      style={{ fontSize: "14px" }}
                                    />
                                    {formatter.format(acc.capital)}
                                  </KingsText>
                                </TableCell>
                                <TableCell>
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      color: "#ffffff",
                                      fontWeight: 500,
                                    }}
                                  >
                                    {acc.finalAt
                                      ? formatDate3(acc.finalAt)
                                      : "Sin Definir"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <StatusBadge
                                    status={acc.status}
                                    label={
                                      <Box
                                        display="flex"
                                        alignItems="center"
                                        gap={0.5}
                                      >
                                        <FontAwesomeIcon
                                          icon={faCheckCircle}
                                          style={{ fontSize: "12px" }}
                                        />
                                        {acc.status.toUpperCase()}
                                      </Box>
                                    }
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell align="center">
                                  <ActionButton
                                    onClick={() => {
                                      router.push(
                                        `/Dashboard/evaluation/certificates/certificate?account=${acc.account}`
                                      );
                                    }}
                                  >
                                    <FontAwesomeIcon
                                      icon={faEye}
                                      style={{ fontSize: "16px" }}
                                    />
                                  </ActionButton>
                                </TableCell>
                              </TableRow>
                            </Fade>
                          ))}
                      </TableBody>
                    </Table>
                    <TablePagination
                      rowsPerPageOptions={[10, 25, 50, 100]}
                      component="div"
                      count={filteredAccounts.length}
                      rowsPerPage={rowsPerPage}
                      page={page}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                      sx={{
                        color: "#ffffff",
                        borderTop: "1px solid rgba(7, 255, 114, 0.2)",
                        backgroundColor: "rgba(7, 255, 114, 0.02)",

                        "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
                          {
                            color: "#ffffff",
                            fontWeight: 600,
                          },

                        "& .MuiSelect-icon": {
                          color: "#07ff72",
                        },

                        "& .MuiIconButton-root": {
                          color: "#07ff72",
                          "&:hover": {
                            backgroundColor: "rgba(7, 255, 114, 0.1)",
                          },
                        },
                      }}
                    />
                  </StyledTableContainer>
                </Zoom>
              </Box>
            ) : (
              <Fade in timeout={600}>
                <EmptyState>
                  <EmptyIcon>
                    <FontAwesomeIcon icon={faCertificate} />
                  </EmptyIcon>
                  <EmptyTitle>No tienes certificados aún</EmptyTitle>
                  <EmptySubtitle>
                    Completa tus desafíos de trading para obtener tu primer
                    certificado de excelencia
                  </EmptySubtitle>
                </EmptyState>
              </Fade>
            )
          ) : (
            <Loading />
          )}
        </Container>
      </PageContainer>
    </CertificatesContainer>
  );
}
