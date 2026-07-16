import { useTheme } from "@mui/material/styles";
import {
  Typography,
  TableHead,
  Chip,
  Box,
  Table,
  TableBody,
  TableCell,
  TablePagination,
  TableRow,
  TableFooter,
  IconButton,
  TableContainer,
  Card,
  Tooltip,
  Stack,
  Fade,
  Slide,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import LastPageIcon from "@mui/icons-material/LastPage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlassPlus,
  faCalendarAlt,
  faListCheck,
  faDollarSign,
  faChartLine,
  faCheckCircle,
  faExclamationTriangle,
  faTimes,
  faEye,
  faWallet,
  faCoins,
  faHandHoldingDollar,
  faFileInvoiceDollar,
  faStarOfLife as faSparkles,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { formatDateWithTimezone, formatter } from "@/utils/formatDate";
import PaymentModal from "./PaymentModal";

// PALETA Veltrix Funding
// primary:   #122034
// secondary: #07ff72
// dark:      #262627
// light:     #ffffff

// Styled Components con tema dark Veltrix Funding - RESPONSIVE
const TableCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(38, 38, 39, 0.95) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.18)",
  borderRadius: "20px",
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.5),
    0 4px 16px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.05)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, 
      #07ff72 0%, 
      #ffffff 50%, 
      #07ff72 100%)`,
    borderRadius: "20px 20px 0 0",
  },
}));

const TableHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  background: `linear-gradient(135deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.95) 100%)`,
  borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2.5),
    flexDirection: "column",
    gap: theme.spacing(2),
    alignItems: "stretch",
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
    gap: theme.spacing(1.5),
  },
}));

const HeaderTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #ffffff)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.25rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "1px",

  [theme.breakpoints.down("lg")]: {
    fontSize: "1.15rem",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1.1rem",
    justifyContent: "center",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1rem",
    letterSpacing: "0.5px",
  },
}));

const HeaderStats = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),

  [theme.breakpoints.down("md")]: {
    justifyContent: "center",
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  "&::-webkit-scrollbar": {
    width: "8px",
    height: "8px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(18, 32, 52, 0.6)",
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "linear-gradient(180deg, #07ff72, #122034)",
    borderRadius: "4px",
    "&:hover": {
      background: "linear-gradient(180deg, #122034, #07ff72)",
    },
  },

  [theme.breakpoints.down("sm")]: {
    overflowX: "auto",

    "&::-webkit-scrollbar": {
      display: "none",
    },

    scrollSnapType: "x mandatory",

    "& .MuiTable-root": {
      minWidth: "600px",
    },
  },
}));

const StyledTable = styled(Table)(({ theme }) => ({
  "& .MuiTableHead-root": {
    background: `linear-gradient(135deg, 
      rgba(18, 32, 52, 0.95) 0%, 
      rgba(38, 38, 39, 0.95) 100%)`,
  },

  "& .MuiTableCell-head": {
    color: "#07ff72",
    fontWeight: 700,
    fontSize: "0.875rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    borderBottom: "1px solid rgba(7, 255, 114, 0.2)",
    padding: theme.spacing(2),

    [theme.breakpoints.down("md")]: {
      fontSize: "0.8rem",
      padding: theme.spacing(1.5),
      letterSpacing: "0.25px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.75rem",
      padding: theme.spacing(1),
      letterSpacing: "0.1px",
    },
  },

  "& .MuiTableRow-root": {
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.04)",
      transform: "translateX(4px)",

      [theme.breakpoints.down("sm")]: {
        transform: "none",
      },
    },
  },

  "& .MuiTableCell-root": {
    color: "#f7f7f7",
    borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
    padding: theme.spacing(1.5, 2),
    fontSize: "0.875rem",

    [theme.breakpoints.down("md")]: {
      padding: theme.spacing(1.25, 1.5),
      fontSize: "0.8rem",
    },

    [theme.breakpoints.down("sm")]: {
      padding: theme.spacing(1, 1),
      fontSize: "0.75rem",
    },
  },

  [theme.breakpoints.down("sm")]: {
    minWidth: "600px",

    "& .MuiTableCell-root": {
      "&:first-of-type": {
        paddingLeft: theme.spacing(1),
      },
      "&:last-of-type": {
        paddingRight: theme.spacing(1),
      },
    },
  },
}));

const DateText = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  fontWeight: 500,
  fontSize: "0.875rem",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.8rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.75rem",
  },
}));

const CountContainer = styled(Stack)(({ theme }) => ({
  direction: "row",
  spacing: 2,
  justifyContent: "center",
  alignItems: "center",
}));

const CountBadge = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, rgba(7, 255, 114, 0.16), rgba(18, 32, 52, 0.8))`,
  border: "1px solid rgba(7, 255, 114, 0.4)",
  borderRadius: "16px",
  padding: theme.spacing(0.5, 1.5),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  minWidth: "60px",
  justifyContent: "center",

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(0.4, 1.25),
    borderRadius: "14px",
    minWidth: "50px",
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(0.3, 1),
    borderRadius: "12px",
    minWidth: "40px",
  },
}));

const CountText = styled(Typography)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "0.875rem",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.8rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.75rem",
  },
}));

const ViewButton = styled(IconButton)(({ theme }) => ({
  background: `linear-gradient(135deg, rgba(7, 255, 114, 0.12), rgba(18, 32, 52, 0.9))`,
  border: "1px solid rgba(7, 255, 114, 0.4)",
  color: "#07ff72",
  width: "40px",
  height: "40px",
  transition: "all 0.3s ease",

  "&:hover": {
    background: `linear-gradient(135deg, rgba(7, 255, 114, 0.2), rgba(18, 32, 52, 1))`,
    borderColor: "#07ff72",
    transform: "scale(1.1)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.35)",

    [theme.breakpoints.down("sm")]: {
      transform: "none",
    },
  },

  [theme.breakpoints.down("md")]: {
    width: "36px",
    height: "36px",
  },

  [theme.breakpoints.down("sm")]: {
    width: "32px",
    height: "32px",
  },
}));

const AmountText = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7",
  fontWeight: 600,
  fontSize: "1rem",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.9rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.8rem",
  },
}));

const StyledChip = styled(Chip)(({ theme, status }) => {
  const statusStyles = {
    liquidado: {
      bg: "rgba(76, 175, 80, 0.2)",
      color: "#4caf50",
      border: "rgba(76, 175, 80, 0.4)",
    },
    pendiente: {
      bg: "rgba(255, 152, 0, 0.2)",
      color: "#ff9800",
      border: "rgba(255, 152, 0, 0.4)",
    },
    rechazado: {
      bg: "rgba(244, 67, 54, 0.2)",
      color: "#f44336",
      border: "rgba(244, 67, 54, 0.4)",
    },
  };

  const style = statusStyles[status] || statusStyles.pendiente;

  return {
    backgroundColor: style.bg,
    color: style.color,
    border: `1px solid ${style.border}`,
    fontWeight: 600,
    fontSize: "0.75rem",
    height: "32px",
    textTransform: "uppercase",
    borderRadius: "16px",
    transition: "all 0.3s ease",

    "& .MuiChip-label": {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      padding: "0 12px",
    },

    "&:hover": {
      backgroundColor: style.bg.replace("0.2", "0.3"),
      transform: "translateY(-1px)",
      boxShadow: `0 2px 8px ${style.border}`,

      [theme.breakpoints.down("sm")]: {
        transform: "none",
      },
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "0.7rem",
      height: "28px",
      borderRadius: "14px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.65rem",
      height: "24px",
      borderRadius: "12px",
    },
  };
});

const EmptyState = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(6),
  textAlign: "center",

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(5),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(4),
  },
}));

const EmptyIcon = styled(Box)(({ theme }) => ({
  fontSize: "4rem",
  color: "#07ff72",
  opacity: 0.7,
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

  [theme.breakpoints.down("md")]: {
    fontSize: "3.5rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "3rem",
    marginBottom: theme.spacing(1.5),
  },
}));

const EmptyTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "1.5rem",
  marginBottom: theme.spacing(1),

  [theme.breakpoints.down("md")]: {
    fontSize: "1.35rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.2rem",
    marginBottom: theme.spacing(0.75),
  },
}));

const EmptySubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "1rem",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.9rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.8rem",
  },
}));

function TablePaginationActions(props) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5, display: "flex", alignItems: "center" }}>
      <Tooltip
        title="Primera página"
        slotProps={{
          tooltip: {
            sx: {
              bgcolor: "#07ff72",
              color: "#122034",
            },
          },
        }}
      >
        <IconButton
          onClick={handleFirstPageButtonClick}
          disabled={page === 0}
          sx={{ color: "#07ff72" }}
        >
          {theme.direction === "rtl" ? <LastPageIcon /> : <FirstPageIcon />}
        </IconButton>
      </Tooltip>
      <Tooltip
        title="Página anterior"
        slotProps={{
          tooltip: {
            sx: {
              bgcolor: "#07ff72",
              color: "#122034",
            },
          },
        }}
      >
        <IconButton
          onClick={handleBackButtonClick}
          disabled={page === 0}
          sx={{ color: "#07ff72" }}
        >
          {theme.direction === "rtl" ? (
            <KeyboardArrowRight />
          ) : (
            <KeyboardArrowLeft />
          )}
        </IconButton>
      </Tooltip>
      <Tooltip
        title="Página siguiente"
        slotProps={{
          tooltip: {
            sx: {
              bgcolor: "#07ff72",
              color: "#122034",
            },
          },
        }}
      >
        <IconButton
          onClick={handleNextButtonClick}
          disabled={page >= Math.ceil(count / rowsPerPage) - 1}
          sx={{ color: "#07ff72" }}
        >
          {theme.direction === "rtl" ? (
            <KeyboardArrowLeft />
          ) : (
            <KeyboardArrowRight />
          )}
        </IconButton>
      </Tooltip>
      <Tooltip
        title="Última página"
        slotProps={{
          tooltip: {
            sx: {
              bgcolor: "#07ff72",
              color: "#122034",
            },
          },
        }}
      >
        <IconButton
          onClick={handleLastPageButtonClick}
          disabled={page >= Math.ceil(count / rowsPerPage) - 1}
          sx={{ color: "#07ff72" }}
        >
          {theme.direction === "rtl" ? <FirstPageIcon /> : <LastPageIcon />}
        </IconButton>
      </Tooltip>
    </Box>
  );
}

const TableWithdrawals = ({ data = [] }) => {
  const [page, setPage] = useState(0);
  const [rows, setRows] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [open, setOpen] = useState(false);
  const [dataModal, setDataModal] = useState(null);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleViewDetails = (row) => {
    setDataModal(row);
    handleOpen();
  };

  useEffect(() => {
    if (data.length > 0) {
      setRows(
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      );
    }
  }, [data]);

  return (
    <>
      {dataModal && (
        <PaymentModal open={open} handleClose={handleClose} data={dataModal} />
      )}

      <Fade in timeout={800}>
        <TableCard>
          {/* Header */}
          <TableHeader>
            <HeaderTitle>
              <FontAwesomeIcon icon={faHandHoldingDollar} />
              Historial de Retiros
            </HeaderTitle>
            <HeaderStats>
              <FontAwesomeIcon
                icon={faFileInvoiceDollar}
                style={{ color: "#07ff72", fontSize: "20px" }}
              />
              <Typography
                sx={{
                  color: "#07ff72",
                  fontWeight: 600,
                  fontSize: { xs: "0.875rem", md: "1rem" },
                }}
              >
                {rows.length} solicitudes
              </Typography>
            </HeaderStats>
          </TableHeader>

          {/* Tabla */}
          <StyledTableContainer>
            <StyledTable>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <FontAwesomeIcon
                        icon={faCalendarAlt}
                        style={{ fontSize: "14px" }}
                      />
                      Fecha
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
                        icon={faListCheck}
                        style={{ fontSize: "14px" }}
                      />
                      No. Comisiones
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <FontAwesomeIcon
                        icon={faDollarSign}
                        style={{ fontSize: "14px" }}
                      />
                      Total
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <FontAwesomeIcon
                        icon={faChartLine}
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
                {rows.length > 0 ? (
                  (rowsPerPage > 0
                    ? rows.slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                    : rows
                  ).map((row, index) => (
                    <Slide
                      key={row._id}
                      in
                      direction="right"
                      timeout={400}
                      style={{ transitionDelay: `${index * 50}ms` }}
                    >
                      <TableRow>
                        <TableCell>
                          <DateText>
                            {formatDateWithTimezone(row.createdAt)}
                          </DateText>
                        </TableCell>
                        <TableCell>
                          <CountContainer>
                            <CountBadge>
                              <FontAwesomeIcon
                                icon={faSparkles}
                                style={{ fontSize: "12px", color: "#07ff72" }}
                              />
                              <CountText>
                                {row.transaccionesReferidos.length}
                              </CountText>
                            </CountBadge>
                          </CountContainer>
                        </TableCell>
                        <TableCell>
                          <AmountText>
                            {formatter.format(row.amount)}
                          </AmountText>
                        </TableCell>
                        <TableCell>
                          <StyledChip
                            status={row.status}
                            size="small"
                            label={
                              <Box display="flex" alignItems="center" gap={0.5}>
                                <FontAwesomeIcon
                                  icon={
                                    row.status === "liquidado"
                                      ? faCheckCircle
                                      : row.status === "pendiente"
                                      ? faExclamationTriangle
                                      : faTimes
                                  }
                                  style={{ fontSize: "12px" }}
                                />
                                {row.status.toUpperCase()}
                              </Box>
                            }
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Tooltip
                            title="Ver detalles de la solicitud"
                            slotProps={{
                              tooltip: {
                                sx: {
                                  bgcolor: "#07ff72",
                                  color: "#122034",
                                },
                              },
                            }}
                          >
                            <ViewButton onClick={() => handleViewDetails(row)}>
                              <FontAwesomeIcon
                                icon={faMagnifyingGlassPlus}
                                style={{ fontSize: "16px" }}
                              />
                            </ViewButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    </Slide>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5}>
                      <EmptyState>
                        <EmptyIcon>
                          <FontAwesomeIcon icon={faWallet} />
                        </EmptyIcon>
                        <EmptyTitle>No hay retiros registrados</EmptyTitle>
                        <EmptySubtitle>
                          Cuando realices solicitudes de retiro aparecerán aquí
                        </EmptySubtitle>
                      </EmptyState>
                    </TableCell>
                  </TableRow>
                )}

                {emptyRows > 0 && (
                  <TableRow style={{ height: 53 * emptyRows }}>
                    <TableCell colSpan={5} />
                  </TableRow>
                )}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TablePagination
                    rowsPerPageOptions={[
                      5,
                      10,
                      25,
                      { label: "Todos", value: -1 },
                    ]}
                    colSpan={5}
                    count={rows.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    SelectProps={{
                      native: true,
                    }}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    ActionsComponent={TablePaginationActions}
                    sx={{
                      background: `linear-gradient(135deg, 
                        rgba(18, 32, 52, 0.9) 0%, 
                        rgba(38, 38, 39, 0.95) 100%)`,
                      borderTop: "1px solid rgba(7, 255, 114, 0.2)",
                      "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
                        {
                          color: "#f7f7f7",
                          fontSize: "0.875rem",

                          "@media (max-width: 768px)": {
                            fontSize: "0.8rem",
                          },

                          "@media (max-width: 480px)": {
                            fontSize: "0.75rem",
                          },
                        },
                      "& .MuiTablePagination-select": {
                        color: "#07ff72",
                        backgroundColor: "rgba(7, 255, 114, 0.1)",
                        borderRadius: "6px",

                        "@media (max-width: 480px)": {
                          fontSize: "0.75rem",
                        },
                      },
                      "& .MuiTablePagination-actions": {
                        "& .MuiIconButton-root": {
                          color: "#07ff72",

                          "@media (max-width: 480px)": {
                            padding: "4px",
                          },
                        },
                      },
                      "@media (max-width: 480px)": {
                        "& .MuiTablePagination-selectLabel": {
                          display: "none",
                        },
                      },
                    }}
                  />
                </TableRow>
              </TableFooter>
            </StyledTable>
          </StyledTableContainer>
        </TableCard>
      </Fade>
    </>
  );
};

export default TableWithdrawals;
