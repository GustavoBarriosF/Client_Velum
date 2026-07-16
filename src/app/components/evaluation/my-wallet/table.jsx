import * as React from "react";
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
  TextField,
  Stack,
  Card,
  CardContent,
  InputAdornment,
  Tooltip,
  Avatar,
  Fade,
  Zoom,
  Button,
  Grid,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import LastPageIcon from "@mui/icons-material/LastPage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatDate3, formatter } from "@/utils/formatDate";
import { IconCheck } from "@tabler/icons-react";
import { Done, HighlightOff, TaskAlt } from "@mui/icons-material";
import { COLORS } from "@/utils/Colors";
import Swal from "sweetalert2";
import {
  approveFundingPhasePayment,
  cancelFundingPhasePayment,
} from "@/controllers/wallet.controller";
import {
  createAccountChallenge,
  getChallengeById,
} from "@/controllers/challenge.controller";
import { faArrowDown, faArrowUp, faBan, faCalendarAlt, faCartShopping, faCheckCircle, faClock, faCoins, faExchange, faExclamationTriangle, faFileExport, faHandHolding, faHandshakeAngle, faHashtag, faHistory, faInfoCircle, faMoneyBill, faMoneyBillTransfer, faPlusCircle, faSearch } from "@fortawesome/free-solid-svg-icons";

const IconButtonApprove = styled(IconButton)(({ theme }) => ({
  backgroundColor: COLORS.primary,
  margin: 1,
  "&:hover": {
    background: `linear-gradient(135deg, #05cc5c, #07ff72)`,
    transform: "translateY(-2px)",
    boxShadow: `0 6px 20px rgba(7, 255, 114, 0.5),
                0 0 20px rgba(7, 255, 114, 0.3)`,
  },

  "&:active": {
    transform: "translateY(0)",
  },
}));

const IconButtonCancel = styled(IconButton)(({ theme }) => ({
  backgroundColor: COLORS.red,
  "&:hover": {
    background: `linear-gradient(135deg, #b3313cff, #ff4757)`,
    transform: "translateY(-2px)",
    boxShadow: `0 6px 20px #ff475681,
                0 0 20px #ff47564f`,
  },

  "&:active": {
    transform: "translateY(0)",
  },
}));

const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-dark",
    title: "custom-swal-title-dark",
    content: "custom-swal-content-dark",
    confirmButton: "custom-swal-confirm-dark",
    cancelButton: "custom-swal-cancel-dark",
  },
  buttonsStyling: false,
};

// Styled Components con tema moderno tech - Nueva paleta
const TableCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(7, 255, 114, 0.03) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "24px",
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.4),
    0 4px 16px rgba(7, 255, 114, 0.15),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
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
      #05cc5c 50%, 
      #07ff72 100%)`,
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

const TableHeader = styled(CardContent)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.08) 0%, 
    rgba(7, 255, 114, 0.03) 100%)`,
  borderBottom: "1px solid rgba(7, 255, 114, 0.3)",
  padding: theme.spacing(3),
}));

const HeaderContent = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(2),

  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    alignItems: "stretch",
  },
}));

const HeaderLeft = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(2),
}));

const HeaderIcon = styled(Box)(({ theme }) => ({
  width: "40px",
  height: "40px",
  borderRadius: "10px",
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#122034",
  fontSize: "18px",
  fontWeight: "bold",
  boxShadow: `0 4px 12px rgba(7, 255, 114, 0.4),
              0 0 15px rgba(7, 255, 114, 0.3)`,
}));

const HeaderText = styled(Box)(({ theme }) => ({
  flex: 1,
}));

const TableTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.2rem",
  lineHeight: 1,
  marginBottom: theme.spacing(0.5),
  textTransform: "uppercase",
  letterSpacing: "1px",
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",
}));

const TableSubtitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.85,
  fontSize: "0.875rem",
  fontWeight: 500,
}));

const HeaderActions = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),

  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    width: "100%",
  },
}));

const SearchField = styled(TextField)(({ theme }) => ({
  minWidth: "280px",
  height: 45,
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    backgroundColor: "rgba(7, 255, 114, 0.08)",
    border: "1px solid rgba(7, 255, 114, 0.3)",
    borderRadius: "12px",
    transition: "all 0.3s ease",

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.12)",
      borderColor: "rgba(7, 255, 114, 0.4)",
      boxShadow: "0 0 10px rgba(7, 255, 114, 0.2)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(7, 255, 114, 0.15)",
      borderColor: "#07ff72",
      boxShadow: `0 0 0 3px rgba(7, 255, 114, 0.2),
                  0 0 15px rgba(7, 255, 114, 0.3)`,
    },
  },

  "& .MuiInputLabel-root": {
    color: "#ffffff",
    opacity: 0.8,
    "&.Mui-focused": {
      color: "#07ff72",
    },
  },

  [theme.breakpoints.down("sm")]: {
    minWidth: "100%",
  },
}));

const ExportButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5c)`,
  color: "#122034",
  fontWeight: 600,
  fontSize: "0.875rem",
  textTransform: "none",
  borderRadius: "12px",
  padding: theme.spacing(1.5, 2),
  minWidth: "120px",
  boxShadow: `0 4px 12px rgba(7, 255, 114, 0.4),
              0 0 15px rgba(7, 255, 114, 0.2)`,
  transition: "all 0.3s ease",

  "&:hover": {
    background: `linear-gradient(135deg, #05cc5c, #07ff72)`,
    transform: "translateY(-2px)",
    boxShadow: `0 6px 20px rgba(7, 255, 114, 0.5),
                0 0 20px rgba(7, 255, 114, 0.3)`,
  },

  "&:active": {
    transform: "translateY(0)",
  },

  "&:disabled": {
    background: "rgba(38, 38, 39, 0.3)",
    color: "rgba(255, 255, 255, 0.3)",
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  maxHeight: "600px",

  "&::-webkit-scrollbar": {
    width: "8px",
    height: "8px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(18, 32, 52, 0.5)",
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "linear-gradient(180deg, #07ff72, #05cc5c)",
    borderRadius: "4px",
    boxShadow: "0 0 8px rgba(7, 255, 114, 0.5)",
    "&:hover": {
      background: "linear-gradient(180deg, #05cc5c, #07ff72)",
    },
  },
}));

const StyledTable = styled(Table)(({ theme }) => ({
  "& .MuiTableHead-root": {
    background: `linear-gradient(135deg, 
      rgba(7, 255, 114, 0.1) 0%, 
      rgba(7, 255, 114, 0.05) 100%)`,
    position: "sticky",
    top: 0,
    zIndex: 1,
  },
}));

const TableHeaderCell = styled(TableCell)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 700,
  fontSize: "0.95rem",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  borderBottom: "2px solid rgba(7, 255, 114, 0.4)",
  padding: theme.spacing(2),
  background: "rgba(18, 32, 52, 0.9)",
  backdropFilter: "blur(10px)",
  textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
}));

const TableDataCell = styled(TableCell)(({ theme }) => ({
  color: "#ffffff",
  borderBottom: "1px solid rgba(7, 255, 114, 0.15)",
  padding: theme.spacing(2),
  fontSize: "0.875rem",
}));

const TransactionRow = styled(TableRow)(({ theme }) => ({
  transition: "all 0.3s ease",
  cursor: "pointer",

  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.08)",
    transform: "scale(1.005)",
    boxShadow: "0 2px 12px rgba(7, 255, 114, 0.2)",
  },

  "&:nth-of-type(even)": {
    backgroundColor: "rgba(7, 255, 114, 0.03)",
  },
}));

const TransactionIcon = styled(Avatar)(({ theme, transactionType }) => {
  const typeColors = {
    1: { bg: "#4caf50", color: "#ffffff" }, // Depósito
    2: { bg: "#f44336", color: "#ffffff" }, // Retiro
    3: { bg: "#07ff72", color: "#122034" }, // Transferencia
    9: { bg: "#07ff72", color: "#122034" }, // Traslado
    4: { bg: "#03a9f4", color: "#ffffff" }, // Traslado
    5: { bg: "#ff9800", color: "#ffffff" }, // Compra
    default: { bg: "#9e9e9e", color: "#ffffff" },
  };

  const colors = typeColors[transactionType] || typeColors.default;

  return {
    width: "40px",
    height: "40px",
    backgroundColor: colors.bg,
    color: colors.color,
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "bold",
    marginRight: theme.spacing(1.5),
    boxShadow: `0 4px 12px ${colors.bg}60,
                0 0 15px ${colors.bg}40`,
  };
});

const TransactionDetails = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.5),
}));

const TransactionDescription = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "0.95rem",
  lineHeight: 1.3,
}));

const TransactionDate = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  opacity: 0.7,
  fontSize: "0.8rem",
  fontWeight: 500,
}));

const TransactionAmount = styled(Typography)(({ theme, transactionType }) => {
  const typeColors = {
    1: "#4caf50", // Depósito - Verde
    2: "#f44336", // Retiro - Rojo
    3: "#07ff72", // Transferencia - Verde neón
    4: "#03a9f4", // Traslado - Azul
    5: "#ff9800", // Compra - Naranja
    default: "#ffffff",
  };

  const color = typeColors[transactionType] || typeColors.default;

  return {
    color: color,
    fontWeight: 700,
    fontSize: "1.1rem",
    fontFamily: "monospace",
    textAlign: "right",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: theme.spacing(0.5),
    textShadow: `0 0 10px ${color}60`,
  };
});

const StatusChip = styled(Chip)(({ theme, status }) => {
  const statusStyles = {
    completed: {
      bg: "rgba(76, 175, 80, 0.2)",
      color: "#4caf50",
      border: "1px solid rgba(76, 175, 80, 0.5)",
      icon: faCheckCircle,
    },
    pending: {
      bg: "rgba(255, 152, 0, 0.2)",
      color: "#ff9800",
      border: "1px solid rgba(255, 152, 0, 0.5)",
      icon: faClock,
    },
    rejected: {
      bg: "rgba(244, 67, 54, 0.2)",
      color: "#f44336",
      border: "1px solid rgba(244, 67, 54, 0.5)",
      icon: faBan,
    },
    cancelled: {
      bg: "rgba(158, 158, 158, 0.2)",
      color: "#9e9e9e",
      border: "1px solid rgba(158, 158, 158, 0.5)",
      icon: faExclamationTriangle,
    },
  };

  const style = statusStyles[status] || statusStyles.pending;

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
    boxShadow: `0 0 10px ${style.color}40`,

    "& .MuiChip-label": {
      padding: "0 12px",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },

    "& .MuiChip-icon": {
      fontSize: "14px",
      marginLeft: "4px",
      marginRight: "-4px",
    },
  };
});

const PaginationContainer = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.05) 0%, 
    rgba(7, 255, 114, 0.02) 100%)`,
  borderTop: "1px solid rgba(7, 255, 114, 0.3)",
  padding: theme.spacing(2),
}));

const StyledTablePagination = styled(TablePagination)(({ theme }) => ({
  color: "#ffffff",

  "& .MuiTablePagination-toolbar": {
    paddingLeft: 0,
    paddingRight: 0,
  },

  "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
    color: "#ffffff",
    fontWeight: 500,
  },

  "& .MuiSelect-root": {
    color: "#07ff72",
    fontWeight: 600,
  },

  "& .MuiIconButton-root": {
    color: "#07ff72",

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.15)",
      boxShadow: "0 0 10px rgba(7, 255, 114, 0.3)",
    },

    "&.Mui-disabled": {
      color: "rgba(7, 255, 114, 0.3)",
    },
  },
}));

const EmptyState = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(6),
  textAlign: "center",
}));

const EmptyIcon = styled(Box)(({ theme }) => ({
  fontSize: "4rem",
  color: "#07ff72",
  opacity: 0.6,
  marginBottom: theme.spacing(2),
  animation: "float 3s ease-in-out infinite",
  filter: "drop-shadow(0 0 15px rgba(7, 255, 114, 0.4))",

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
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="primera página"
      >
        {theme.direction === "rtl" ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="página anterior"
      >
        {theme.direction === "rtl" ? (
          <KeyboardArrowRight />
        ) : (
          <KeyboardArrowLeft />
        )}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="página siguiente"
      >
        {theme.direction === "rtl" ? (
          <KeyboardArrowLeft />
        ) : (
          <KeyboardArrowRight />
        )}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="última página"
      >
        {theme.direction === "rtl" ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}

const TableMyWallet = ({ rows, token, getDataWallet }) => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [searchTerm, setSearchTerm] = React.useState("");
  const theme = useTheme();

  // Obtener icono según tipo de transacción
  const getTransactionIcon = (transactionType) => {
    const icons = {
      1: faPlusCircle, // Depósito
      2: faMoneyBill, // Retiro
      3: faHandshakeAngle, // Transferencia
      4: faMoneyBillTransfer, // Traslado
      9: faMoneyBillTransfer, // Traslado
      5: faCartShopping, // Compra
      default: faHandHolding,
    };
    return icons[transactionType] || icons.default;
  };

  // Obtener texto del tipo de transacción
  const getTransactionTypeText = (transactionType) => {
    const types = {
      1: "Depósito",
      2: "Retiro",
      3: "Transferencia",
      4: "Traslado",
      9: "Traslado",
      5: "Compra",
      default: "Transacción",
    };
    return types[transactionType] || types.default;
  };

  // Obtener texto del estado
  const getStatusText = (status) => {
    const statuses = {
      completed: "Completado",
      pending: "Pendiente",
      rejected: "Rechazado",
      cancelled: "Cancelado",
    };
    return statuses[status] || status;
  };

  // Filtrado de filas basado en el término de búsqueda
  const filteredRows =
    rows &&
    rows.filter((row) => {
      const searchableText = `
      ${row._id} 
      ${row.description} 
      ${getTransactionTypeText(row.transactionType)}
      ${getStatusText(row.status)}
      ${formatter.format(row.amount)}
      ${formatDate3(row.updatedAt)}
    `.toLowerCase();

      return searchableText.includes(searchTerm.toLowerCase());
    });

  // Evitar el salto de diseño cuando se llega a la última página con filas vacías
  const emptyRows =
    page > 0
      ? Math.max(0, (1 + page) * rowsPerPage - (filteredRows?.length || 0))
      : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Exportar a Excel
  const exportToExcel = () => {
    const dataToExport = (filteredRows?.length > 0 ? filteredRows : rows) || [];

    if (dataToExport.length === 0) {
      return;
    }

    const exportData = dataToExport.map((row) => ({
      ID: row._id,
      Tipo: getTransactionTypeText(row.transactionType),
      Descripción: row.description,
      Monto: row.amount,
      Estado: getStatusText(row.status),
      Fecha: formatDate3(row.updatedAt),
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transacciones");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(
      blob,
      `Transacciones_${new Date().toISOString().split("T")[0]}.xlsx`
    );
  };

  const displayedRows = filteredRows || [];

  const ApproveTransaction = async (transaction) => {
    const result = await Swal.fire({
      title: "Confirmar aprobación",
      text: `¿Está seguro de aprobar la transacción "${transaction.description}"?`,
      icon: "question",
      confirmButtonText: "Sí, aprobar",
      confirmButtonColor: theme.palette.success.main,
      showCancelButton: true,
      cancelButtonText: "Cancelar",
      cancelButtonColor: theme.palette.grey[500],
      ...swalConfig,
    });

    if (!result.isConfirmed) return;

    try {
      // Obtener challenge
      const challengeRes = await getChallengeById(
        token,
        transaction.idChallenge
      );

      if (challengeRes.status !== "success") {
        throw new Error(
          challengeRes.message || "Error al consultar el Challenge"
        );
      }

      // Aprobar pago
      const paymentRes = await approveFundingPhasePayment(
        token,
        transaction._id
      );

      if (!paymentRes.status) {
        throw new Error(paymentRes.message || "Error al aprobar pago");
      }

      // Crear cuenta de fase fondeada
      const accountRes = await createAccountChallenge(
        token,
        transaction.idChallenge,
        transaction.idClient,
        challengeRes.data.phase + 1
      );

      if (accountRes.status !== "success") {
        throw new Error(accountRes.message || "Error al asignar la cuenta");
      }

      // Éxito
      await getDataWallet();

      Swal.fire({
        title: "¡Aprobado!",
        text: "Se ha asignado la cuenta de fase fondeada exitosamente",
        icon: "success",
        confirmButtonColor: theme.palette.primary.main,
        timer: 2000,
      });
    } catch (error) {
      console.error("Error in ApproveTransaction:", error);

      Swal.fire({
        title: "Error",
        text: error.message || "Ocurrió un error al procesar la transacción",
        icon: "error",
        confirmButtonColor: theme.palette.primary.main,
      });
    }
  };

  const cancelTrasaction = async (trasaccion) => {
    Swal.fire({
      title: "Confirma",
      text: `Esta apunto de Cancelar la trasaccion de ${trasaccion.description}. ¿Desea continuar con esta acción?`,
      icon: "question",
      confirmButtonText: "Si",
      confirmButtonColor: "red",
      showCancelButton: true,
      cancelButtonText: "No",
      cancelButtonColor: theme.palette.primary.main,
      ...swalConfig,
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await cancelFundingPhasePayment(
          token,
          trasaccion?._id,
          trasaccion?.idClient
        );
        if (res.status) {
          getDataWallet();
          Swal.fire({
            text: "Solicitud de Pago Cancelada con Exito",
            icon: "success",
            showConfirmButton: false,
            timer: 1500,
            width: 300,
          });
        } else {
          Swal.fire({
            text: `Error al cancelar pago "${res.message}"`,
            icon: "error",
            showConfirmButton: false,
            timer: 1500,
            width: 300,
          });
        }
      }
    });
  };

  return (
    <Fade in timeout={800}>
      <TableCard>
        {/* Header de la tabla */}
        <TableHeader>
          <HeaderContent>
            <HeaderLeft>
              <HeaderIcon>
                <FontAwesomeIcon icon={faHistory} />
              </HeaderIcon>
              <HeaderText>
                <TableTitle>Historial de Transacciones</TableTitle>
                <TableSubtitle>
                  {displayedRows.length} transacción(es) encontrada(s)
                </TableSubtitle>
              </HeaderText>
            </HeaderLeft>

            <HeaderActions>
              <SearchField
                label="Buscar transacciones"
                variant="outlined"
                size="small"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FontAwesomeIcon
                        icon={faSearch}
                        style={{ color: "#07ff72", fontSize: "16px" }}
                      />
                    </InputAdornment>
                  ),
                }}
              />

              <Tooltip
                title="Exportar a Excel"
                slotProps={{
                  tooltip: {
                    sx: {
                      bgcolor: "#07ff72",
                      color: "#122034",
                    },
                  },
                }}
              >
                <ExportButton
                  onClick={exportToExcel}
                  disabled={displayedRows.length === 0}
                  startIcon={<FontAwesomeIcon icon={faFileExport} />}
                >
                  Exportar
                </ExportButton>
              </Tooltip>
            </HeaderActions>
          </HeaderContent>
        </TableHeader>

        {/* Contenido de la tabla */}
        {displayedRows.length === 0 ? (
          <EmptyState>
            <EmptyIcon>
              <FontAwesomeIcon icon={faCoins} />
            </EmptyIcon>
            <EmptyTitle>No hay transacciones</EmptyTitle>
            <EmptySubtitle>
              {searchTerm
                ? "No se encontraron transacciones que coincidan con tu búsqueda"
                : "Aún no tienes transacciones registradas en tu billetera"}
            </EmptySubtitle>
          </EmptyState>
        ) : (
          <>
            <StyledTableContainer>
              <StyledTable aria-label="tabla de transacciones">
                <TableHead>
                  <TableRow>
                    <TableHeaderCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <FontAwesomeIcon icon={faHashtag} />
                        ID de Transacción
                      </Box>
                    </TableHeaderCell>
                    <TableHeaderCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <FontAwesomeIcon icon={faInfoCircle} />
                        Detalles
                      </Box>
                    </TableHeaderCell>
                    <TableHeaderCell align="right">
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="flex-end"
                        gap={1}
                      >
                        <FontAwesomeIcon icon={faCoins} />
                        Monto
                      </Box>
                    </TableHeaderCell>
                    <TableHeaderCell align="center">
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        gap={1}
                      >
                        <FontAwesomeIcon icon={faCheckCircle} />
                        Estado
                      </Box>
                    </TableHeaderCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {(rowsPerPage > 0
                    ? displayedRows.slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                    : displayedRows
                  ).map((row, index) => (
                    <Zoom
                      in
                      timeout={600}
                      style={{ transitionDelay: `${index * 50}ms` }}
                      key={row._id}
                    >
                      <TransactionRow>
                        <TableDataCell>
                          <Tooltip
                            title="ID de transacción"
                            slotProps={{
                              tooltip: {
                                sx: {
                                  bgcolor: "#07ff72",
                                  color: "#122034",
                                },
                              },
                            }}
                          >
                            <Typography
                              variant="body2"
                              fontFamily="monospace"
                              fontWeight="600"
                              color="#07ff72"
                              sx={{
                                maxWidth: "150px",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                textShadow: "0 0 8px rgba(7, 255, 114, 0.3)",
                              }}
                            >
                              {row._id}
                            </Typography>
                          </Tooltip>
                        </TableDataCell>

                        <TableDataCell>
                          <Box display="flex" alignItems="center">
                            <TransactionIcon
                              transactionType={row.transactionType}
                            >
                              <FontAwesomeIcon
                                icon={getTransactionIcon(row.transactionType)}
                              />
                            </TransactionIcon>
                            <TransactionDetails>
                              <TransactionDescription>
                                {row.description}
                              </TransactionDescription>
                              <TransactionDate>
                                <FontAwesomeIcon
                                  icon={faCalendarAlt}
                                  style={{
                                    marginRight: "4px",
                                    fontSize: "12px",
                                  }}
                                />
                                {formatDate3(row.updatedAt)}
                              </TransactionDate>
                              {row.idChallenge && row.status === "pending" && (
                                <Box>
                                  <IconButtonApprove
                                    sx={{ m: 1 }}
                                    onClick={() => {
                                      ApproveTransaction(row);
                                    }}
                                    size="small"
                                  >
                                    <TaskAlt fontSize="inherit" />
                                  </IconButtonApprove>

                                  <IconButtonCancel
                                    onClick={() => {
                                      cancelTrasaction(row);
                                    }}
                                    size="small"
                                  >
                                    <HighlightOff fontSize="inherit" />
                                  </IconButtonCancel>
                                </Box>
                              )}
                            </TransactionDetails>
                          </Box>
                        </TableDataCell>

                        <TableDataCell align="right">
                          <TransactionAmount
                            transactionType={row.transactionType}
                          >
                            {row.transactionType === 1 ? (
                              <FontAwesomeIcon icon={faArrowUp} />
                            ) : row.transactionType === 2 ? (
                              <FontAwesomeIcon icon={faArrowDown} />
                            ) : (
                              <FontAwesomeIcon icon={faExchange} />
                            )}
                            {formatter.format(row.amount)}
                          </TransactionAmount>
                        </TableDataCell>

                        <TableDataCell align="center">
                          <StatusChip
                            status={row.status}
                            label={
                              <Box display="flex" alignItems="center" gap={0.5}>
                                <FontAwesomeIcon
                                  icon={
                                    row.status === "completed"
                                      ? faCheckCircle
                                      : row.status === "pending"
                                      ? faClock
                                      : row.status === "rejected"
                                      ? faBan
                                      : faExclamationTriangle
                                  }
                                  style={{ fontSize: "12px" }}
                                />
                                {getStatusText(row.status)}
                              </Box>
                            }
                            size="small"
                          />
                        </TableDataCell>
                      </TransactionRow>
                    </Zoom>
                  ))}

                  {emptyRows > 0 && (
                    <TableRow style={{ height: 73 * emptyRows }}>
                      <TableDataCell colSpan={4} />
                    </TableRow>
                  )}
                </TableBody>
              </StyledTable>
            </StyledTableContainer>

            {/* Paginación */}
            <PaginationContainer>
              <StyledTablePagination
                rowsPerPageOptions={[5, 10, 25, { label: "Todos", value: -1 }]}
                component="div"
                count={displayedRows.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                ActionsComponent={TablePaginationActions}
                labelRowsPerPage="Filas por página:"
                labelDisplayedRows={({ from, to, count }) =>
                  `${from}-${to} de ${count !== -1 ? count : `más de ${to}`}`
                }
              />
            </PaginationContainer>
          </>
        )}
      </TableCard>
    </Fade>
  );
};

export default TableMyWallet;
