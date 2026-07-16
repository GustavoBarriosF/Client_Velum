import React, { useState, useEffect } from "react";
import {
  TextField,
  Box,
  Typography,
  IconButton,
  Tooltip,
  InputAdornment,
} from "@mui/material";
import {
  Clear,
  CalendarToday,
  Event,
  Schedule,
  HelpOutline,
} from "@mui/icons-material";

const CustomDateInput = ({
  // Propiedades básicas
  value = null,
  onChange = () => {},
  disabled = false,
  required = false,

  // Tipo de input
  type = "date", // 'date', 'datetime-local', 'time'

  // Label configuración
  label = "",
  labelPosition = "top", // 'top', 'left'
  labelIcon = null,
  useIconAsLabel = false,
  iconAsLabel = null,

  // Tooltip informativo
  tooltipText = "",
  tooltipIcon = <HelpOutline />,
  showTooltip = false,

  // Funcionalidades
  showClearButton = false,

  // Formatos de entrada y salida
  inputFormat = "auto", // 'auto', 'timestamp', 'iso', 'date', etc.
  outputFormat = "auto", // 'auto', 'timestamp', 'iso', 'date', etc.

  // Configuraciones de fecha
  min = null,
  max = null,

  // Estilos y estados
  error = "",
  success = false,
  helperText = "",

  // Eventos adicionales
  onClear = () => {},

  // Configuración de Material-UI
  variant = "outlined",
  size = "medium",
  fullWidth = true,
  sx = {},

  ...otherProps
}) => {
  const [internalValue, setInternalValue] = useState("");

  // Convertir timestamp o ISO a formato HTML5
  const parseToHTMLFormat = (inputValue) => {
    if (!inputValue) return "";

    try {
      let date;

      // Auto-detectar formato
      if (inputFormat === "auto") {
        if (typeof inputValue === "number") {
          date = new Date(inputValue);
        } else if (typeof inputValue === "string") {
          date = new Date(inputValue);
        } else if (inputValue instanceof Date) {
          date = inputValue;
        } else {
          return "";
        }
      } else {
        // Formatos específicos
        switch (inputFormat) {
          case "timestamp":
            date = new Date(inputValue);
            break;
          case "iso":
            date = new Date(inputValue);
            break;
          case "date":
            date =
              inputValue instanceof Date ? inputValue : new Date(inputValue);
            break;
          default:
            date = new Date(inputValue);
        }
      }

      if (isNaN(date.getTime())) return "";

      // Convertir a formato HTML5 según el tipo
      switch (type) {
        case "date":
          return date.toISOString().split("T")[0]; // YYYY-MM-DD
        case "datetime-local":
          const offset = date.getTimezoneOffset();
          const localDate = new Date(date.getTime() - offset * 60 * 1000);
          return localDate.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
        case "time":
          return date.toTimeString().slice(0, 5); // HH:mm
        default:
          return date.toISOString().split("T")[0];
      }
    } catch (error) {
      console.warn("Error parsing date:", error);
      return "";
    }
  };

  // Convertir de formato HTML5 a formato de salida
  const formatOutputValue = (htmlValue) => {
    if (!htmlValue) return null;

    try {
      let date;

      // Crear fecha desde formato HTML5
      switch (type) {
        case "date":
          date = new Date(htmlValue + "T00:00:00");
          break;
        case "datetime-local":
          date = new Date(htmlValue);
          break;
        case "time":
          const today = new Date();
          const [hours, minutes] = htmlValue.split(":");
          date = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate(),
            hours,
            minutes
          );
          break;
        default:
          date = new Date(htmlValue);
      }

      if (isNaN(date.getTime())) return null;

      // Auto usa el mismo formato de entrada
      if (outputFormat === "auto") {
        if (typeof value === "number") {
          return date.getTime(); // timestamp
        }
        if (typeof value === "string" && value.includes("T")) {
          return date.toISOString(); // ISO string
        }
        return date; // Date object
      }

      // Formatos específicos
      switch (outputFormat) {
        case "timestamp":
          return date.getTime();
        case "iso":
          return date.toISOString();
        case "date":
          return date;
        default:
          // Formato personalizado usando toLocaleDateString
          if (outputFormat.includes("DD/MM/YYYY")) {
            return date.toLocaleDateString("es-ES");
          }
          if (outputFormat.includes("MM/DD/YYYY")) {
            return date.toLocaleDateString("en-US");
          }
          return date.toISOString();
      }
    } catch (error) {
      console.warn("Error formatting date:", error);
      return null;
    }
  };

  // Sincronizar valor interno con prop value
  useEffect(() => {
    setInternalValue(parseToHTMLFormat(value));
  }, [value, inputFormat, type]);

  // Manejar cambio de fecha
  const handleDateChange = (event) => {
    const newHtmlValue = event.target.value;
    setInternalValue(newHtmlValue);
    const formattedValue = formatOutputValue(newHtmlValue);
    onChange({ target: { value: formattedValue } });
  };

  // Manejar clear
  const handleClear = () => {
    setInternalValue("");
    onChange({ target: { value: null } });
    onClear();
  };

  // Determinar el mensaje de ayuda
  const finalHelperText = error || helperText || (success ? "✓ Válido" : "");

  // Formatear valores min/max
  const formatMinMax = (dateValue) => {
    if (!dateValue) return undefined;
    const parsed = parseToHTMLFormat(dateValue);
    return parsed || undefined;
  };

  // Renderizar label completo con iconos y tooltip
  const renderCustomLabel = () => {
    if (!label && !labelIcon && !useIconAsLabel) return null;

    // Icono por defecto según el tipo
    const getDefaultIcon = () => {
      switch (type) {
        case "datetime-local":
          return <Event />;
        case "time":
          return <Schedule />;
        default:
          return <CalendarToday />;
      }
    };

    return (
      <Box
        display="flex"
        alignItems="center"
        gap={1}
        mb={1}
        color={error ? "error.main" : success ? "success.main" : "text.primary"}
      >
        {/* Icono del label */}
        {labelIcon && labelIcon}

        {/* Solo icono como label */}
        {useIconAsLabel && iconAsLabel && iconAsLabel}
        {useIconAsLabel && !iconAsLabel && getDefaultIcon()}

        {/* Texto del label */}
        {!useIconAsLabel && (
          <Typography
            variant="body1"
            component="label"
            sx={{
              fontWeight: 500,
              fontSize: size === "small" ? "0.875rem" : "1rem",
            }}
          >
            {label}
            {required && <span style={{ color: "red" }}> *</span>}
          </Typography>
        )}

        {/* Tooltip */}
        {(tooltipText || showTooltip) && (
          <Tooltip
            title={tooltipText || ""}
            arrow
            placement="top"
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
              size="small"
              sx={{
                p: 0.5,
                color: "text.secondary",
                "&:hover": { color: "primary.main" },
              }}
            >
              {tooltipIcon}
            </IconButton>
          </Tooltip>
        )}
      </Box>
    );
  };

  // Renderizar label simple para TextField
  const getSimpleLabel = () => {
    if (useIconAsLabel) return "";
    return label + (required ? " *" : "");
  };

  // Si el label va a la izquierda
  if (labelPosition === "left") {
    return (
      <Box display="flex" alignItems="flex-start" gap={2} sx={sx}>
        {/* Label personalizado a la izquierda */}
        {(label || labelIcon || useIconAsLabel) && (
          <Box
            minWidth="150px"
            display="flex"
            alignItems="center"
            sx={{ mt: size === "small" ? 1 : 1.5 }}
          >
            <Box
              display="flex"
              alignItems="center"
              gap={1}
              color={
                error ? "error.main" : success ? "success.main" : "text.primary"
              }
            >
              {/* Icono del label */}
              {labelIcon && labelIcon}

              {/* Solo icono como label */}
              {useIconAsLabel && iconAsLabel && iconAsLabel}
              {useIconAsLabel &&
                !iconAsLabel &&
                (type === "datetime-local" ? (
                  <Event />
                ) : type === "time" ? (
                  <Schedule />
                ) : (
                  <CalendarToday />
                ))}

              {/* Texto del label */}
              {!useIconAsLabel && (
                <Typography
                  variant="body1"
                  component="label"
                  sx={{
                    fontWeight: 500,
                    fontSize: size === "small" ? "0.875rem" : "1rem",
                  }}
                >
                  {label}
                  {required && <span style={{ color: "red" }}> *</span>}
                </Typography>
              )}

              {/* Tooltip */}
              {(tooltipText || showTooltip) && (
                <Tooltip
                  title={tooltipText || ""}
                  arrow
                  placement="top"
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
                    size="small"
                    sx={{
                      p: 0.5,
                      color: "text.secondary",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    {tooltipIcon}
                  </IconButton>
                </Tooltip>
              )}
            </Box>
          </Box>
        )}

        {/* TextField sin label */}
        <TextField
          type={type}
          value={internalValue}
          onChange={handleDateChange}
          disabled={disabled}
          variant={variant}
          size={size}
          fullWidth={fullWidth}
          error={!!error}
          helperText={finalHelperText}
          color={success ? "success" : "primary"}
          inputProps={{
            min: formatMinMax(min),
            max: formatMinMax(max),
          }}
          InputProps={{
            endAdornment:
              showClearButton && internalValue && !disabled ? (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleClear}
                    disabled={disabled}
                    size={size}
                  >
                    <Clear />
                  </IconButton>
                </InputAdornment>
              ) : null,
          }}
          {...otherProps}
        />
      </Box>
    );
  }

  // Label arriba (comportamiento normal)
  return (
    <Box sx={sx}>
      {/* Label personalizado arriba */}
      {renderCustomLabel()}

      {/* TextField */}
      <TextField
        type={type}
        label={renderCustomLabel() ? "" : getSimpleLabel()}
        value={internalValue}
        onChange={handleDateChange}
        disabled={disabled}
        required={required}
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        error={!!error}
        helperText={finalHelperText}
        color={success ? "success" : "primary"}
        inputProps={{
          min: formatMinMax(min),
          max: formatMinMax(max),
        }}
        InputProps={{
          endAdornment:
            showClearButton && internalValue && !disabled ? (
              <InputAdornment position="end">
                <IconButton
                  onClick={handleClear}
                  disabled={disabled}
                  size={size}
                >
                  <Clear />
                </IconButton>
              </InputAdornment>
            ) : null,
        }}
        {...otherProps}
      />
    </Box>
  );
};

export default CustomDateInput;
