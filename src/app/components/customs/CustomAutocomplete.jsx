import React, { useState } from "react";
import {
  Autocomplete,
  TextField,
  Box,
  Typography,
  IconButton,
  Tooltip,
  Chip,
  Avatar,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { HelpOutline } from "@mui/icons-material";

const CustomAutocomplete = ({
  // Propiedades básicas
  value = null,
  onChange = () => {},
  options = [],
  disabled = false,
  required = false,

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

  // Configuración del autocomplete
  multiple = false,
  freeSolo = false,
  loading = false,
  placeholder = "Buscar...",
  noOptionsText = "Sin opciones",

  // Funcionalidades
  showClearButton = true,
  filterSelectedOptions = true,
  limitTags = -1,

  // Estilos y estados
  error = "",
  success = false,
  helperText = "",

  // Eventos adicionales
  onInputChange = () => {},
  onOpen = () => {},
  onClose = () => {},

  // Configuración de Material-UI
  variant = "outlined",
  size = "medium",
  fullWidth = true,
  sx = {},

  // Configuración específica del autocomplete (solo si se pasan)
  getOptionLabel,
  isOptionEqualToValue,
  groupBy,
  renderOption,
  renderTags,

  // Contenedor
  containerSx = {},

  ...otherProps
}) => {
  const [inputValue, setInputValue] = useState("");

  // Normalizar las opciones a formato estándar
  const normalizedOptions = options.map((option, index) => {
    if (typeof option === "string") {
      return {
        id: index,
        value: option,
        label: option,
      };
    }
    if (typeof option === "object" && option !== null) {
      return {
        id: option.id || index,
        value: option.value || option.label || option,
        label: option.label || option.value || option,
        icon: option.icon || null,
        group: option.group || null,
        ...option,
      };
    }
    return {
      id: index,
      value: option,
      label: String(option),
    };
  });

  // Función por defecto para obtener el label
  const defaultGetOptionLabel = (option) => {
    if (!option) return "";
    if (typeof option === "string") return option;
    return option.label || option.value || String(option);
  };

  // Función por defecto para comparar opciones
  const defaultIsOptionEqualToValue = (option, value) => {
    if (!option || !value) return false;
    if (typeof option === "string" && typeof value === "string") {
      return option === value;
    }
    return (
      (option.value || option.id || option) ===
      (value.value || value.id || value)
    );
  };

  // Manejar cambio de valor
  const handleChange = (event, newValue, reason) => {
    onChange({ target: { value: newValue } }, reason);
  };

  // Manejar cambio del input
  const handleInputChange = (event, newInputValue, reason) => {
    setInputValue(newInputValue);
    onInputChange(event, newInputValue, reason);
  };

  // Determinar el mensaje de ayuda
  const finalHelperText =
    error || helperText || (success ? "✓ Selección válida" : "");

  // Renderizar label completo con iconos y tooltip
  const renderCustomLabel = () => {
    if (!label && !labelIcon && !useIconAsLabel) return null;

    return (
      <Box
        display="flex"
        alignItems="center"
        gap={1}
        mb={1}
        color={error ? "error.main" : success ? "success.main" : "text.primary"}
      >
        {/* Icono del label */}
        {labelIcon && React.isValidElement(labelIcon) && labelIcon}

        {/* Solo icono como label */}
        {useIconAsLabel &&
          iconAsLabel &&
          React.isValidElement(iconAsLabel) &&
          iconAsLabel}

        {/* Texto del label */}
        {!useIconAsLabel && label && (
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
              {React.isValidElement(tooltipIcon) ? (
                tooltipIcon
              ) : (
                <HelpOutline />
              )}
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

  // Render personalizado de opciones por defecto
  const defaultRenderOption = (props, option) => {
    const icon = option.icon;

    return (
      <Box component="li" {...props}>
        {icon && (
          <ListItemIcon sx={{ minWidth: 36 }}>
            {React.isValidElement(icon) ? (
              icon
            ) : (
              <Avatar sx={{ width: 24, height: 24, fontSize: "0.875rem" }}>
                {icon}
              </Avatar>
            )}
          </ListItemIcon>
        )}
        <ListItemText
          primary={option.label || option}
          secondary={option.description}
        />
      </Box>
    );
  };

  // Render personalizado de tags/chips por defecto
  const defaultRenderTags = (tagValue, getTagProps) => {
    return tagValue.map((option, index) => {
      const icon = option.icon;

      return (
        <Chip
          {...getTagProps({ index })}
          key={option.id || index}
          label={option.label || option}
          icon={icon && React.isValidElement(icon) ? icon : undefined}
          size={size}
          color="primary"
          variant="outlined"
        />
      );
    });
  };

  // Construir props básicos del Autocomplete
  const baseProps = {
    value: value,
    onChange: handleChange,
    inputValue: inputValue,
    onInputChange: handleInputChange,
    options: normalizedOptions,
    disabled: disabled,
    multiple: multiple,
    freeSolo: freeSolo,
    loading: loading,
    filterSelectedOptions: filterSelectedOptions,
    noOptionsText: noOptionsText,
    getOptionLabel: getOptionLabel || defaultGetOptionLabel,
    isOptionEqualToValue: isOptionEqualToValue || defaultIsOptionEqualToValue,
    renderOption: renderOption || defaultRenderOption,
    renderTags: renderTags || defaultRenderTags,
    onOpen: onOpen,
    onClose: onClose,
    disableClearable: !showClearButton,
    sx: sx,
  };

  // Agregar props opcionales solo si existen
  if (limitTags > 0) {
    baseProps.limitTags = limitTags;
  }

  if (groupBy && typeof groupBy === "function") {
    baseProps.groupBy = groupBy;
  }

  // Crear el componente Autocomplete
  const autocompleteElement = (
    <Autocomplete
      {...baseProps}
      {...otherProps}
      fullWidth={fullWidth}
      renderInput={(params) => (
        <TextField
          {...params}
          label={renderCustomLabel() ? "" : getSimpleLabel()}
          placeholder={placeholder}
          variant={variant}
          size={size}
          required={required}
          error={!!error}
          helperText={finalHelperText}
          color={success ? "success" : "primary"}
        />
      )}
    />
  );

  // Si el label va a la izquierda
  if (labelPosition === "left") {
    return (
      <Box display="flex" alignItems="flex-start" gap={2} sx={containerSx}>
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
              {labelIcon && React.isValidElement(labelIcon) && labelIcon}

              {/* Solo icono como label */}
              {useIconAsLabel &&
                iconAsLabel &&
                React.isValidElement(iconAsLabel) &&
                iconAsLabel}

              {/* Texto del label */}
              {!useIconAsLabel && label && (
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
                    {React.isValidElement(tooltipIcon) ? (
                      tooltipIcon
                    ) : (
                      <HelpOutline />
                    )}
                  </IconButton>
                </Tooltip>
              )}
            </Box>
          </Box>
        )}

        {/* Autocomplete sin label */}
        <Autocomplete
          {...baseProps}
          {...otherProps}
          fullWidth={fullWidth}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder={placeholder}
              variant={variant}
              size={size}
              error={!!error}
              helperText={finalHelperText}
              color={success ? "success" : "primary"}
            />
          )}
        />
      </Box>
    );
  }

  // Label arriba (comportamiento normal)
  return (
    <Box sx={containerSx}>
      {/* Label personalizado arriba */}
      {renderCustomLabel()}

      {/* Autocomplete */}
      {autocompleteElement}
    </Box>
  );
};

export default CustomAutocomplete;
