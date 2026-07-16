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
  Checkbox,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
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
import BlankCard from "@/app/components/shared/BlankCard";
import { useEffect, useState } from "react";
import { formatDateWithTimezone, formatter } from "@/utils/formatDate";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope as faMailbox,
  faSearch,
  faDownload,
  faWallet,
  faFilter,
  faCoins,
  faUsers,
  faCalendarAlt,
  faCheckCircle,
  faTimes,
  faExclamationTriangle,
  faPercentage,
  faFileExcel,
  faHandHoldingDollar,
  faDollarSign,
  faChartLine,
  faEye,
  faStarOfLife as faSparkles,
} from "@fortawesome/free-solid-svg-icons";
import { withdrawalCommissionsController } from "@/controllers/referents.controller";
import { useClient } from "@/hooks/useClient";
import Cookies from "js-cookie";
import Swal from "sweetalert2";

// Paleta Veltrix Funding
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark Veltrix Funding - RESPONSIVE
const TableCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.96) 0%, 
    rgba(38, 38, 39, 0.97) 100%)`,
  backdropFilter: "blur(20px)",
  border: `1px solid rgba(7, 255, 114, 0.25)`,
  borderRadius: "20px",
  overflow: "hidden",
  position: "relative",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.6),
    0 4px 16px rgba(7, 255, 114, 0.18),
    inset 0 1px 0 rgba(7, 255, 114, 0.18)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, 
      ${SECONDARY} 0%, 
      ${PRIMARY} 50%, 
      ${SECONDARY} 100%)`,
    borderRadius: "20px 20px 0 0",
  },
}));

const TableHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(3),
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.12) 0%, 
    rgba(18, 32, 52, 0.95) 100%)`,
  borderBottom: `1px solid rgba(7, 255, 114, 0.3)`,

  [theme.breakpoints.down("lg")]: {
    padding: theme.spacing(2.5),
    flexDirection: "column",
    gap: theme.spacing(2),
    alignItems: "stretch",
  },

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2),
    gap: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.5),
    gap: theme.spacing(1),
  },
}));

const SearchContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  flex: 1,

  [theme.breakpoints.down("lg")]: {
    flexDirection: "row",
    alignItems: "stretch",
    flex: "none",
    width: "100%",
  },

  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    gap: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  minWidth: "250px",
  height: 45,
  "& .MuiOutlinedInput-root": {
    color: LIGHT,
    backgroundColor: "rgba(18, 32, 52, 0.9)",
    border: `1px solid rgba(7, 255, 114, 0.25)`,
    borderRadius: "12px",
    transition: "all 0.3s ease",
    fontSize: "0.875rem",

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      backgroundColor: "rgba(18, 32, 52, 0.95)",
      borderColor: "rgba(7, 255, 114, 0.6)",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(7, 255, 114, 0.25)",

      [theme.breakpoints.down("sm")]: {
        transform: "none",
      },
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(18, 32, 52, 0.98)",
      borderColor: SECONDARY,
      boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.35)",
    },
  },

  "& .MuiInputLabel-root": {
    color: LIGHT,
    opacity: 0.8,
    fontSize: "0.875rem",

    "&.Mui-focused": {
      color: SECONDARY,
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.8rem",
    },
  },

  [theme.breakpoints.down("lg")]: {
    minWidth: "200px",
  },

  [theme.breakpoints.down("md")]: {
    minWidth: "100%",
  },

  [theme.breakpoints.down("sm")]: {
    "& .MuiOutlinedInput-root": {
      fontSize: "0.8rem",
      borderRadius: "10px",
    },
  },
}));

const ActionsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  background: "rgba(18, 32, 52, 0.95)",
  padding: theme.spacing(1.5, 2),
  borderRadius: "12px",
  border: `1px solid rgba(7, 255, 114, 0.3)`,
  flexWrap: "wrap",

  [theme.breakpoints.down("lg")]: {
    width: "100%",
    justifyContent: "space-between",
  },

  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: theme.spacing(1),
    padding: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
    borderRadius: "10px",
  },
}));

const TotalDisplay = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${SECONDARY}, ${LIGHT})`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "1.25rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  whiteSpace: "nowrap",

  [theme.breakpoints.down("lg")]: {
    fontSize: "1.15rem",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "1.1rem",
    justifyContent: "center",
    whiteSpace: "normal",
    textAlign: "center",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "1rem",
  },
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: `linear-gradient(135deg, ${SECONDARY} 0%, ${LIGHT} 100%)`,
        color: PRIMARY,
        hoverBg: `linear-gradient(135deg, ${LIGHT} 0%, ${SECONDARY} 100%)`,
        shadow: "0 4px 15px rgba(7, 255, 114, 0.45)",
      },
      secondary: {
        bg: "rgba(18, 32, 52, 0.9)",
        color: SECONDARY,
        border: `1px solid rgba(7, 255, 114, 0.5)`,
        hoverBg: "rgba(18, 32, 52, 1)",
        shadow: "0 4px 15px rgba(0, 0, 0, 0.6)",
      },
      disabled: {
        bg: "rgba(158, 158, 158, 0.2)",
        color: "rgba(247, 247, 247, 0.5)",
        border: "1px solid rgba(158, 158, 158, 0.3)",
        hoverBg: "rgba(158, 158, 158, 0.2)",
        shadow: "none",
      },
    };

    const style = variants[buttonVariant];

    return {
      background: style.bg,
      color: style.color,
      border: style.border || "none",
      fontWeight: 600,
      fontSize: "0.875rem",
      textTransform: "none",
      borderRadius: "10px",
      padding: theme.spacing(1, 2),
      minHeight: "40px",
      minWidth: "120px",
      boxShadow: style.shadow,
      transition: "all 0.3s ease",

      "&:hover": {
        background: style.hoverBg,
        transform: buttonVariant !== "disabled" ? "translateY(-2px)" : "none",
        boxShadow:
          buttonVariant !== "disabled"
            ? buttonVariant === "primary"
              ? "0 6px 20px rgba(7, 255, 114, 0.55)"
              : "0 6px 20px rgba(0, 0, 0, 0.8)"
            : style.shadow,

        [theme.breakpoints.down("sm")]: {
          transform: "none",
        },
      },

      "&:active": {
        transform: buttonVariant !== "disabled" ? "translateY(0)" : "none",
      },

      "&:disabled": {
        background: "rgba(158, 158, 158, 0.2)",
        color: "rgba(247, 247, 247, 0.5)",
        boxShadow: "none",
        transform: "none",
      },

      [theme.breakpoints.down("lg")]: {
        fontSize: "0.8rem",
        minWidth: "100px",
        minHeight: "38px",
      },

      [theme.breakpoints.down("md")]: {
        minWidth: "100%",
        fontSize: "0.8rem",
      },

      [theme.breakpoints.down("sm")]: {
        fontSize: "0.75rem",
        minHeight: "36px",
        borderRadius: "8px",
      },
    };
  }
);

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  "&::-webkit-scrollbar": {
    width: "8px",
    height: "8px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(18, 32, 52, 0.5)",
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: `linear-gradient(180deg, ${SECONDARY}, ${PRIMARY})`,
    borderRadius: "4px",
    "&:hover": {
      background: `linear-gradient(180deg, ${PRIMARY}, ${SECONDARY})`,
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
      rgba(7, 255, 114, 0.08) 0%, 
      rgba(18, 32, 52, 0.95) 100%)`,
  },

  "& .MuiTableCell-head": {
    color: SECONDARY,
    fontWeight: 700,
    fontSize: "0.875rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    borderBottom: `1px solid rgba(7, 255, 114, 0.3)`,
    padding: theme.spacing(1.5, 2),
    verticalAlign: "middle",
    whiteSpace: "nowrap",

    [theme.breakpoints.down("md")]: {
      fontSize: "0.8rem",
      padding: theme.spacing(1.25, 1.5),
      letterSpacing: "0.25px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.75rem",
      padding: theme.spacing(1, 1),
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
    color: LIGHT,
    borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
    padding: theme.spacing(1, 2),
    verticalAlign: "middle",
    fontSize: "0.875rem",

    [theme.breakpoints.down("md")]: {
      padding: theme.spacing(0.75, 1.5),
      fontSize: "0.8rem",
    },

    [theme.breakpoints.down("sm")]: {
      padding: theme.spacing(0.5, 1),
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

const ClientInfo = styled(Stack)(({ theme }) => ({
  gap: theme.spacing(0.5),
  maxWidth: "200px",

  [theme.breakpoints.down("md")]: {
    maxWidth: "150px",
    gap: theme.spacing(0.25),
  },

  [theme.breakpoints.down("sm")]: {
    maxWidth: "120px",
  },
}));

const ClientName = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 600,
  fontSize: "0.875rem",
  lineHeight: 1.2,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.8rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.75rem",
  },
}));

const ClientEmail = styled(Stack)(({ theme }) => ({
  direction: "row",
  spacing: 0.5,
  alignItems: "center",
}));

const EmailText = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.75rem",
  opacity: 0.8,
  lineHeight: 1.2,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.7rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.65rem",
  },
}));

const StyledChip = styled(Chip)(({ theme, chipVariant = "default" }) => {
  const variants = {
    success: {
      bg: "rgba(7, 255, 114, 0.2)",
      color: SECONDARY,
      border: "rgba(7, 255, 114, 0.5)",
    },
    error: {
      bg: "rgba(244, 67, 54, 0.2)",
      color: "#f44336",
      border: "rgba(244, 67, 54, 0.4)",
    },
    warning: {
      bg: "rgba(255, 152, 0, 0.2)",
      color: "#ff9800",
      border: "rgba(255, 152, 0, 0.4)",
    },
    liquidated: {
      bg: "rgba(7, 255, 114, 0.2)",
      color: SECONDARY,
      border: "rgba(7, 255, 114, 0.5)",
    },
    available: {
      bg: "rgba(7, 255, 114, 0.2)",
      color: SECONDARY,
      border: "rgba(7, 255, 114, 0.5)",
    },
    pending: {
      bg: "rgba(3, 169, 244, 0.2)",
      color: "#03a9f4",
      border: "rgba(3, 169, 244, 0.4)",
    },
  };

  const colors = variants[chipVariant] || variants.success;

  return {
    backgroundColor: colors.bg,
    color: colors.color,
    border: `1px solid ${colors.border}`,
    fontWeight: 600,
    fontSize: "0.75rem",
    height: "24px",
    textTransform: "uppercase",
    borderRadius: "12px",
    transition: "all 0.3s ease",

    "&:hover": {
      backgroundColor: colors.bg.replace("0.2", "0.3"),
      transform: "translateY(-1px)",
      boxShadow: `0 2px 8px ${colors.border}`,

      [theme.breakpoints.down("sm")]: {
        transform: "none",
      },
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "0.7rem",
      height: "22px",
      borderRadius: "10px",
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.65rem",
      height: "20px",
      borderRadius: "8px",
    },
  };
});

const AmountText = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 600,
  fontSize: "1rem",
  lineHeight: 1.2,
  whiteSpace: "nowrap",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.9rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.8rem",
  },
}));

const StyledCheckbox = styled(Checkbox)(({ theme }) => ({
  color: "rgba(7, 255, 114, 0.5)",
  "&.Mui-checked": {
    color: SECONDARY,
  },
  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.12)",
  },
}));

// Configuración personalizada para SweetAlert2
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
          sx={{ color: SECONDARY }}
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
          sx={{ color: SECONDARY }}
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
          sx={{ color: SECONDARY }}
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
          sx={{ color: SECONDARY }}
        >
          {theme.direction === "rtl" ? <FirstPageIcon /> : <LastPageIcon />}
        </IconButton>
      </Tooltip>
    </Box>
  );
}

const TableCommission = ({ data = [], available, callback, codReferente }) => {
  const { client, loading, error } = useClient();
  const token = Cookies.get("token");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [rows, setRows] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [totalComision, setTotalComision] = useState(0);

  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleCheckboxClick = (rowId, amount) => {
    if (selectedRows.includes(rowId)) {
      setTotalComision(totalComision - amount);
      setSelectedRows(selectedRows.filter((id) => id !== rowId));
    } else {
      setTotalComision(totalComision + amount);
      setSelectedRows([...selectedRows, rowId]);
    }
  };

  const handleFilterChange = (event) => {
    setFilterText(event.target.value.toLowerCase());
  };

  const filteredRows = rows.filter((row) =>
    Object.values(row).join(" ").toLowerCase().includes(filterText)
  );

  const handleDownloadCSV = () => {
    const csvRows = [];
    const headers = [
      "Fecha",
      "Cliente",
      "Email",
      "Cupon",
      "Compra",
      "Comision",
      "Status",
    ];
    csvRows.push(headers.join(","));

    filteredRows.forEach((row) => {
      const rowData = [
        formatDateWithTimezone(row.createdAt),
        `${row.client.name} ${row.client.apellido}`,
        row.client.email,
        row.usedCupon ? "SI" : "NO",
        formatter.format(row.valor),
        formatter.format(row.comision),
        row.state,
      ];
      csvRows.push(rowData.join(","));
    });

    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "comisiones.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleWithdrawalCommissions = async () => {
    if (available < 5) {
      Swal.fire({
        ...swalConfig,
        text: "No existe disponible suficiente para su solicitud.",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    if (totalComision < 5) {
      Swal.fire({
        ...swalConfig,
        text: "No existe disponible suficiente para su solicitud.",
        icon: "error",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    const result = await withdrawalCommissionsController(
      {
        idClient: client._id,
        amount: totalComision,
        transaccionesReferidos: selectedRows,
        codReferente: codReferente,
      },
      token
    );

    if (result.status) {
      callback();
      setTotalComision(0);
      setSelectedRows([]);
      Swal.fire({
        ...swalConfig,
        title: "Solicitud Exitosa.",
        icon: "success",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  useEffect(() => {
    if (data.length > 0) {
      setRows(
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      );
    }
  }, [data]);

  return (
    <Fade in timeout={800}>
      <TableCard>
        {/* Header con filtros y acciones */}
        <TableHeader>
          <SearchContainer>
            <StyledTextField
              label="Buscar comisiones"
              variant="outlined"
              value={filterText}
              onChange={handleFilterChange}
              size="small"
              InputProps={{
                startAdornment: (
                  <Box sx={{ mr: 1, color: SECONDARY }}>
                    <FontAwesomeIcon
                      icon={faSearch}
                      style={{ fontSize: "16px" }}
                    />
                  </Box>
                ),
              }}
            />
          </SearchContainer>

          <ActionsContainer>
            <TotalDisplay>
              <FontAwesomeIcon icon={faCoins} style={{ fontSize: "20px" }} />
              {formatter.format(totalComision)}
            </TotalDisplay>

            <ActionButton
              variant={totalComision < 5 ? "disabled" : "primary"}
              onClick={handleWithdrawalCommissions}
              disabled={totalComision < 5}
              startIcon={
                <FontAwesomeIcon
                  icon={faHandHoldingDollar}
                  style={{ fontSize: "14px" }}
                />
              }
            >
              Solicitar Retiro
            </ActionButton>

            <Tooltip
              title="Descargar CSV"
              slotProps={{
                tooltip: {
                  sx: {
                    bgcolor: "#07ff72",
                    color: "#122034",
                  },
                },
              }}
            >
              <ActionButton
                variant="secondary"
                onClick={handleDownloadCSV}
                startIcon={
                  <FontAwesomeIcon
                    icon={faFileExcel}
                    style={{ fontSize: "14px" }}
                  />
                }
              >
                Exportar
              </ActionButton>
            </Tooltip>
          </ActionsContainer>
        </TableHeader>

        {/* Tabla */}
        <StyledTableContainer>
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <FontAwesomeIcon
                    icon={faCheckCircle}
                    style={{ fontSize: "16px", opacity: 0.7 }}
                  />
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <FontAwesomeIcon
                      icon={faCalendarAlt}
                      style={{ fontSize: "14px" }}
                    />
                    Fecha
                  </Box>
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <FontAwesomeIcon
                      icon={faUsers}
                      style={{ fontSize: "14px" }}
                    />
                    Cliente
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
                      icon={faSparkles}
                      style={{ fontSize: "14px" }}
                    />
                    Cupón
                  </Box>
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <FontAwesomeIcon
                      icon={faDollarSign}
                      style={{ fontSize: "14px" }}
                    />
                    Compra
                  </Box>
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <FontAwesomeIcon
                      icon={faPercentage}
                      style={{ fontSize: "14px" }}
                    />
                    Comisión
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
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRows.length > 0 &&
                (rowsPerPage > 0
                  ? filteredRows.slice(
                      page * rowsPerPage,
                      page * rowsPerPage + rowsPerPage
                    )
                  : filteredRows
                ).map((row, index) => (
                  <Slide
                    key={row._id}
                    in
                    direction="right"
                    timeout={400}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <TableRow>
                      <TableCell padding="checkbox">
                        {row.state === "disponible" && (
                          <StyledCheckbox
                            checked={selectedRows.includes(row._id)}
                            onChange={() =>
                              handleCheckboxClick(row._id, row.comision)
                            }
                          />
                        )}
                      </TableCell>
                      <TableCell>
                        <Typography
                          variant="subtitle2"
                          sx={{
                            color: LIGHT,
                            fontSize: "0.875rem",
                            lineHeight: 1.2,
                          }}
                        >
                          {formatDateWithTimezone(row.createdAt)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <ClientInfo spacing={0.5}>
                          <ClientName>
                            {`${row.client.name} ${row.client.apellido}`}
                          </ClientName>
                          <ClientEmail
                            direction="row"
                            spacing={0.5}
                            alignItems="center"
                          >
                            <FontAwesomeIcon
                              icon={faMailbox}
                              style={{ fontSize: "12px", color: SECONDARY }}
                            />
                            <EmailText>{row.client.email}</EmailText>
                          </ClientEmail>
                        </ClientInfo>
                      </TableCell>
                      <TableCell align="center">
                        <StyledChip
                          chipVariant={row.usedCupon ? "success" : "error"}
                          size="small"
                          label={row.usedCupon ? "Sí" : "No"}
                          icon={
                            <FontAwesomeIcon
                              icon={row.usedCupon ? faCheckCircle : faTimes}
                              style={{ fontSize: "12px" }}
                            />
                          }
                        />
                      </TableCell>
                      <TableCell>
                        <AmountText>{formatter.format(row.valor)}</AmountText>
                      </TableCell>
                      <TableCell>
                        <AmountText sx={{ color: SECONDARY }}>
                          {formatter.format(row.comision)}
                        </AmountText>
                      </TableCell>
                      <TableCell>
                        <StyledChip
                          chipVariant={
                            row.state === "liquidado"
                              ? "liquidated"
                              : row.state === "disponible"
                              ? "available"
                              : "pending"
                          }
                          size="small"
                          label={row.state.toUpperCase()}
                          icon={
                            <FontAwesomeIcon
                              icon={
                                row.state === "liquidado"
                                  ? faCheckCircle
                                  : row.state === "disponible"
                                  ? faWallet
                                  : faExclamationTriangle
                              }
                              style={{ fontSize: "12px" }}
                            />
                          }
                        />
                      </TableCell>
                    </TableRow>
                  </Slide>
                ))}

              {emptyRows > 0 && (
                <TableRow style={{ height: 53 * emptyRows }}>
                  <TableCell colSpan={7} />
                </TableRow>
              )}

              {filteredRows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                    <Box
                      display="flex"
                      flexDirection="column"
                      alignItems="center"
                      gap={2}
                    >
                      <FontAwesomeIcon
                        icon={faEye}
                        style={{
                          fontSize: "48px",
                          color: SECONDARY,
                          opacity: 0.6,
                        }}
                      />
                      <Typography
                        variant="h6"
                        sx={{ color: LIGHT, opacity: 0.8 }}
                      >
                        No se encontraron comisiones
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: LIGHT, opacity: 0.6 }}
                      >
                        Intenta ajustar los filtros de búsqueda
                      </Typography>
                    </Box>
                  </TableCell>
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
                  colSpan={7}
                  count={filteredRows.length}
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
                      rgba(7, 255, 114, 0.05) 0%, 
                      rgba(18, 32, 52, 0.95) 100%)`,
                    borderTop: `1px solid rgba(7, 255, 114, 0.3)`,
                    "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
                      {
                        color: LIGHT,
                        fontSize: "0.875rem",

                        "@media (max-width: 768px)": {
                          fontSize: "0.8rem",
                        },

                        "@media (max-width: 480px)": {
                          fontSize: "0.75rem",
                        },
                      },
                    "& .MuiTablePagination-select": {
                      color: SECONDARY,
                      backgroundColor: "rgba(18, 32, 52, 0.95)",
                      borderRadius: "6px",

                      "@media (max-width: 480px)": {
                        fontSize: "0.75rem",
                      },
                    },
                    "& .MuiTablePagination-actions": {
                      "& .MuiIconButton-root": {
                        color: SECONDARY,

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
  );
};

export default TableCommission;
