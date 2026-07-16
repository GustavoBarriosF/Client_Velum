"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Grid,
  Stack,
  Button,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  OutlinedInput,
  IconButton,
  Divider,
  Typography,
  Collapse,
  Tooltip,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ClearAllIcon from "@mui/icons-material/ClearAll";

/**
 * TIPOS DE CAMPO SOPORTADOS:
 * - dateRange:   { type:'dateRange', id:'fecha', label:'Fecha', fromId:'desde', toId:'hasta' }
 * - select:      { type:'select', id:'estado', label:'Estado', options:['Activo','Inactivo'] }
 * - text:        { type:'text', id:'descripcion', label:'Descripción' }
 * - numberRange: { type:'numberRange', id:'monto', label:'Monto' }
 *
 * PROPS:
 * - data: array de objetos base
 * - fields: array de definiciones (ver arriba)
 * - defaultOpen: bool, filtros avanzados (debajo) abiertos/cerrados por defecto
 * - onChange(filtered, activeFilters)  // en modo 'live' o cuando presionas "Filtrar" en modo 'manual'
 * - onApply(filtered, activeFilters)   // solo cuando presionas "Filtrar"
 * - applyMode: 'manual' | 'live'
 */
export default function DynamicFilterBar({
  data = [],
  fields = [],
  defaultOpen = false,
  onChange,
  onApply,
  applyMode = "manual", // 'manual' | 'live'
}) {
  const theme = useTheme();

  // --------------- estado ---------------
  const [filters, setFilters] = useState({});
  const [open, setOpen] = useState(defaultOpen);

  // Primer campo dateRange para la fila superior (si existe)
  const mainDateField = useMemo(
    () => fields.find((f) => f.type === "dateRange"),
    [fields],
  );
  // Filtros "avanzados" = todos menos el dateRange principal
  const advancedFields = useMemo(
    () => fields.filter((f) => !(mainDateField && f === mainDateField)),
    [fields, mainDateField],
  );

  // Opciones inferidas para selects (si no se pasan)
  const inferredOptions = useMemo(() => {
    const map = {};
    fields.forEach((f) => {
      if (f.type === "select" && !f.options) {
        const set = new Set();
        data.forEach((row) => {
          const v = row?.[f.id];
          if (v !== undefined && v !== null && v !== "") set.add(String(v));
        });
        map[f.id] = Array.from(set).sort((a, b) => a.localeCompare(b));
      }
    });
    return map;
  }, [fields, data]);

  // --------------- emisión segura (evita loops) ---------------
  const lastEmittedKey = useRef("");
  useEffect(() => {
    if (applyMode !== "live" || !onChange) return;
    const result = applyFilters(data, filters, fields);
    const key = JSON.stringify(filters); // emitir SOLO cuando cambian filtros
    if (lastEmittedKey.current !== key) {
      lastEmittedKey.current = key;
      onChange(result, filters);
    }
  }, [applyMode, data, filters, fields, onChange]);

  // --------------- handlers ---------------
  const handleApply = () => {
    const result = applyFilters(data, filters, fields);
    onApply && onApply(result, filters);
    // también notifica al padre si quiere escuchar por onChange pero trabaja en 'manual'
    if (applyMode === "manual" && onChange) onChange(result, filters);
  };

  const handleReset = () => {
    setFilters({});
    // si estás en manual, también notificamos tras limpiar
    if (applyMode === "manual" && onChange) {
      const result = applyFilters(data, {}, fields);
      onChange(result, {});
    }
  };

  // --------------- UI ---------------
  // Resultado (contador) – lo calculamos aquí solo para mostrar cantidad
  const filteredPreview = useMemo(
    () => applyFilters(data, filters, fields),
    [data, filters, fields],
  );

  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        border: `1px solid ${theme.palette.divider}`,
        mb: 1.5,
      }}
    >
      {/* FILA SUPERIOR: SOLO FECHAS (SI EXISTEN) + ACCIONES A LA DERECHA */}
      <Grid container spacing={2} alignItems="center" sx={{ flexWrap: "wrap" }}>
        {/* Columna de fechas (flex) */}
        <Grid item xs sx={{ minWidth: 0 }}>
          {mainDateField ? (
            <DateRangeRow
              field={mainDateField}
              value={filters}
              setValue={setFilters}
            />
          ) : null}
        </Grid>

        {/* Columna de acciones (no-wrap) */}
        <Grid
          item
          xs="auto"
          sx={{
            whiteSpace: "nowrap",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          {advancedFields.length > 0 && (
            <Tooltip
              title={open ? "Ocultar filtros" : "Mostrar filtros"}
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
                onClick={() => setOpen((v) => !v)}
                size="small"
                sx={{ border: `1px solid ${theme.palette.divider}` }}
              >
                {open ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </IconButton>
            </Tooltip>
          )}

          <Button
            variant="contained"
            startIcon={<FilterAltIcon />}
            onClick={handleApply}
            sx={{
              bgcolor: theme.palette.primary.main,
              "&:hover": { bgcolor: theme.palette.primary.dark },
            }}
          >
            Filtrar
          </Button>
          <Button
            startIcon={<ClearAllIcon />}
            onClick={handleReset}
            sx={{ bgcolor: theme.palette.primary.light }}
          >
            Limpiar
          </Button>
        </Grid>
      </Grid>

      {/* AVANZADOS (COLAPSABLE) */}
      {advancedFields.length > 0 && (
        <>
          <Divider sx={{ my: 2, opacity: 0.5 }} />
          <Collapse in={open} unmountOnExit>
            <Grid container spacing={2}>
              {advancedFields.map((f) => (
                <Grid key={f.id || f.type} item xs={12} md={6} lg={3}>
                  <Field
                    field={f}
                    value={filters}
                    setValue={setFilters}
                    options={f.options || inferredOptions[f.id]}
                  />
                </Grid>
              ))}
            </Grid>
          </Collapse>
        </>
      )}

      {/* Contador */}
      <Typography
        variant="caption"
        sx={{ color: "text.secondary", display: "block", mt: 1 }}
      >
        Resultado: {filteredPreview.length} registros
      </Typography>
    </Box>
  );
}

/* ========================================================================= */
/* ============================ SUBCOMPONENTES ============================== */
/* ========================================================================= */

// Fila de fechas (desde / hasta) en una sola fila, responsivo
function DateRangeRow({ field, value, setValue }) {
  const fromId = field.fromId || `${field.id}_from`;
  const toId = field.toId || `${field.id}_to`;
  const baseLabel = field.label || field.id;

  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{
        width: "100%",
        flexWrap: "wrap", // en pantallas pequeñas las fechas pueden bajar una debajo de la otra
      }}
    >
      <TextField
        label={`${baseLabel} - Desde`}
        type="date"
        value={value[fromId] || ""}
        onChange={(e) => setValue((p) => ({ ...p, [fromId]: e.target.value }))}
        size="small"
        InputLabelProps={{ shrink: true }}
        // ancho cómodo y responsivo
        sx={{ flex: "1 1 320px", minWidth: 280 }}
      />
      <TextField
        label={`${baseLabel} - Hasta`}
        type="date"
        value={value[toId] || ""}
        onChange={(e) => setValue((p) => ({ ...p, [toId]: e.target.value }))}
        size="small"
        InputLabelProps={{ shrink: true }}
        sx={{ flex: "1 1 320px", minWidth: 280 }}
      />
    </Stack>
  );
}

// Renderizador de campos genéricos (avanzados)
function Field({ field, value, setValue, options }) {
  const theme = useTheme();

  // TEXT
  if (field.type === "text") {
    return (
      <TextField
        label={field.label || field.id}
        value={value[field.id] || ""}
        onChange={(e) =>
          setValue((p) => ({ ...p, [field.id]: e.target.value }))
        }
        fullWidth
        size="small"
      />
    );
  }

  // SELECT (con fix de label superpuesto)
  if (field.type === "select") {
    const opts = options || [];
    const label = field.label || field.id;
    const labelId = `${field.id}-label`;
    const selectId = `${field.id}-select`;

    return (
      <FormControl fullWidth size="small">
        <InputLabel id={labelId} shrink>
          {label}
        </InputLabel>
        <Select
          labelId={labelId}
          id={selectId}
          value={value[field.id] ?? ""}
          onChange={(e) =>
            setValue((p) => ({ ...p, [field.id]: e.target.value }))
          }
          input={<OutlinedInput label={label} />}
          displayEmpty
          renderValue={(v) =>
            v === "" ? (
              <span style={{ color: "rgba(0,0,0,0.6)" }}>Todos</span>
            ) : (
              String(v)
            )
          }
          sx={{
            "& .MuiSelect-select": {
              minHeight: 40,
              display: "flex",
              alignItems: "center",
            },
          }}
        >
          <MenuItem value="">
            <em>Todos</em>
          </MenuItem>
          {opts.map((op) => (
            <MenuItem key={String(op)} value={op}>
              {String(op)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }

  // NUMBER RANGE
  if (field.type === "numberRange") {
    const minId = field.minId || `${field.id}_min`;
    const maxId = field.maxId || `${field.id}_max`;
    const baseLabel = field.label || field.id;
    return (
      <Stack direction="row" spacing={1}>
        <TextField
          label={`${baseLabel} (min)`}
          type="number"
          size="small"
          fullWidth
          value={value[minId] || ""}
          onChange={(e) => setValue((p) => ({ ...p, [minId]: e.target.value }))}
        />
        <TextField
          label={`${baseLabel} (max)`}
          type="number"
          size="small"
          fullWidth
          value={value[maxId] || ""}
          onChange={(e) => setValue((p) => ({ ...p, [maxId]: e.target.value }))}
        />
      </Stack>
    );
  }

  // placeholder para tipos no soportados
  return (
    <Box
      sx={{
        p: 1,
        border: `1px dashed ${theme.palette.divider}`,
        borderRadius: 1,
      }}
    >
      <Typography variant="caption" color="text.secondary">
        Campo no soportado
      </Typography>
    </Box>
  );
}

/* ========================================================================= */
/* ========================== LÓGICA DE FILTRADO ============================ */
/* ========================================================================= */

/**
 * Aplica filtros al dataset según definición de campos.
 * Devuelve un NUEVO array filtrado.
 */
export function applyFilters(data, filters, fields) {
  if (!Array.isArray(data) || data.length === 0) return [];

  let out = data;

  fields.forEach((f) => {
    if (f.type === "text") {
      const val = safe(filters[f.id]);
      if (val) {
        const n = norm(val);
        out = out.filter((row) => norm(safe(row[f.id])).includes(n));
      }
    }

    if (f.type === "select") {
      const val = safe(filters[f.id]);
      if (val) {
        out = out.filter((row) => String(row[f.id]) === String(val));
      }
    }

    if (f.type === "dateRange") {
      const fromId = f.fromId || `${f.id}_from`;
      const toId = f.toId || `${f.id}_to`;
      const from = toDate(filters[fromId]);
      const to = toDate(filters[toId], true);
      if (from)
        out = out.filter((row) => {
          const d = toDate(row[f.id]);
          return !d ? false : d >= from;
        });
      if (to)
        out = out.filter((row) => {
          const d = toDate(row[f.id], true);
          return !d ? false : d <= to;
        });
    }

    if (f.type === "numberRange") {
      const minId = f.minId || `${f.id}_min`;
      const maxId = f.maxId || `${f.id}_max`;
      const min = toNum(filters[minId]);
      const max = toNum(filters[maxId]);
      if (min != null)
        out = out.filter(
          (row) => toNum(row[f.id]) != null && toNum(row[f.id]) >= min,
        );
      if (max != null)
        out = out.filter(
          (row) => toNum(row[f.id]) != null && toNum(row[f.id]) <= max,
        );
    }
  });

  return out;
}

/* ---------------- helpers ---------------- */

const safe = (v) => (v === undefined || v === null ? "" : String(v));
const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

function toDate(input, endOfDay = false) {
  if (!input) return null;
  // soporta 'yyyy-mm-dd' o 'dd/mm/yyyy'
  let d = null;
  if (/^\d{4}-\d{2}-\d{2}/.test(input)) {
    d = new Date(input + (endOfDay ? "T23:59:59" : "T00:00:00"));
  } else if (/^\d{2}\/\d{2}\/\d{4}/.test(input)) {
    const [dd, mm, yyyy] = input.split("/");
    d = new Date(`${yyyy}-${mm}-${dd}T${endOfDay ? "23:59:59" : "00:00:00"}`);
  } else {
    const tmp = new Date(input);
    d = isNaN(tmp) ? null : tmp;
  }
  return d && !isNaN(d.getTime()) ? d : null;
}

function toNum(v) {
  if (v === "" || v === null || v === undefined) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}
