import React, { useState, useEffect } from "react";
import {
  TextField,
  MenuItem,
  Box,
  Typography,
  IconButton,
  Tooltip,
  Chip,
  InputAdornment,
} from "@mui/material";
import { Clear, HelpOutline } from "@mui/icons-material";

const CustomTextSelect = ({
  // Propiedades básicas
  value = "",
  onChange = () => {},
  options = [],
  placeholder = "Seleccionar...",
  disabled = false,
  required = false,
  multiple = false,

  // Label configuración
  label = "",
  labelPosition = "top",
  labelIcon = null,
  useIconAsLabel = false,
  iconAsLabel = null,

  // Tooltip informativo
  tooltipText = "",
  tooltipIcon = <HelpOutline style={{ width: 14, height: 14 }} />,
  showTooltip = false,

  // Funcionalidades
  showClearButton = false,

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

  // Configuraciones específicas del select
  emptyOption = false,
  emptyOptionText = "Ninguno",
  maxHeight = 300,
  showChips = false,

  // NUEVAS PROPIEDADES PARA LÍMITES DE SELECCIÓN
  maxSelections = null,
  requiredSelections = null,
  showSelectionCount = true,

  // NUEVA: SelectProps personalizado
  SelectProps: customSelectProps = {},

  ...otherProps
}) => {
  const [limitError, setLimitError] = useState("");

  const normalizedOptions = options.map((option) => {
    if (typeof option === "string") {
      return { value: option, label: option };
    }
    return option;
  });

  useEffect(() => {
    if (!multiple) return;

    const selectedCount = Array.isArray(value) ? value.length : 0;

    if (requiredSelections !== null && requiredSelections > 0) {
      if (selectedCount !== requiredSelections) {
        setLimitError(
          `Debes seleccionar exactamente ${requiredSelections} opcion${
            requiredSelections > 1 ? "es" : ""
          }`
        );
        return;
      }
    }

    if (
      maxSelections !== null &&
      maxSelections > 0 &&
      requiredSelections === null
    ) {
      if (selectedCount > maxSelections) {
        setLimitError(
          `Máximo ${maxSelections} opcion${
            maxSelections > 1 ? "es" : ""
          } permitida${maxSelections > 1 ? "s" : ""}`
        );
        return;
      }
    }

    setLimitError("");
  }, [value, multiple, maxSelections, requiredSelections]);

  const getFinalHelperText = () => {
    if (error) return error;
    if (limitError) return limitError;
    if (helperText) return helperText;
    if (success) return "✓ Válido";

    if (multiple && showSelectionCount) {
      const selectedCount = Array.isArray(value) ? value.length : 0;

      if (requiredSelections !== null && requiredSelections > 0) {
        return `${selectedCount} de ${requiredSelections} requerida${
          requiredSelections > 1 ? "s" : ""
        }`;
      }

      if (maxSelections !== null && maxSelections > 0) {
        return `${selectedCount} de ${maxSelections} máximo`;
      }
    }

    return "";
  };

  const finalHelperText = getFinalHelperText();

  const handleChange = (event) => {
    const newValue = event.target.value;

    if (multiple && Array.isArray(newValue)) {
      if (maxSelections !== null && maxSelections > 0) {
        if (newValue.length > maxSelections) {
          return;
        }
      }
    }

    onChange(event);
  };

  const handleClear = (event) => {
    event.stopPropagation();
    const newValue = multiple ? [] : "";
    onChange({ target: { value: newValue } });
    onClear();
  };

  const isOptionDisabled = (optionValue) => {
    if (!multiple) return false;

    const selectedValues = Array.isArray(value) ? value : [];
    const isSelected = selectedValues.includes(optionValue);

    if (isSelected) return false;

    if (maxSelections !== null && maxSelections > 0) {
      return selectedValues.length >= maxSelections;
    }

    return false;
  };

  const renderValue = (selected) => {
    if (!multiple) return selected;

    if (!showChips) {
      const count = Array.isArray(selected) ? selected.length : 0;
      let text = `${count} seleccionado${count !== 1 ? "s" : ""}`;

      if (maxSelections !== null && maxSelections > 0) {
        text += ` de ${maxSelections}`;
      } else if (requiredSelections !== null && requiredSelections > 0) {
        text += ` de ${requiredSelections}`;
      }

      return text;
    }

    return (
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
        {selected.map((val) => {
          const option = normalizedOptions.find((opt) => opt.value === val);
          return (
            <Chip
              key={val}
              label={option?.label || val}
              size="small"
              color="primary"
              variant="outlined"
            />
          );
        })}
      </Box>
    );
  };

  const renderCustomLabel = () => {
    if (!label && !labelIcon && !useIconAsLabel) return null;

    return (
      <Box
        display="flex"
        alignItems="center"
        gap={1}
        mb={1}
        color={
          error || limitError
            ? "error.main"
            : success
            ? "success.main"
            : "text.primary"
        }
      >
        {labelIcon && labelIcon}
        {useIconAsLabel && iconAsLabel && iconAsLabel}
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

  const getSimpleLabel = () => {
    if (useIconAsLabel) return "";
    return label + (required ? " *" : "");
  };

  const endAdornment = () => {
    if (!showClearButton || disabled) return null;

    const hasValue = multiple
      ? Array.isArray(value) && value.length > 0
      : value !== "" && value !== null && value !== undefined;

    if (!hasValue) return null;

    return (
      <InputAdornment position="end">
        <IconButton
          onClick={handleClear}
          disabled={disabled}
          size={size}
          sx={{ mr: 1 }}
        >
          <Clear />
        </IconButton>
      </InputAdornment>
    );
  };

  // MERGE de SelectProps
  const mergedSelectProps = {
    multiple: multiple,
    renderValue: multiple ? renderValue : undefined,
    displayEmpty: true,
    MenuProps: {
      PaperProps: {
        style: {
          maxHeight: maxHeight,
        },
        ...(customSelectProps?.MenuProps?.PaperProps || {}),
      },
      ...(customSelectProps?.MenuProps || {}),
    },
    endAdornment: endAdornment(),
    ...customSelectProps,
  };

  if (labelPosition === "left") {
    return (
      <Box display="flex" alignItems="flex-start" gap={1} sx={sx} mt={1} mb={1}>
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
                error || limitError
                  ? "error.main"
                  : success
                  ? "success.main"
                  : "text.primary"
              }
            >
              {labelIcon && labelIcon}
              {useIconAsLabel && iconAsLabel && iconAsLabel}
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

        <TextField
          select
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          variant={variant}
          size={size}
          fullWidth={fullWidth}
          error={!!(error || limitError)}
          helperText={finalHelperText}
          color={success ? "success" : "primary"}
          SelectProps={mergedSelectProps}
          {...otherProps}
        >
          {emptyOption && (
            <MenuItem value="">
              <em>{emptyOptionText}</em>
            </MenuItem>
          )}
          {normalizedOptions.map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
              disabled={isOptionDisabled(option.value)}
            >
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      </Box>
    );
  }

  return (
    <Box sx={sx} mt={1} mb={1}>
      {renderCustomLabel()}
      <TextField
        select
        label={renderCustomLabel() ? "" : getSimpleLabel()}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        error={!!(error || limitError)}
        helperText={finalHelperText}
        color={success ? "success" : "primary"}
        SelectProps={mergedSelectProps}
        {...otherProps}
      >
        {emptyOption && (
          <MenuItem value="">
            <em>{emptyOptionText}</em>
          </MenuItem>
        )}
        {normalizedOptions.map((option) => (
          <MenuItem
            key={option.value}
            value={option.value}
            disabled={isOptionDisabled(option.value)}
          >
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
};

export default CustomTextSelect;
