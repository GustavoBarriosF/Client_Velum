import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Box,
  Typography,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Card,
  CardContent,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { utils, writeFile } from "xlsx";
import { formatDate3, formatter } from "@/utils/formatDate";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faExchangeAlt, faHistory, faSearch } from "@fortawesome/free-solid-svg-icons";


// Styled Components con nueva paleta de colores
const TableCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "16px",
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

const TableHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderBottom: "1px solid rgba(7, 255, 114, 0.1)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(2),
}));

const TableTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #07ff72, #05cc5b)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.25rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.3))",
}));

const SearchContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const SearchField = styled(TextField)(({ theme }) => ({
  minWidth: "200px",
  height: 45,
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    fontSize: "0.875rem",
    "& fieldset": {
      borderColor: "rgba(7, 255, 114, 0.3)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(7, 255, 114, 0.5)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#07ff72",
      boxShadow: "0 0 0 2px rgba(7, 255, 114, 0.1)",
    },
  },
  "& .MuiInputLabel-root": {
    color: "#ffffff",
    opacity: 0.8,
    "&.Mui-focused": {
      color: "#07ff72",
    },
  },
}));

const ExportButton = styled(IconButton)(({ theme }) => ({
  color: "#07ff72",
  backgroundColor: "rgba(7, 255, 114, 0.1)",
  border: "1px solid rgba(7, 255, 114, 0.3)",
  borderRadius: "10px",
  width: "40px",
  height: "40px",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.2)",
    borderColor: "#07ff72",
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.3)",
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  backgroundColor: "transparent",
  maxHeight: "500px",

  "&::-webkit-scrollbar": {
    width: "8px",
    height: "8px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(18, 32, 52, 0.4)",
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "linear-gradient(180deg, #07ff72, #05cc5b)",
    borderRadius: "4px",
    "&:hover": {
      background: "linear-gradient(180deg, #05cc5b, #07ff72)",
    },
  },
}));

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  "& .MuiTableCell-head": {
    backgroundColor: "rgba(7, 255, 114, 0.1)",
    color: "#07ff72",
    fontWeight: 700,
    fontSize: "0.875rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    borderBottom: "2px solid rgba(7, 255, 114, 0.3)",
    padding: theme.spacing(1.5, 2),
    position: "sticky",
    top: 0,
    zIndex: 10,
    backdropFilter: "blur(10px)",
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "rgba(7, 255, 114, 0.02)",
  },
  "&:nth-of-type(even)": {
    backgroundColor: "rgba(18, 32, 52, 0.3)",
  },
  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.08) !important",
    transform: "scale(1.005)",
    boxShadow: "0 2px 8px rgba(7, 255, 114, 0.15)",
  },
  transition: "all 0.3s ease",
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  borderBottom: "1px solid rgba(7, 255, 114, 0.1)",
  padding: theme.spacing(1, 2),
  fontWeight: 500,
}));

const TicketCell = styled(StyledTableCell)(({ theme }) => ({
  color: "#07ff72",
  fontWeight: 600,
  cursor: "pointer",
  "&:hover": {
    color: "#05cc5b",
    textDecoration: "underline",
  },
}));

const ProfitCell = styled(StyledTableCell)(({ profit }) => ({
  color: profit >= 0 ? "#07ff72" : "#f44336",
  fontWeight: 700,
}));

const StatusChip = styled(Chip)(({ theme, status }) => {
  const statusColors = {
    open: { bg: "rgba(3, 169, 244, 0.2)", color: "#03a9f4" },
    close: { bg: "rgba(158, 158, 158, 0.2)", color: "#9e9e9e" },
  };

  const colors = statusColors[status] || statusColors.close;

  return {
    backgroundColor: colors.bg,
    color: colors.color,
    fontWeight: 600,
    fontSize: "0.75rem",
    textTransform: "uppercase",
    height: "24px",
    borderRadius: "12px",
    border: `1px solid ${colors.color}40`,
    "& .MuiChip-label": {
      padding: "0 8px",
    },
  };
});

const StyledTablePagination = styled(TablePagination)(({ theme }) => ({
  borderTop: "1px solid rgba(7, 255, 114, 0.1)",
  color: "#ffffff",

  "& .MuiTablePagination-toolbar": {
    padding: theme.spacing(1, 2),
  },

  "& .MuiTablePagination-select": {
    color: "#ffffff",
  },

  "& .MuiTablePagination-selectIcon": {
    color: "#07ff72",
  },

  "& .MuiIconButton-root": {
    color: "#07ff72",
    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.1)",
    },
    "&.Mui-disabled": {
      color: "rgba(255, 255, 255, 0.3)",
    },
  },
}));

const EmptyState = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "200px",
  color: "#ffffff",
  opacity: 0.7,
  gap: theme.spacing(2),
}));

const TradeHistoryTable = ({ rows }) => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [search, setSearch] = React.useState("");

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    setPage(0);
  };

  const handleExport = () => {
    const filteredRows = rows.filter((row) =>
      Object.values(row).some((value) =>
        value.toString().toLowerCase().includes(search.toLowerCase())
      )
    );

    const exportData = filteredRows.map((row) => ({
      Ticket: row.ticket,
      "Hora de Inicio": formatDate3(row.openTime),
      "Hora de Cierre":
        row.closeTime === "0001-01-01T00:00:00"
          ? ""
          : formatDate3(row.closeTime),
      Tipo: row.orderType,
      Símbolo: row.symbol,
      Apertura: row.openPrice,
      Cierre: row.closePrice,
      Lotaje: row.lots,
      Profit: row.profit,
      Swap: row.swap,
      Comisión: row.commission,
      Estado: row.status,
    }));

    const worksheet = utils.json_to_sheet(exportData);
    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, worksheet, "Historial de Operaciones");
    writeFile(workbook, "Historial_Operaciones_Trading.xlsx");
  };

  const filteredRows = rows.filter((row) =>
    Object.values(row).some((value) =>
      value.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  const paginatedRows = filteredRows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <TableCard>
      <TableHeader>
        <TableTitle variant="h6">
          <FontAwesomeIcon icon={faHistory} />
          Historial de Operaciones
        </TableTitle>

        <SearchContainer>
          <SearchField
            size="small"
            label="Buscar operaciones"
            variant="outlined"
            value={search}
            onChange={handleSearchChange}
            placeholder="Ticket, símbolo, tipo..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FontAwesomeIcon
                    icon={faSearch}
                    style={{ color: "#07ff72", fontSize: "14px" }}
                  />
                </InputAdornment>
              ),
            }}
          />
          <ExportButton onClick={handleExport} title="Exportar a Excel">
            <FontAwesomeIcon icon={faDownload} style={{ fontSize: "16px" }} />
          </ExportButton>
        </SearchContainer>
      </TableHeader>

      <CardContent sx={{ padding: "0 !important" }}>
        {filteredRows.length > 0 ? (
          <>
            <StyledTableContainer>
              <Table stickyHeader>
                <StyledTableHead>
                  <TableRow>
                    <TableCell>Ticket</TableCell>
                    <TableCell>Inicio</TableCell>
                    <TableCell>Cierre</TableCell>
                    <TableCell>Tipo</TableCell>
                    <TableCell>Símbolo</TableCell>
                    <TableCell>Apertura</TableCell>
                    <TableCell>Cierre</TableCell>
                    <TableCell>Lotaje</TableCell>
                    <TableCell>Profit</TableCell>
                    <TableCell>Swap</TableCell>
                    <TableCell>Comisión</TableCell>
                    <TableCell>Estado</TableCell>
                  </TableRow>
                </StyledTableHead>
                <TableBody>
                  {paginatedRows.map((row, index) => (
                    <StyledTableRow key={`${row.ticket}-${index}`}>
                      <TicketCell>{row.ticket}</TicketCell>
                      <StyledTableCell>
                        {formatDate3(row.openTime)}
                      </StyledTableCell>
                      <StyledTableCell>
                        {row.closeTime === "0001-01-01T00:00:00"
                          ? "-"
                          : formatDate3(row.closeTime)}
                      </StyledTableCell>
                      <StyledTableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <FontAwesomeIcon
                            icon={faExchangeAlt}
                            style={{ color: "#07ff72", fontSize: "12px" }}
                          />
                          {row.orderType}
                        </Box>
                      </StyledTableCell>
                      <StyledTableCell
                        sx={{ fontWeight: 600, color: "#07ff72" }}
                      >
                        {row.symbol}
                      </StyledTableCell>
                      <StyledTableCell>{row.openPrice}</StyledTableCell>
                      <StyledTableCell>{row.closePrice || "-"}</StyledTableCell>
                      <StyledTableCell>{row.lots}</StyledTableCell>
                      <ProfitCell profit={row.profit}>
                        {formatter.format(row.profit)}
                      </ProfitCell>
                      <StyledTableCell
                        sx={{ color: row.swap >= 0 ? "#07ff72" : "#f44336" }}
                      >
                        ${row.swap}
                      </StyledTableCell>
                      <StyledTableCell sx={{ color: "#07ff72" }}>
                        ${row.commission}
                      </StyledTableCell>
                      <StyledTableCell>
                        <StatusChip
                          status={row.status}
                          label={row.status}
                          size="small"
                        />
                      </StyledTableCell>
                    </StyledTableRow>
                  ))}
                </TableBody>
              </Table>
            </StyledTableContainer>

            <StyledTablePagination
              rowsPerPageOptions={[5, 10, 25, 50]}
              component="div"
              count={filteredRows.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              labelRowsPerPage="Filas por página:"
              labelDisplayedRows={({ from, to, count }) =>
                `${from}-${to} de ${count !== -1 ? count : `más de ${to}`}`
              }
            />
          </>
        ) : (
          <EmptyState>
            <FontAwesomeIcon
              icon={faHistory}
              style={{ fontSize: "48px", color: "#07ff72", opacity: 0.5 }}
            />
            <Typography variant="h6">
              {search ? "No se encontraron operaciones" : "Sin operaciones"}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              {search
                ? "Intenta ajustar tu búsqueda"
                : "Las operaciones aparecerán aquí cuando empieces a operar"}
            </Typography>
          </EmptyState>
        )}
      </CardContent>
    </TableCard>
  );
};

export default TradeHistoryTable;
