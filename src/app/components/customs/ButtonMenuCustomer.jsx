"use client";

import React from "react";
import {
  Button,
  Menu,
  MenuItem,
  Divider,
  ListItemIcon,
  ListItemText,
  Chip,
  Tooltip,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { resolveTablerIcon } from "@/utils/icons";

/* ---------------- helpres de iconos y tamaños ---------------- */

const resolveRadius = (r) => {
  if (typeof r === "number") return r;
  const map = { none: 0, sm: 6, md: 10, lg: 14, xl: 18, full: 9999 };
  return map[r] ?? 10;
};

// Ajustes de padding / tamaños para que luzca como ButtonCustomer
function resolveButtonSize(size) {
  switch (size) {
    case "xsmall":
      return { padding: "2px 10px", icon: 16 };
    case "small":
      return { padding: "4px 14px", icon: 18 };
    case "large":
      return { padding: "8px 22px", icon: 22 };
    case "medium":
    default:
      return { padding: "6px 16px", icon: 20 };
  }
}

/* ---------------------- componente principal ---------------------- */

/**
 * ButtonMenuCustomer
 *
 * Props:
 * - label: texto del botón
 * - iconLeft, iconRight: string o componente Tabler
 * - items: array de ítems del menú:
 *   [
 *     { label, icon, onClick, disabled, danger, badge:'Nuevo', shortcut:'Ctrl+K', keepOpen:false, href, target }
 *     { divider: true },
 *     { header: 'Sección' } // subtítulo no clickable
 *   ]
 * - color: 'primary' | 'secondary' | etc (palette key)
 * - variant: 'contained' | 'outlined' | 'text'
 * - size: 'xsmall' | 'small' | 'medium' | 'large'
 * - rounded: 'none'|'sm'|'md'|'lg'|'xl'|'full'|number
 * - fullWidth: bool
 * - menuWidth: ancho mínimo del menú (px)  [auto]
 * - menuMaxHeight: alto máx. con scroll     [360]
 * - dense: compactar items (alto menor)
 * - tooltip: texto hover para el botón
 */
export default function ButtonMenuCustomer({
  label = "Menú",
  iconLeft = "IconTools",
  iconRight = "IconChevronDown",
  items = [],
  color = "primary",
  variant = "contained",
  size = "medium",
  rounded = "md",
  fullWidth = false,
  menuWidth,
  menuMaxHeight = 360,
  dense = false,
  tooltip,
  sx,
  ...muiProps
}) {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const LeftIcon = resolveTablerIcon(iconLeft);
  const RightIcon = resolveTablerIcon(iconRight);

  const radius = resolveRadius(rounded);
  const { padding, icon: iconSize } = resolveButtonSize(size);

  const btn = (
    <Button
      color={color}
      variant={variant}
      size={size === "xsmall" ? "small" : size}
      fullWidth={fullWidth}
      onClick={(e) => setAnchorEl(e.currentTarget)}
      endIcon={RightIcon ? <RightIcon size={iconSize} /> : null}
      startIcon={LeftIcon ? <LeftIcon size={iconSize} /> : null}
      sx={{
        borderRadius: `${radius}px !important`, // importante para no heredar pill-radius
        padding,
        marginLeft: 0.25,
        marginRight: 0.25,
        textTransform: "none",
        gap: 1,
        ...sx,
      }}
      {...muiProps}
    >
      {label}
    </Button>
  );

  return (
    <>
      {tooltip ? (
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
      )}

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        PaperProps={{
          sx: {
            minWidth: menuWidth || anchorEl?.offsetWidth, // mismo ancho del botón por defecto
            maxHeight: menuMaxHeight,
            borderRadius: 2,
            overflowY: "auto",
          },
        }}
      >
        {items.map((it, idx) => {
          // Separador
          if (it?.divider) return <Divider key={`d-${idx}`} />;

          // Encabezado de sección
          if (it?.header) {
            return (
              <MenuItem
                key={`h-${idx}`}
                disabled
                sx={{ opacity: 0.8, fontWeight: 600 }}
              >
                {it.header}
              </MenuItem>
            );
          }

          const ItemIcon = resolveTablerIcon(it?.icon);
          const danger = Boolean(it?.danger);
          const disabled = Boolean(it?.disabled);

          const colorText = danger ? theme.palette.error.main : undefined;

          return (
            <MenuItem
              key={`i-${idx}`}
              disabled={disabled}
              dense={dense}
              onClick={() => {
                // href como acción rápida
                if (it?.href) {
                  if (it?.target) window.open(it.href, it.target);
                  else window.location.href = it.href;
                }
                it?.onClick && it.onClick();
                if (!it?.keepOpen) setAnchorEl(null);
              }}
              sx={{
                py: dense ? 0.75 : 1,
                ...(danger && { color: colorText }),
              }}
            >
              {ItemIcon && (
                <ListItemIcon
                  sx={{ minWidth: 32, color: danger ? colorText : "inherit" }}
                >
                  <ItemIcon size={18} />
                </ListItemIcon>
              )}

              <ListItemText
                primary={it?.label}
                primaryTypographyProps={{ noWrap: true }}
              />

              {/* Badge “Nuevo” u otro texto corto */}
              {it?.badge && (
                <Chip
                  label={it.badge}
                  size="small"
                  sx={{
                    ml: 1,
                    bgcolor: theme.palette.success.light,
                    color: theme.palette.success.dark,
                    height: 20,
                  }}
                />
              )}

              {/* Atajo / info a la derecha */}
              {it?.shortcut && (
                <span style={{ marginLeft: 8, opacity: 0.6, fontSize: 12 }}>
                  {it.shortcut}
                </span>
              )}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
}
