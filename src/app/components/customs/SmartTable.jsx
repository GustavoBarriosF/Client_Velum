"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Box,
  Card,
  CardHeader,
  CardContent,
  Toolbar,
  Stack,
  Button,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  Checkbox,
  ListItemIcon,
  ListItemText,
  Divider,
  TextField,
  Select,
  FormControl,
  InputLabel,
  OutlinedInput,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Pagination,
  Typography,
  Chip,
  Avatar,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import GridOnIcon from "@mui/icons-material/GridOn";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import ImageIcon from "@mui/icons-material/Image";

/**
 * Props:
 * - columns: [{
 *     field,
 *     headerName,
 *     width,
 *     visible,
 *     align, // 'left', 'center', 'right' (default: 'left')
 *     type, // 'image', 'currency', 'percentage', 'leverage', 'number', 'date'
 *
 *     // Para type: 'image'
 *     imageShape, // 'circular' o 'square'
 *     imageSize, // tamaño en px (default: 40)
 *
 *     // Para type: 'currency'
 *     currency, // 'USD', 'EUR', etc. (default: 'USD')
 *     decimals, // número de decimales (default: 2)
 *     locale, // 'en-US', 'es-ES', etc. (default: 'en-US')
 *
 *     // Para type: 'percentage'
 *     decimals, // número de decimales (default: 2)
 *
 *     // Para type: 'leverage'
 *     ratio, // primer número del ratio (default: 1)
 *
 *     // Para type: 'number'
 *     decimals, // número de decimales (default: 2)
 *     locale, // para separadores de miles
 *
 *     // Para type: 'date'
 *     dateFormat, // objeto de opciones para Intl.DateTimeFormat
 *     locale, // 'es-ES', etc.
 *
 *     // Formato personalizado
 *     format, // función (value) => formattedValue
 *
 *     renderCell? // función (value, row) => ReactNode (anula format)
 *   }]
 * - rows: array
 * - initialPageSize: number
 * - pageSizeOptions: number[]
 * - enableSearch, enableSorting, enableColumnFilters: bool
 * - enableSelection: bool
 * - selectable: bool
 * - showSelectionToggle: bool
 * - getRowId: fn(row, index) -> id estable
 * - onSelectionChange: fn(selectedIdsArray, selectedRowsArray)
 * - bulkActions: [{ label, icon, onClick: (idsArray, rowsArray) => void }]
 * - exportSelectedOnlyWhenActive: bool
 */
export default function SmartTable({
  title = "Registros",
  columns = [],
  rows = [],
  initialPageSize = 10,
  pageSizeOptions = [10, 25, 50, 100],
  enableSearch = true,
  enableSorting = true,
  enableColumnFilters = true,

  enableSelection = false,
  selectable = false,
  showSelectionToggle = true,
  getRowId = (row, idx) => (row && (row.id ?? row._id)) ?? idx,
  onSelectionChange,
  bulkActions = [],
  exportSelectedOnlyWhenActive = true,
}) {
  const theme = useTheme();

  /* ================== columnas visibles ================== */
  const [visibleCols, setVisibleCols] = useState(
    () =>
      new Set(columns.filter((c) => c.visible !== false).map((c) => c.field))
  );
  useEffect(() => {
    setVisibleCols(
      new Set(columns.filter((c) => c.visible !== false).map((c) => c.field))
    );
  }, [columns]);

  /* ========== filtros / orden / paginación ========== */
  const [globalSearch, setGlobalSearch] = useState("");
  const [colFilters, setColFilters] = useState({});
  const [sort, setSort] = useState({ field: null, dir: "asc" });
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [page, setPage] = useState(1);

  /* ========== ver / ocultar columnas ========== */
  const [anchorCols, setAnchorCols] = useState(null);
  const openCols = Boolean(anchorCols);

  const visibleColumns = useMemo(
    () => columns.filter((c) => visibleCols.has(c.field)),
    [columns, visibleCols]
  );

  /* ================== selección ================== */
  const [selectionActive, setSelectionActive] = useState(
    enableSelection ? !!selectable : false
  );
  const [selected, setSelected] = useState(() => new Set());

  useEffect(() => {
    if (!enableSelection) {
      setSelectionActive(false);
      if (selected.size) {
        setSelected(new Set());
        if (onSelectionChange) onSelectionChange([], []);
      }
    }
  }, [enableSelection]);

  const notifySelection = (selSet) => {
    if (!onSelectionChange) return;
    const idsArr = Array.from(selSet);
    const rowsMap = new Map(rows.map((r, i) => [getRowId(r, i), r]));
    const selRows = idsArr.map((id) => rowsMap.get(id)).filter(Boolean);
    onSelectionChange(idsArr, selRows);
  };

  useEffect(() => {
    if (!selectionActive && selected.size) {
      setSelected(new Set());
      if (onSelectionChange) onSelectionChange([], []);
    }
  }, [selectionActive]);

  /* ========== datos filtrados / ordenados ========== */
  const filteredRows = useMemo(() => {
    let data = [...rows];

    if (enableSearch && globalSearch.trim()) {
      const needle = normalize(globalSearch);
      data = data.filter((row) =>
        visibleColumns.some((col) =>
          normalize(String(row[col.field] ?? "")).includes(needle)
        )
      );
    }

    if (enableColumnFilters) {
      Object.entries(colFilters).forEach(([field, value]) => {
        if (!value) return;
        const n = normalize(String(value));
        data = data.filter((row) =>
          normalize(String(row[field] ?? "")).includes(n)
        );
      });
    }

    if (enableSorting && sort.field) {
      const { field, dir } = sort;
      data.sort((a, b) => {
        const va = a?.[field];
        const vb = b?.[field];
        if (va == null && vb == null) return 0;
        if (va == null) return dir === "asc" ? -1 : 1;
        if (vb == null) return dir === "asc" ? 1 : -1;
        if (typeof va === "number" && typeof vb === "number") {
          return dir === "asc" ? va - vb : vb - va;
        }
        const A = String(va).localeCompare(String(vb), undefined, {
          numeric: true,
          sensitivity: "base",
        });
        return dir === "asc" ? A : -A;
      });
    }

    return data;
  }, [
    rows,
    visibleColumns,
    enableSearch,
    globalSearch,
    enableColumnFilters,
    colFilters,
    enableSorting,
    sort,
  ]);

  /* ================== paginación ================== */
  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages, page]);
  const pageRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, page, pageSize]);

  const pageIds = useMemo(
    () => pageRows.map((r, i) => getRowId(r, (page - 1) * pageSize + i)),
    [pageRows, page, pageSize, getRowId]
  );
  const allPageSelected =
    enableSelection &&
    selectionActive &&
    pageIds.length > 0 &&
    pageIds.every((id) => selected.has(id));
  const somePageSelected =
    enableSelection &&
    selectionActive &&
    pageIds.some((id) => selected.has(id)) &&
    !allPageSelected;

  /* ================== handlers ================== */
  const toggleSort = (field) => {
    if (!enableSorting) return;
    setPage(1);
    setSort((s) => {
      if (s.field !== field) return { field, dir: "asc" };
      if (s.dir === "asc") return { field, dir: "desc" };
      return { field: null, dir: "asc" };
    });
  };

  const handleCopy = async () => {
    const rowsForExport = getRowsForExport(
      filteredRows,
      selected,
      selectionActive && enableSelection,
      exportSelectedOnlyWhenActive,
      getRowId
    );
    const csv = toDelimited(visibleColumns, rowsForExport, ",");
    try {
      await navigator.clipboard.writeText(csv);
      alert("Datos copiados.");
    } catch {
      alert("No se pudo copiar al portapapeles.");
    }
  };

  const handleExportCSV = () => {
    const rowsForExport = getRowsForExport(
      filteredRows,
      selected,
      selectionActive && enableSelection,
      exportSelectedOnlyWhenActive,
      getRowId
    );
    const csv = toDelimited(visibleColumns, rowsForExport, ",");
    downloadText(csv, "export.csv", "text/csv;charset=utf-8;");
  };

  const handleExportExcel = async () => {
    const rowsForExport = getRowsForExport(
      filteredRows,
      selected,
      selectionActive && enableSelection,
      exportSelectedOnlyWhenActive,
      getRowId
    );
    try {
      const XLSX = (await import("xlsx")).default || (await import("xlsx"));
      const aoa = [
        visibleColumns.map((c) => c.headerName || c.field),
        ...rowsForExport.map((r) =>
          visibleColumns.map((c) => r?.[c.field] ?? "")
        ),
      ];
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Datos");
      const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const blob = new Blob([wbout], { type: "application/octet-stream" });
      downloadBlob(blob, "export.xlsx");
    } catch {
      const html = toHTMLTable(visibleColumns, rowsForExport);
      downloadText(html, "export.xls", "application/vnd.ms-excel");
    }
  };

  const handleToggleColumn = (field) => {
    setVisibleCols((prev) => {
      const copy = new Set(prev);
      if (copy.has(field)) copy.delete(field);
      else copy.add(field);
      return copy;
    });
  };

  const resetFilters = () => {
    setGlobalSearch("");
    setColFilters({});
    setSort({ field: null, dir: "asc" });
    setPage(1);
  };

  const toggleSelectAllPage = (checked) => {
    if (!enableSelection || !selectionActive) return;
    setSelected((prev) => {
      const copy = new Set(prev);
      if (checked) pageIds.forEach((id) => copy.add(id));
      else pageIds.forEach((id) => copy.delete(id));
      notifySelection(copy);
      return copy;
    });
  };

  const toggleRow = (row, idx) => () => {
    if (!enableSelection || !selectionActive) return;
    const id = getRowId(row, idx);
    setSelected((prev) => {
      const copy = new Set(prev);
      if (copy.has(id)) copy.delete(id);
      else copy.add(id);
      notifySelection(copy);
      return copy;
    });
  };

  const clearSelection = () => {
    setSelected(new Set());
    notifySelection(new Set());
  };

  /* ================== UI ================== */
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        mt: 3,
      }}
    >
      <CardHeader
        title={title}
        sx={{ "& .MuiCardHeader-title": { fontWeight: 700 } }}
      />
      <CardContent sx={{ pt: 0 }}>
        <Toolbar disableGutters sx={{ mb: 1, gap: 1, flexWrap: "wrap" }}>
          <FormControl size="small" sx={{ minWidth: 170 }}>
            <InputLabel>Mostrar registros</InputLabel>
            <Select
              label="Mostrar registros"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              input={<OutlinedInput label="Mostrar registros" />}
            >
              {pageSizeOptions.map((opt) => (
                <MenuItem key={opt} value={opt}>
                  {opt}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {enableSearch && (
            <TextField
              size="small"
              label="Buscar"
              value={globalSearch}
              onChange={(e) => {
                setGlobalSearch(e.target.value);
                setPage(1);
              }}
              sx={{ minWidth: 240 }}
              InputProps={{ endAdornment: <FilterAltIcon fontSize="small" /> }}
            />
          )}

          <Box sx={{ flexGrow: 1 }} />

          {enableSelection && showSelectionToggle && (
            <Tooltip
              title={
                selectionActive ? "Desactivar selección" : "Activar selección"
              }
              slotProps={{
                tooltip: {
                  sx: {
                    bgcolor: "#07ff72",
                    color: "#122034",
                  },
                },
              }}
            >
              <Button
                variant={selectionActive ? "contained" : "outlined"}
                size="small"
                startIcon={
                  selectionActive ? (
                    <CheckBoxIcon />
                  ) : (
                    <CheckBoxOutlineBlankIcon />
                  )
                }
                onClick={() => setSelectionActive((v) => !v)}
                sx={{
                  bgcolor: selectionActive
                    ? theme.palette.secondary.main
                    : undefined,
                  color: selectionActive
                    ? theme.palette.common.white
                    : undefined,
                  "&:hover": selectionActive
                    ? { bgcolor: theme.palette.secondary.dark }
                    : undefined,
                }}
              >
                Seleccionar
              </Button>
            </Tooltip>
          )}

          <Tooltip
            title="Copiar"
            slotProps={{
              tooltip: {
                sx: {
                  bgcolor: "#07ff72",
                  color: "#122034",
                },
              },
            }}
          >
            <IconButton onClick={handleCopy}>
              <ContentCopyIcon />
            </IconButton>
          </Tooltip>
          <Tooltip
            title="Exportar CSV"
            slotProps={{
              tooltip: {
                sx: {
                  bgcolor: "#07ff72",
                  color: "#122034",
                },
              },
            }}
          >
            <IconButton onClick={handleExportCSV}>
              <FileDownloadIcon />
            </IconButton>
          </Tooltip>
          <Tooltip
            title="Exportar Excel"
            slotProps={{
              tooltip: {
                sx: {
                  bgcolor: "#07ff72",
                  color: "#122034",
                },
              },
            }}
          >
            <IconButton onClick={handleExportExcel}>
              <GridOnIcon />
            </IconButton>
          </Tooltip>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          <Button
            variant="contained"
            color="secondary"
            startIcon={<VisibilityIcon />}
            onClick={(e) => setAnchorCols(e.currentTarget)}
            sx={{
              bgcolor: theme.palette.secondary.main,
              "&:hover": { bgcolor: theme.palette.secondary.dark },
            }}
          >
            Ver / Ocultar
          </Button>

          <Button onClick={resetFilters}>Limpiar Filtros</Button>

          {enableSelection && selectionActive && selected.size > 0 && (
            <Stack direction="row" spacing={1} alignItems="center">
              <Chip label={`Seleccionados: ${selected.size}`} />
              <Tooltip
                title="Limpiar selección"
                slotProps={{
                  tooltip: {
                    sx: {
                      bgcolor: "#07ff72",
                      color: "#122034",
                    },
                  },
                }}
              >
                <IconButton size="small" onClick={clearSelection}>
                  <ClearAllIcon />
                </IconButton>
              </Tooltip>
            </Stack>
          )}
        </Toolbar>

        {enableSelection &&
          selectionActive &&
          selected.size > 0 &&
          bulkActions &&
          bulkActions.length > 0 && (
            <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: "wrap" }}>
              {bulkActions.map((a, i) => (
                <Button
                  key={i}
                  size="small"
                  startIcon={a.icon ?? null}
                  onClick={() => {
                    const idsArr = Array.from(selected);
                    const rowsMap = new Map(
                      rows.map((r, idx) => [getRowId(r, idx), r])
                    );
                    const selRows = idsArr
                      .map((id) => rowsMap.get(id))
                      .filter(Boolean);
                    a.onClick && a.onClick(idsArr, selRows);
                  }}
                >
                  {a.label}
                </Button>
              ))}
            </Stack>
          )}

        <TableContainer
          sx={{ borderRadius: 2, border: `1px solid ${theme.palette.divider}` }}
        >
          <Table size="small">
            <TableHead>
              <TableRow>
                {enableSelection && selectionActive && (
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={allPageSelected}
                      indeterminate={somePageSelected}
                      onChange={(e) => toggleSelectAllPage(e.target.checked)}
                    />
                  </TableCell>
                )}
                {visibleColumns.map((col) => {
                  const isSorted = sort.field === col.field;
                  const alignment = col.align || "left";
                  return (
                    <TableCell
                      key={col.field}
                      align={alignment}
                      sx={{
                        fontWeight: 700,
                        cursor: enableSorting ? "pointer" : "default",
                      }}
                      onClick={() => toggleSort(col.field)}
                      width={col.width}
                    >
                      <Stack
                        direction="row"
                        spacing={0.5}
                        alignItems="center"
                        justifyContent={
                          alignment === "center"
                            ? "center"
                            : alignment === "right"
                            ? "flex-end"
                            : "flex-start"
                        }
                      >
                        <span>{col.headerName || col.field}</span>
                        {enableSorting &&
                          isSorted &&
                          (sort.dir === "asc" ? (
                            <ArrowUpwardIcon fontSize="inherit" />
                          ) : (
                            <ArrowDownwardIcon fontSize="inherit" />
                          ))}
                      </Stack>
                    </TableCell>
                  );
                })}
              </TableRow>

              {enableColumnFilters && (
                <TableRow>
                  {enableSelection && selectionActive && (
                    <TableCell padding="checkbox" />
                  )}
                  {visibleColumns.map((col) => (
                    <TableCell key={col.field} align={col.align || "left"}>
                      <TextField
                        size="small"
                        placeholder={`Buscar ${col.headerName || col.field}`}
                        value={colFilters[col.field] || ""}
                        onChange={(e) => {
                          setColFilters({
                            ...colFilters,
                            [col.field]: e.target.value,
                          });
                          setPage(1);
                        }}
                        fullWidth
                      />
                    </TableCell>
                  ))}
                </TableRow>
              )}
            </TableHead>

            <TableBody>
              {pageRows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={
                      (enableSelection && selectionActive ? 1 : 0) +
                      visibleColumns.length
                    }
                    align="center"
                    sx={{ py: 4, color: "text.secondary" }}
                  >
                    Ningún dato disponible en esta tabla
                  </TableCell>
                </TableRow>
              ) : (
                pageRows.map((row, idx) => {
                  const absoluteIndex = (page - 1) * pageSize + idx;
                  const id = getRowId(row, absoluteIndex);
                  const isChecked =
                    enableSelection && selectionActive && selected.has(id);
                  return (
                    <TableRow key={id ?? absoluteIndex} hover>
                      {enableSelection && selectionActive && (
                        <TableCell padding="checkbox">
                          <Checkbox
                            checked={!!isChecked}
                            onChange={toggleRow(row, absoluteIndex)}
                          />
                        </TableCell>
                      )}
                      {visibleColumns.map((col) => (
                        <TableCell key={col.field} align={col.align || "left"}>
                          {col.renderCell
                            ? col.renderCell(row[col.field], row)
                            : formatCell(row[col.field], col)}
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mt: 1, gap: 1, flexWrap: "wrap" }}
        >
          <Typography variant="body2" color="text.secondary">
            Mostrando registros del{" "}
            {Math.min((page - 1) * pageSize + 1, filteredRows.length)} al{" "}
            {Math.min(page * pageSize, filteredRows.length)} de un total de{" "}
            {filteredRows.length} registros
          </Typography>
          <Pagination
            page={page}
            count={totalPages}
            color="primary"
            onChange={(_, value) => setPage(value)}
          />
        </Stack>
      </CardContent>

      <Menu
        anchorEl={anchorCols}
        open={openCols}
        onClose={() => setAnchorCols(null)}
      >
        <MenuItem disabled>
          <ListItemText primary="Columnas visibles" />
        </MenuItem>
        <Divider />
        {columns.map((col) => (
          <MenuItem
            key={col.field}
            onClick={() => handleToggleColumn(col.field)}
          >
            <ListItemIcon>
              <Checkbox
                edge="start"
                checked={visibleCols.has(col.field)}
                tabIndex={-1}
              />
            </ListItemIcon>
            <ListItemText primary={col.headerName || col.field} />
          </MenuItem>
        ))}
      </Menu>
    </Card>
  );
}

/* ================== utilidades ================== */

function getRowsForExport(
  filteredRows,
  selected,
  selectionActive,
  exportSelectedOnlyWhenActive,
  getRowId
) {
  if (selectionActive && exportSelectedOnlyWhenActive && selected.size > 0) {
    const ids = new Set(selected);
    return filteredRows.filter((r, i) => ids.has(getRowId(r, i)));
  }
  return filteredRows;
}

function normalize(s) {
  return s
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function toDelimited(columns, rows, sep = ",") {
  const head = columns
    .map((c) => escapeCSV(c.headerName || c.field, sep))
    .join(sep);
  const body = rows
    .map((r) =>
      columns.map((c) => escapeCSV(r?.[c.field] ?? "", sep)).join(sep)
    )
    .join("\n");
  return head + "\n" + body;
}

function escapeCSV(val, sep) {
  let s = String(val ?? "");
  const mustQuote = s.includes(sep) || s.includes("\n") || s.includes('"');
  if (mustQuote) s = '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function toHTMLTable(columns, rows) {
  const head = `<tr>${columns
    .map((c) => `<th>${escapeHTML(c.headerName || c.field)}</th>`)
    .join("")}</tr>`;
  const body = rows
    .map(
      (r) =>
        `<tr>${columns
          .map((c) => `<td>${escapeHTML(r?.[c.field] ?? "")}</td>`)
          .join("")}</tr>`
    )
    .join("");
  return `<table border="1">${head}${body}</table>`;
}

function escapeHTML(s) {
  return String(s).replace(
    /[&<>"']/g,
    (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
        m
      ])
  );
}

function downloadText(text, filename, type) {
  const blob = new Blob([text], { type });
  downloadBlob(blob, filename);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function formatCell(value, col) {
  if (value == null) return "—";

  // ✨ NUEVO: Soporte para imágenes
  if (col.type === "image") {
    const size = col.imageSize || 40;
    const shape = col.imageShape || "circular";
    const isCircular = shape === "circular";

    // Si no hay valor, mostramos un placeholder
    if (!value) {
      return (
        <Box
          sx={{
            width: size,
            height: size,
            borderRadius: isCircular ? "50%" : 1,
            bgcolor: "grey.300",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ImageIcon sx={{ color: "grey.500", fontSize: size * 0.5 }} />
        </Box>
      );
    }

    // Detectar si la imagen ya tiene el prefijo data:image
    const imageSrc = value.startsWith("data:image")
      ? value
      : `data:image/png;base64,${value}`;

    if (isCircular) {
      return (
        <Avatar
          src={imageSrc}
          alt="Imagen"
          sx={{
            width: size,
            height: size,
            boxShadow: 1,
          }}
        />
      );
    } else {
      return (
        <Box
          component="img"
          src={imageSrc}
          alt="Imagen"
          sx={{
            width: size,
            height: size,
            objectFit: "cover",
            borderRadius: 1,
            boxShadow: 1,
          }}
        />
      );
    }
  }

  // ✨ Formato de moneda: $1,234.56
  if (col.type === "currency") {
    const num = Number(value);
    if (isNaN(num)) return String(value);

    const currency = col.currency || "USD";
    const locale = col.locale || "en-US";
    const decimals = col.decimals !== undefined ? col.decimals : 2;

    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(num);
  }

  // ✨ Formato de porcentaje: 10% o 10.50%
  if (col.type === "percentage") {
    const num = Number(value);
    if (isNaN(num)) return String(value);

    const decimals = col.decimals !== undefined ? col.decimals : 2;
    return `${num.toFixed(decimals)}%`;
  }

  // ✨ Formato de apalancamiento: 1:100
  if (col.type === "leverage") {
    const num = Number(value);
    if (isNaN(num)) return String(value);

    const ratio = col.ratio || 1;
    return `${ratio}:${num}`;
  }

  // ✨ Formato numérico con separadores: 1,234.56
  if (col.type === "number") {
    const num = Number(value);
    if (isNaN(num)) return String(value);

    const decimals = col.decimals !== undefined ? col.decimals : 2;
    const locale = col.locale || "en-US";

    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(num);
  }

  // ✨ Formato de fecha: 2025-10-13 o personalizado
  if (col.type === "date") {
    const d = new Date(value);
    if (isNaN(d)) return String(value);

    // Si hay un formato personalizado
    if (col.dateFormat) {
      const locale = col.locale || "es-ES";
      return new Intl.DateTimeFormat(locale, col.dateFormat).format(d);
    }

    // Formato por defecto: YYYY-MM-DD
    return d.toISOString().slice(0, 10);
  }

  // ✨ Formato personalizado con función
  if (col.format && typeof col.format === "function") {
    return col.format(value);
  }

  return String(value);
}
