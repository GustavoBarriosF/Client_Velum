'use client';

import React from 'react';
import { Button, CircularProgress, Stack } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import * as Tabler from '@tabler/icons-react';

const resolveIcon = (icon) => {
  if (!icon) return null;
  if (typeof icon === 'string') return Tabler[icon] || null;
  return icon;
};

function resolveRadius(r) {
  if (typeof r === 'number') return r;
  const map = { none: 0, sm: 6, md: 10, lg: 14, xl: 18, full: 9999 };
  return map[r] ?? 10;
}

function resolveButtonSize(size) {
  switch (size) {
    case 'xsmall':
      return { spinner: 12, icon: 16, padding: '2px 10px' };
    case 'small':
      return { spinner: 16, icon: 18, padding: '4px 14px' };
    case 'large':
      return { spinner: 22, icon: 22, padding: '8px 22px' };
    case 'medium':
    default:
      return { spinner: 20, icon: 20, padding: '6px 16px' };
  }
}

/**
 * ButtonCustomer
 *
 * Props:
 * - iconLeft, iconRight: string o componente Tabler
 * - rounded: none | sm | md | lg | xl | full | número
 * - size: xsmall | small | medium | large
 * - loading: bool
 * - fullWidth: bool
 */
export default function ButtonCustomer({
  children,
  iconLeft,
  iconRight,
  color = 'primary',
  variant = 'contained',
  size = 'medium',
  rounded = 'md',
  loading = false,
  fullWidth = false,
  iconProps,
  iconLeftProps,
  iconRightProps,
  sx,
  ...muiProps
}) {
  const theme = useTheme();

  const LeftIcon = resolveIcon(iconLeft);
  const RightIcon = resolveIcon(iconRight);
  const radius = resolveRadius(rounded);
  const { spinner, icon, padding } = resolveButtonSize(size);

  return (
    <Button
      color={color}
      variant={variant}
      size={size === 'xsmall' ? 'small' : size} // MUI no reconoce xsmall → usamos small internamente
      fullWidth={fullWidth}
      disabled={loading || muiProps.disabled}
      sx={{
        borderRadius: `${radius}px !important`, // 👈 Forzamos radio
        padding,
        gap: 1,
        ...sx,
      }}
      {...muiProps}
    >
      {loading ? (
        <CircularProgress size={spinner} color="inherit" />
      ) : (
        <Stack direction="row" alignItems="center" spacing={1}>
          {LeftIcon && <LeftIcon size={icon} {...(iconProps || {})} {...(iconLeftProps || {})} />}
          <span>{children}</span>
          {RightIcon && (
            <RightIcon size={icon} {...(iconProps || {})} {...(iconRightProps || {})} />
          )}
        </Stack>
      )}
    </Button>
  );
}
