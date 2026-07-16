import React from "react";
import {
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Box,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";
import { HelpOutline } from "@mui/icons-material";

const CustomCheckbox = ({
  // Propiedades básicas
  checked = false,
  onChange = () => {},
  disabled = false,
  required = false,
  indeterminate = false,

  // Label configuración
  label = "",
  labelPosition = "right", // 'right', 'left', 'top', 'bottom'
  labelIcon = null,
  useIconAsLabel = false,
  iconAsLabel = null,

  // Tooltip informativo
  tooltipText = "",
  tooltipIcon = <HelpOutline />,
  showTooltip = false,

  // Estilos y estados
  error = "",
  success = false,
  helperText = "",

  // Configuración de Material-UI
  color = "primary", // 'primary', 'secondary', 'success', 'error', 'warning'
  size = "medium", // 'small', 'medium'
  sx = {},

  // Configuración específica del checkbox
  icon = null, // Icono personalizado para unchecked
  checkedIcon = null, // Icono personalizado para checked
  indeterminateIcon = null, // Icono personalizado para indeterminate

  // Contenedor
  containerSx = {},

  ...otherProps
}) => {
  // Manejar el cambio
  const handleChange = (event) => {
    onChange(event);
  };

  // Determinar el mensaje de ayuda
  const finalHelperText = error || helperText || (success ? "✓ Válido" : "");

  // Renderizar label completo con iconos y tooltip
  const renderCustomLabel = () => {
    if (!label && !labelIcon && !useIconAsLabel) return "";

    return (
      <Box
        display="flex"
        alignItems="center"
        gap={1}
        color={error ? "error.main" : success ? "success.main" : "text.primary"}
      >
        {/* Icono del label */}
        {labelIcon && labelIcon}

        {/* Solo icono como label */}
        {useIconAsLabel && iconAsLabel && iconAsLabel}

        {/* Texto del label */}
        {!useIconAsLabel && (
          <Typography
            component="span"
            sx={{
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

  // Crear el checkbox con props personalizadas
  const checkboxElement = (
    <Checkbox
      checked={checked}
      onChange={handleChange}
      disabled={disabled}
      required={required}
      indeterminate={indeterminate}
      color={error ? "error" : success ? "success" : color}
      size={size}
      icon={icon && React.isValidElement(icon) ? icon : undefined}
      checkedIcon={
        checkedIcon && React.isValidElement(checkedIcon)
          ? checkedIcon
          : undefined
      }
      indeterminateIcon={
        indeterminateIcon && React.isValidElement(indeterminateIcon)
          ? indeterminateIcon
          : undefined
      }
      sx={sx}
      {...otherProps}
    />
  );

  // Si el label va en diferentes posiciones
  if (labelPosition === "top") {
    return (
      <FormControl error={!!error} disabled={disabled} sx={containerSx}>
        {/* Label arriba */}
        {(label || labelIcon || useIconAsLabel) && (
          <Box mb={1}>{renderCustomLabel()}</Box>
        )}

        {/* Checkbox */}
        <Box>{checkboxElement}</Box>

        {/* Helper text */}
        {finalHelperText && <FormHelperText>{finalHelperText}</FormHelperText>}
      </FormControl>
    );
  }

  if (labelPosition === "bottom") {
    return (
      <FormControl error={!!error} disabled={disabled} sx={containerSx}>
        {/* Checkbox */}
        <Box>{checkboxElement}</Box>

        {/* Label abajo */}
        {(label || labelIcon || useIconAsLabel) && (
          <Box mt={1}>{renderCustomLabel()}</Box>
        )}

        {/* Helper text */}
        {finalHelperText && <FormHelperText>{finalHelperText}</FormHelperText>}
      </FormControl>
    );
  }

  // Label a la izquierda o derecha (comportamiento normal con FormControlLabel)
  const labelPlacement = labelPosition === "left" ? "start" : "end";

  return (
    <FormControl error={!!error} disabled={disabled} sx={containerSx}>
      <FormControlLabel
        control={checkboxElement}
        label={renderCustomLabel()}
        labelPlacement={labelPlacement}
        disabled={disabled}
        required={required}
      />

      {/* Helper text */}
      {finalHelperText && (
        <FormHelperText sx={{ ml: labelPosition === "left" ? 0 : 4 }}>
          {finalHelperText}
        </FormHelperText>
      )}
    </FormControl>
  );
};

export default CustomCheckbox;
