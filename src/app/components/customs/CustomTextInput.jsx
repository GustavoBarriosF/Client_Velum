import React, { useState, useRef } from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
  Box,
  Typography,
  Button,
  Tooltip,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Clear,
  HelpOutline,
} from "@mui/icons-material";

const CustomTextInput = ({
  // Propiedades básicas
  value = "",
  onChange = () => {},
  placeholder = "",
  type = "text",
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
  tooltipIcon = <HelpOutline style={{ width: 14, height: 14 }} />,
  showTooltip = false,

  // Botones y funcionalidades
  showClearButton = false,
  showPasswordToggle = false,

  // Botones adicionales
  leftButton = null,
  rightButton = null,

  // Estilos y estados
  error = "",
  success = false,
  helperText = "",

  // Eventos adicionales
  onClear = () => {},
  onLeftButtonClick = () => {},
  onRightButtonClick = () => {},

  // Configuración de Material-UI
  variant = "outlined", // 'outlined', 'filled', 'standard'
  size = "medium", // 'small', 'medium'
  fullWidth = true,
  sx = {},
  ...otherProps
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef(null);

  // Determinar si mostrar el toggle de contraseña
  const shouldShowPasswordToggle = type === "password" || showPasswordToggle;

  // Determinar el tipo actual del input
  const currentInputType = type === "password" && showPassword ? "text" : type;

  // Manejar el clear
  const handleClear = () => {
    onChange({ target: { value: "" } });
    onClear();
    inputRef.current?.focus();
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Determinar el mensaje de ayuda
  const finalHelperText = error || helperText || (success ? "✓ Válido" : "");

  // Crear adornos (iconos/botones) para el input
  const startAdornment = () => {
    const elements = [];

    if (leftButton) {
      elements.push(
        <InputAdornment position="start" key="left-button">
          {React.isValidElement(leftButton) ? (
            <IconButton
              onClick={onLeftButtonClick}
              disabled={disabled}
              size={size}
            >
              {leftButton}
            </IconButton>
          ) : (
            <Button
              onClick={onLeftButtonClick}
              disabled={disabled}
              size={size}
              variant="text"
            >
              {leftButton}
            </Button>
          )}
        </InputAdornment>
      );
    }

    return elements.length > 0 ? elements : null;
  };

  const endAdornment = () => {
    const elements = [];

    // Clear button
    if (showClearButton && value && !disabled) {
      elements.push(
        <IconButton
          key="clear"
          onClick={handleClear}
          disabled={disabled}
          size={size}
        >
          <Clear />
        </IconButton>
      );
    }

    // Password toggle
    if (shouldShowPasswordToggle) {
      elements.push(
        <IconButton
          key="password-toggle"
          onClick={togglePasswordVisibility}
          disabled={disabled}
          size={size}
        >
          {showPassword ? <VisibilityOff /> : <Visibility />}
        </IconButton>
      );
    }

    // Right button
    if (rightButton) {
      elements.push(
        React.isValidElement(rightButton) ? (
          <IconButton
            key="right-button"
            onClick={onRightButtonClick}
            disabled={disabled}
            size={size}
          >
            {rightButton}
          </IconButton>
        ) : (
          <Button
            key="right-button"
            onClick={onRightButtonClick}
            disabled={disabled}
            size={size}
            variant="text"
          >
            {rightButton}
          </Button>
        )
      );
    }

    return elements.length > 0 ? (
      <InputAdornment position="end">{elements}</InputAdornment>
    ) : null;
  };

  // Renderizar label simple para TextField
  const getSimpleLabel = () => {
    if (useIconAsLabel) return "";
    return label + (required ? " *" : "");
  };

  // Renderizar label completo con iconos y tooltip
  const renderCustomLabel = () => {
    if (!label && !labelIcon && !useIconAsLabel) return null;

    return (
      <Box
        display="flex"
        alignItems="center"
        gap={1}
        mb={1}
        mt={1}
        color={error ? "error.main" : success ? "success.main" : "text.primary"}
      >
        {/* Icono del label */}
        {labelIcon && labelIcon}

        {/* Solo icono como label */}
        {useIconAsLabel && iconAsLabel && iconAsLabel}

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

  // Si el label va a la izquierda
  if (labelPosition === "left") {
    return (
      <Box display="flex" alignItems="flex-start" gap={2} sx={sx} mt={1} mb={1}>
        {/* Label personalizado a la izquierda */}
        {(label || labelIcon || useIconAsLabel) && (
          <Box
            minWidth="150px"
            display="flex"
            alignItems="center"
            sx={{ mt: size === "small" ? 1 : 1.5, mb: 1 }}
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
          inputRef={inputRef}
          type={currentInputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          variant={variant}
          size={size}
          fullWidth={fullWidth}
          error={!!error}
          helperText={finalHelperText}
          color={success ? "success" : "primary"}
          InputProps={{
            startAdornment: startAdornment(),
            endAdornment: endAdornment(),
          }}
          {...otherProps}
        />
      </Box>
    );
  }

  // Label arriba (comportamiento normal)
  return (
    <Box gap={2} sx={sx} mt={1} mb={1}>
      {/* Label personalizado arriba */}
      {renderCustomLabel()}

      {/* TextField */}
      <TextField
        inputRef={inputRef}
        type={currentInputType}
        label={renderCustomLabel() ? "" : getSimpleLabel()}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        error={!!error}
        helperText={finalHelperText}
        color={success ? "success" : "primary"}
        InputProps={{
          startAdornment: startAdornment(),
          endAdornment: endAdornment(),
        }}
        {...otherProps}
      />
    </Box>
  );
};

export default CustomTextInput;
