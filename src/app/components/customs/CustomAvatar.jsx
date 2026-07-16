import React, { useState, useRef } from "react";
import {
  Avatar,
  Box,
  Typography,
  IconButton,
  Tooltip,
  Badge,
  CircularProgress,
  Fab,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  HelpOutline,
  Person,
  Edit,
  Delete,
  Upload,
  Man,
  Woman,
} from "@mui/icons-material";

const CustomAvatar = ({
  // Propiedades básicas
  src = null, // URL o base64 de la imagen
  name = "", // Nombre para generar iniciales
  gender = "neutral", // 'male', 'female', 'neutral'
  customIcon = null, // ✨ NUEVO: Ícono personalizado (tiene prioridad sobre gender)

  // Label configuración
  label = "",
  labelPosition = "bottom", // 'top', 'bottom', 'left', 'right'
  labelIcon = null,
  useIconAsLabel = false,
  iconAsLabel = null,

  // Tooltip informativo
  tooltipText = "",
  tooltipIcon = <HelpOutline />,
  showTooltip = false,

  // Funcionalidades
  clickable = true, // Permite click para cambiar
  showEditButton = true, // Mostrar botón de editar
  allowDelete = false, // Permitir eliminar avatar

  // Estados
  loading = false,
  error = "",
  success = false,
  helperText = "",

  // Configuración visual
  size = "large", // 'small', 'medium', 'large', 'xlarge'
  variant = "circular", // 'circular', 'rounded', 'square'
  sx = {},

  // Eventos
  onChange = () => {}, // Callback cuando cambia la imagen
  onDelete = () => {}, // Callback cuando se elimina
  onClick = () => {}, // Callback para click personalizado

  // Configuración de archivo
  acceptedFormats = "image/*",
  maxFileSize = 5 * 1024 * 1024, // 5MB por defecto

  // Contenedor
  containerSx = {},

  ...otherProps
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [isLoading, setIsLoading] = useState(loading);
  const fileInputRef = useRef(null);

  // Configuración de tamaños
  const sizeConfig = {
    small: {
      width: 40,
      height: 40,
      fontSize: "1rem",
      editButton: "small",
      editIcon: 16,
      iconMultiplier: 1.5,
    },
    medium: {
      width: 56,
      height: 56,
      fontSize: "1.25rem",
      editButton: "medium",
      editIcon: 20,
      iconMultiplier: 1.5,
    },
    large: {
      width: 80,
      height: 80,
      fontSize: "1.75rem",
      editButton: "medium",
      editIcon: 24,
      iconMultiplier: 1.5,
    },
    xlarge: {
      width: 120,
      height: 120,
      fontSize: "2.5rem",
      editButton: "large",
      editIcon: 28,
      iconMultiplier: 1.5,
    },
  };

  const currentSize = sizeConfig[size] || sizeConfig.large;

  // Generar iniciales del nombre
  const getInitials = (fullName) => {
    if (!fullName || typeof fullName !== "string") return "";
    return fullName
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Obtener icono por género
  const getGenderIcon = () => {
    const iconSize = currentSize.editIcon * currentSize.iconMultiplier;
    switch (gender.toLowerCase()) {
      case "male":
      case "hombre":
      case "m":
        return <Man sx={{ fontSize: iconSize }} />;
      case "female":
      case "mujer":
      case "f":
        return <Woman sx={{ fontSize: iconSize }} />;
      default:
        return <Person sx={{ fontSize: iconSize }} />;
    }
  };

  // ✨ NUEVO: Obtener ícono personalizado con tamaño apropiado
  const getCustomIcon = () => {
    if (!customIcon || !React.isValidElement(customIcon)) return null;

    const iconSize = currentSize.editIcon * currentSize.iconMultiplier;

    // Clonar el elemento y agregar el tamaño
    return React.cloneElement(customIcon, {
      sx: {
        fontSize: iconSize,
        ...customIcon.props?.sx,
      },
    });
  };

  // Determinar qué mostrar en el avatar
  const getAvatarContent = () => {
    // Si hay imagen (src o base64)
    if (src) {
      return { type: "image", content: src };
    }

    // Si hay nombre, mostrar iniciales
    if (name) {
      const initials = getInitials(name);
      if (initials) {
        return { type: "initials", content: initials };
      }
    }

    // ✨ NUEVO: Si hay ícono personalizado, usarlo
    if (customIcon && React.isValidElement(customIcon)) {
      return { type: "icon", content: getCustomIcon() };
    }

    // Por defecto, mostrar icono según género
    return { type: "icon", content: getGenderIcon() };
  };

  // Manejar selección de archivo
  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validar tamaño
    if (file.size > maxFileSize) {
      console.warn(
        `Archivo muy grande. Máximo: ${maxFileSize / (1024 * 1024)}MB`
      );
      return;
    }

    setIsLoading(true);

    try {
      // Convertir a base64
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target.result;
        onChange({
          type: "upload",
          file: file,
          base64: base64,
          name: file.name,
        });
        setIsLoading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error al leer archivo:", error);
      setIsLoading(false);
    }

    // Limpiar input
    event.target.value = "";
  };

  // Manejar click en avatar
  const handleAvatarClick = (event) => {
    if (!clickable || isLoading) return;

    onClick(event);

    if (showEditButton) {
      setAnchorEl(event.currentTarget);
    } else {
      // Si no hay menú, abrir directamente el selector de archivos
      fileInputRef.current?.click();
    }
  };

  // Cerrar menú
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Subir nueva imagen
  const handleUpload = () => {
    fileInputRef.current?.click();
    handleMenuClose();
  };

  // Eliminar avatar
  const handleDelete = () => {
    onDelete();
    handleMenuClose();
  };

  // Renderizar label con tooltip
  const renderLabel = () => {
    if (!label && !labelIcon && !useIconAsLabel) return null;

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

  const avatarContent = getAvatarContent();
  const finalHelperText =
    error || helperText || (success ? "✓ Avatar actualizado" : "");

  // Crear el avatar principal
  const avatarElement = (
    <Box position="relative" display="inline-block">
      {/* Avatar principal */}
      <Avatar
        src={avatarContent.type === "image" ? avatarContent.content : undefined}
        variant={variant}
        sx={{
          width: currentSize.width,
          height: currentSize.height,
          fontSize: currentSize.fontSize,
          cursor: clickable ? "pointer" : "default",
          transition: "all 0.2s ease",
          border: error
            ? "2px solid"
            : success
            ? "2px solid"
            : "2px solid transparent",
          borderColor: error
            ? "error.main"
            : success
            ? "success.main"
            : "transparent",
          "&:hover": clickable
            ? {
                transform: "scale(1.05)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              }
            : {},
          ...sx,
        }}
        onClick={handleAvatarClick}
        {...otherProps}
      >
        {avatarContent.type === "initials" && avatarContent.content}
        {avatarContent.type === "icon" && avatarContent.content}
      </Avatar>

      {/* Loading overlay */}
      {isLoading && (
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          display="flex"
          alignItems="center"
          justifyContent="center"
          bgcolor="rgba(0,0,0,0.5)"
          borderRadius={
            variant === "circular" ? "50%" : variant === "rounded" ? 1 : 0
          }
        >
          <CircularProgress size={currentSize.width * 0.3} color="primary" />
        </Box>
      )}

      {/* Botón de editar */}
      {showEditButton && clickable && !isLoading && (
        <Fab
          size="small"
          color="primary"
          sx={{
            position: "absolute",
            bottom: -8,
            right: -8,
            width: 32,
            height: 32,
            minHeight: 32,
            boxShadow: 2,
          }}
          onClick={(e) => {
            e.stopPropagation();
            setAnchorEl(e.currentTarget);
          }}
        >
          <Edit sx={{ fontSize: 16 }} />
        </Fab>
      )}

      {/* Badge de estado */}
      {(error || success) && (
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          badgeContent={
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                bgcolor: error ? "error.main" : "success.main",
                border: "2px solid white",
              }}
            />
          }
        />
      )}
    </Box>
  );

  // Input de archivo oculto
  const fileInput = (
    <input
      ref={fileInputRef}
      type="file"
      accept={acceptedFormats}
      onChange={handleFileSelect}
      style={{ display: "none" }}
    />
  );

  // Menú de opciones
  const optionsMenu = (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={handleMenuClose}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      transformOrigin={{ vertical: "bottom", horizontal: "right" }}
    >
      <MenuItem onClick={handleUpload}>
        <ListItemIcon>
          <Upload fontSize="small" />
        </ListItemIcon>
        <ListItemText>Subir nueva imagen</ListItemText>
      </MenuItem>

      {allowDelete && src && (
        <MenuItem onClick={handleDelete} sx={{ color: "error.main" }}>
          <ListItemIcon>
            <Delete fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Eliminar avatar</ListItemText>
        </MenuItem>
      )}
    </Menu>
  );

  // Renderizado según posición del label
  const renderWithLabel = () => {
    const labelElement = renderLabel();

    if (!labelElement) {
      return (
        <Box sx={containerSx}>
          {avatarElement}
          {fileInput}
          {optionsMenu}
          {finalHelperText && (
            <Typography
              variant="caption"
              color={
                error
                  ? "error.main"
                  : success
                  ? "success.main"
                  : "text.secondary"
              }
              sx={{ mt: 1, display: "block", textAlign: "center" }}
            >
              {finalHelperText}
            </Typography>
          )}
        </Box>
      );
    }

    switch (labelPosition) {
      case "top":
        return (
          <Box sx={{ textAlign: "center", ...containerSx }}>
            {labelElement}
            <Box sx={{ mt: 1 }}>{avatarElement}</Box>
            {finalHelperText && (
              <Typography
                variant="caption"
                color={
                  error
                    ? "error.main"
                    : success
                    ? "success.main"
                    : "text.secondary"
                }
                sx={{ mt: 1, display: "block" }}
              >
                {finalHelperText}
              </Typography>
            )}
            {fileInput}
            {optionsMenu}
          </Box>
        );

      case "bottom":
        return (
          <Box sx={{ textAlign: "center", ...containerSx }}>
            {avatarElement}
            <Box sx={{ mt: 1 }}>{labelElement}</Box>
            {finalHelperText && (
              <Typography
                variant="caption"
                color={
                  error
                    ? "error.main"
                    : success
                    ? "success.main"
                    : "text.secondary"
                }
                sx={{ mt: 1, display: "block" }}
              >
                {finalHelperText}
              </Typography>
            )}
            {fileInput}
            {optionsMenu}
          </Box>
        );

      case "left":
        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              ...containerSx,
            }}
          >
            <Box sx={{ minWidth: "fit-content" }}>{labelElement}</Box>
            <Box>
              {avatarElement}
              {finalHelperText && (
                <Typography
                  variant="caption"
                  color={
                    error
                      ? "error.main"
                      : success
                      ? "success.main"
                      : "text.secondary"
                  }
                  sx={{ mt: 1, display: "block", textAlign: "center" }}
                >
                  {finalHelperText}
                </Typography>
              )}
            </Box>
            {fileInput}
            {optionsMenu}
          </Box>
        );

      case "right":
        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              ...containerSx,
            }}
          >
            <Box>
              {avatarElement}
              {finalHelperText && (
                <Typography
                  variant="caption"
                  color={
                    error
                      ? "error.main"
                      : success
                      ? "success.main"
                      : "text.secondary"
                  }
                  sx={{ mt: 1, display: "block", textAlign: "center" }}
                >
                  {finalHelperText}
                </Typography>
              )}
            </Box>
            <Box sx={{ minWidth: "fit-content" }}>{labelElement}</Box>
            {fileInput}
            {optionsMenu}
          </Box>
        );

      default:
        return renderWithLabel();
    }
  };

  return renderWithLabel();
};

export default CustomAvatar;
