import React from "react";
import {
  Switch,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Box,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";
import { HelpOutline } from "@mui/icons-material";

const CustomSwitch = ({
  // Propiedades básicas
  checked = false,
  onChange = () => {},
  disabled = false,
  required = false,

  // Label configuración
  label = "",
  labelPosition = "right", // 'right', 'left', 'top', 'bottom'
  labelIcon = null,
  useIconAsLabel = false,
  iconAsLabel = null,

  // Tooltip informativo
  tooltipText = "",
  tooltipIcon = <HelpOutline style={{ width: 14, height: 14 }} />,
  showTooltip = false,

  // Estilos y estados
  error = "",
  success = false,
  helperText = "",

  // Configuración de Material-UI
  color = "primary", // 'primary', 'secondary', 'success', 'error', 'warning'
  size = "medium", // 'small', 'medium'
  sx = {},

  // Configuración específica del switch
  track = true, // Mostrar el track del switch
  thumbIcon = null, // Icono en el thumb del switch

  // Labels dinámicos para estados
  onLabel = null, // Texto cuando está activado
  offLabel = null, // Texto cuando está desactivado

  // Contenedor
  containerSx = {},

  ...otherProps
}) => {
  // Manejar el cambio
  const handleChange = (event) => {
    onChange(event);
  };

  // Determinar el mensaje de ayuda
  const finalHelperText =
    error || helperText || (success ? "✓ Configuración guardada" : "");

  // Determinar el label dinámico
  const getDynamicLabel = () => {
    if (onLabel && offLabel) {
      return checked ? onLabel : offLabel;
    }
    return label;
  };

  // Renderizar label completo con iconos y tooltip
  const renderCustomLabel = () => {
    const dynamicLabel = getDynamicLabel();

    if (!dynamicLabel && !labelIcon && !useIconAsLabel) return "";

    return (
      <Box
        display="flex"
        alignItems="center"
        gap={1}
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
        {!useIconAsLabel && dynamicLabel && (
          <Typography
            component="span"
            sx={{
              fontSize: size === "small" ? "0.875rem" : "1rem",
              fontWeight: checked ? 600 : 400, // Enfatizar cuando esté activo
              transition: "font-weight 0.2s ease",
            }}
          >
            {dynamicLabel}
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

  // Crear el switch con props personalizadas
  const switchElement = (
    <Switch
      checked={checked}
      onChange={handleChange}
      disabled={disabled}
      required={required}
      color={error ? "error" : success ? "success" : color}
      size={size}
      sx={{
        ...sx,
        // Añadir indicador visual para estado de error
        ...(error && {
          "& .MuiSwitch-track": {
            backgroundColor: "error.light",
          },
        }),
        // Indicador visual para estado de success
        ...(success &&
          checked && {
            "& .MuiSwitch-track": {
              backgroundColor: "success.light",
            },
          }),
      }}
      {...otherProps}
    />
  );

  // Si el label va en diferentes posiciones
  if (labelPosition === "top") {
    return (
      <FormControl error={!!error} disabled={disabled} sx={containerSx}>
        {/* Label arriba */}
        {(label || labelIcon || useIconAsLabel || onLabel || offLabel) && (
          <Box mb={1}>{renderCustomLabel()}</Box>
        )}

        {/* Switch */}
        <Box>{switchElement}</Box>

        {/* Helper text */}
        {finalHelperText && <FormHelperText>{finalHelperText}</FormHelperText>}
      </FormControl>
    );
  }

  if (labelPosition === "bottom") {
    return (
      <FormControl error={!!error} disabled={disabled} sx={containerSx}>
        {/* Switch */}
        <Box>{switchElement}</Box>

        {/* Label abajo */}
        {(label || labelIcon || useIconAsLabel || onLabel || offLabel) && (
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
        control={switchElement}
        label={renderCustomLabel()}
        labelPlacement={labelPlacement}
        disabled={disabled}
        required={required}
        sx={{
          // Añadir animaciones suaves
          transition: "all 0.2s ease",
          // Destacar cuando está activo
          ...(checked && {
            "& .MuiFormControlLabel-label": {
              color: success
                ? "success.main"
                : error
                ? "error.main"
                : `${color}.main`,
            },
          }),
        }}
      />

      {/* Helper text */}
      {finalHelperText && (
        <FormHelperText sx={{ ml: labelPosition === "left" ? 0 : 5 }}>
          {finalHelperText}
        </FormHelperText>
      )}
    </FormControl>
  );
};

export default CustomSwitch;
