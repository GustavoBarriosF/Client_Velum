"use client";

import React from "react";
import { IconButton, Tooltip, CircularProgress } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import * as Tabler from "@tabler/icons-react";

/**
 * Resolve Tabler Icon
 */
const resolveIcon = (icon) => {
  if (!icon) return Tabler.IconDots;
  if (typeof icon === "string") return Tabler[icon] || Tabler.IconDots;
  return icon;
};

/**
 * Tamaños personalizados
 */
function resolveButtonSize(size) {
  switch (size) {
    case "xsmall":
      return { dim: 28, spinner: 14, icon: 18 };
    case "small":
      return { dim: 38, spinner: 20, icon: 22 };
    case "medium":
      return { dim: 48, spinner: 26, icon: 28 };
    case "large":
      return { dim: 52, spinner: 34, icon: 36 };
    default:
      return { dim: 48, spinner: 26, icon: 28 };
  }
}

/**
 * Resolver radios
 */
function resolveRadius(r) {
  if (typeof r === "number") return r;
  const map = { none: 0, sm: 6, md: 10, lg: 14, xl: 18, full: 9999 };
  return map[r] ?? 10;
}

/**
 * IconButtonCustomer
 *
 * Props:
 * - icon: string o componente Tabler
 * - color: palette key (primary, secondary, etc.)
 * - variant: 'contained' | 'outlined' | 'soft'
 * - size: 'xsmall' | 'small' | 'medium' | 'large'
 * - rounded: nivel de borde redondeado
 * - circular: botón redondo
 * - square: cuadrado perfecto (dim x dim)
 * - tooltip: texto del tooltip
 * - loading: muestra spinner
 * - iconProps: props extra para el ícono
 */
export default function IconButtonCustomer({
  icon,
  color = "primary",
  variant = "outlined",
  size = "medium",
  rounded = "md",
  circular = false,
  square = false,
  tooltip,
  loading = false,
  iconProps,
  sx,
  ...muiProps
}) {
  const theme = useTheme();
  const Icon = resolveIcon(icon);

  const radius = resolveRadius(rounded);
  const { dim, spinner, icon: iconSize } = resolveButtonSize(size);

  const content = loading ? (
    <CircularProgress size={spinner} />
  ) : (
    <Icon size={iconSize} {...(iconProps || {})} />
  );

  const btn = (
    <IconButton
      disabled={loading || muiProps.disabled}
      sx={{
        borderRadius: circular ? "50% !important" : `${radius}px !important`,
        width: circular || square ? dim : undefined,
        height: circular || square ? dim : undefined,
        fontSize: iconSize,
        marginLeft: 0.25,
        marginRight: 0.25,
        padding: 0.5,
        bgcolor:
          variant === "contained"
            ? theme.palette[color].main
            : variant === "soft"
            ? theme.palette[color].light
            : "transparent",
        color:
          variant === "contained"
            ? theme.palette.common.white
            : variant === "soft"
            ? theme.palette[color].dark
            : theme.palette[color].main,
        border:
          variant === "outlined"
            ? `1px solid ${theme.palette[color].main}`
            : "none",
        transition: "all .15s ease-in-out",
        "&:hover": {
          bgcolor:
            variant === "contained"
              ? theme.palette[color].dark
              : variant === "soft"
              ? theme.palette[color].light
              : theme.palette.action.hover,
        },
        ...sx,
      }}
      {...muiProps}
    >
      {content}
    </IconButton>
  );

  return tooltip ? (
    <Tooltip
      title={tooltip}
      slotProps={{
        tooltip: {
          sx: {
            bgcolor: "#07ff72",
            color: "#122034",
          },
        },
      }}
    >
      {btn}
    </Tooltip>
  ) : (
    btn
  );
}
