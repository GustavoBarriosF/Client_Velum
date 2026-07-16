import React from 'react';
import {
  Box,
  CircularProgress,
  LinearProgress,
  Skeleton,
  Typography,
  Backdrop,
  Card,
  CardContent,
  Stack,
  Fade,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { keyframes } from '@emotion/react';

// Animaciones personalizadas
const pulse = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.5; }
  100% { opacity: 1; }
`;

const bounce = keyframes`
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
`;

const wave = keyframes`
  0%, 60%, 100% { transform: initial; }
  30% { transform: translateY(-15px); }
`;

const CustomLoading = ({
  // Propiedades básicas
  loading = true,
  type = 'circular', // 'circular', 'linear', 'skeleton', 'overlay', 'card', 'dots', 'bars', 'wave'

  // Configuración visual
  size = 'medium', // 'small', 'medium', 'large', 'xlarge'
  color = 'primary', // palette colors
  variant = 'indeterminate', // 'determinate', 'indeterminate'
  value = 0, // para progress determinado (0-100)

  // Texto y mensajes
  message = '',
  submessage = '',
  showMessage = false,

  // Layout y posicionamiento
  overlay = false, // mostrar como overlay
  backdrop = false, // backdrop completo
  fullScreen = false, // pantalla completa
  center = true, // centrar contenido

  // Skeleton específico
  skeletonLines = 3,
  skeletonWidth = '100%',
  skeletonHeight = 'auto',

  // Dots específico
  dotsCount = 3,

  // Contenedor
  containerSx = {},
  sx = {},

  // Children (para wrappear contenido)
  children,

  ...otherProps
}) => {
  const theme = useTheme();

  // Configuración de tamaños
  const sizeConfig = {
    small: {
      circular: 24,
      linear: 4,
      skeleton: 20,
      dots: 10,
      bars: 20,
      fontSize: '0.875rem',
      spacing: 1,
    },
    medium: {
      circular: 40,
      linear: 6,
      skeleton: 28,
      dots: 18,
      bars: 30,
      fontSize: '1rem',
      spacing: 1.5,
    },
    large: {
      circular: 56,
      linear: 8,
      skeleton: 36,
      dots: 26,
      bars: 40,
      fontSize: '1.125rem',
      spacing: 2,
    },
    xlarge: {
      circular: 72,
      linear: 10,
      skeleton: 44,
      dots: 34,
      bars: 50,
      fontSize: '1.25rem',
      spacing: 2.5,
    },
  };

  const currentSize = sizeConfig[size] || sizeConfig.medium;

  // Si no está loading, mostrar children si existen
  if (!loading) {
    return children || null;
  }

  // Contenido del loading según el tipo
  const renderLoadingContent = () => {
    switch (type) {
      case 'circular':
        return (
          <CircularProgress
            variant={variant}
            value={variant === 'determinate' ? value : undefined}
            size={currentSize.circular}
            color={color}
            sx={sx}
          />
        );

      case 'linear':
        return (
          <Box sx={{ width: '100%', ...sx }}>
            <LinearProgress
              variant={variant}
              value={variant === 'determinate' ? value : undefined}
              color={color}
              sx={{ height: currentSize.linear, borderRadius: 1 }}
            />
          </Box>
        );

      case 'skeleton':
        return (
          <Box sx={{ width: skeletonWidth, ...sx }}>
            {Array.from({ length: skeletonLines }, (_, index) => (
              <Skeleton
                key={index}
                variant="rectangular"
                animation="wave"
                width={index === skeletonLines - 1 ? '60%' : '100%'}
                height={skeletonHeight === 'auto' ? currentSize.skeleton : skeletonHeight}
                sx={{
                  mb: index < skeletonLines - 1 ? 1 : 0,
                  borderRadius: 1,
                  bgcolor: 'grey.300',
                }}
              />
            ))}
          </Box>
        );

      case 'dots':
        return (
          <Stack direction="row" spacing={0.5} sx={sx}>
            {Array.from({ length: dotsCount }, (_, index) => (
              <Box
                key={index}
                sx={{
                  width: currentSize.dots,
                  height: currentSize.dots,
                  bgcolor: theme.palette[color].main,
                  borderRadius: '50%',
                  animation: `${bounce} 1.4s ease-in-out infinite both`,
                  animationDelay: `${index * 0.16}s`,
                }}
              />
            ))}
          </Stack>
        );

      case 'bars':
        return (
          <Stack direction="row" spacing={0.5} alignItems="end" sx={sx}>
            {Array.from({ length: 4 }, (_, index) => (
              <Box
                key={index}
                sx={{
                  width: 4,
                  height: currentSize.bars,
                  bgcolor: theme.palette[color].main,
                  borderRadius: 1,
                  animation: `${wave} 1.2s ease-in-out infinite`,
                  animationDelay: `${index * 0.1}s`,
                }}
              />
            ))}
          </Stack>
        );

      case 'wave':
        return (
          <Stack direction="row" spacing={0.5} alignItems="center" sx={sx}>
            {Array.from({ length: 5 }, (_, index) => (
              <Box
                key={index}
                sx={{
                  width: 6,
                  height: 6,
                  bgcolor: theme.palette[color].main,
                  borderRadius: '50%',
                  animation: `${wave} 1.4s ease-in-out infinite`,
                  animationDelay: `${index * 0.2}s`,
                }}
              />
            ))}
          </Stack>
        );

      case 'card':
        return (
          <Card
            elevation={2}
            sx={{
              minWidth: 200,
              ...sx,
            }}
          >
            <CardContent>
              <Stack spacing={currentSize.spacing} alignItems="center">
                <CircularProgress size={currentSize.circular} color={color} />
                {(message || showMessage) && (
                  <Typography
                    variant="body1"
                    color="text.primary"
                    sx={{ fontSize: currentSize.fontSize, fontWeight: 500 }}
                  >
                    {message || 'Cargando...'}
                  </Typography>
                )}
                {submessage && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: currentSize.fontSize * 0.875 }}
                  >
                    {submessage}
                  </Typography>
                )}
              </Stack>
            </CardContent>
          </Card>
        );

      default:
        return <CircularProgress size={currentSize.circular} color={color} sx={sx} />;
    }
  };

  // Contenido con mensaje
  const contentWithMessage = () => {
    const loadingElement = renderLoadingContent();

    // El tipo 'card' ya maneja los mensajes internamente
    if (type === 'card') {
      return loadingElement;
    }

    if (!showMessage && !message && !submessage) {
      return loadingElement;
    }

    return (
      <Stack spacing={currentSize.spacing} alignItems="center">
        {loadingElement}
        {(message || showMessage) && (
          <Typography
            variant="body1"
            color="text.primary"
            sx={{
              fontSize: currentSize.fontSize,
              fontWeight: 500,
              textAlign: 'center',
            }}
          >
            {message || 'Cargando...'}
          </Typography>
        )}
        {submessage && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              fontSize: currentSize.fontSize * 0.875,
              textAlign: 'center',
            }}
          >
            {submessage}
          </Typography>
        )}
      </Stack>
    );
  };

  // Si es backdrop completo
  if (backdrop || fullScreen) {
    return (
      <Backdrop
        open={loading}
        sx={{
          color: '#fff',
          zIndex: theme.zIndex.modal + 1,
          bgcolor: fullScreen ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(2px)',
          ...containerSx,
        }}
        {...otherProps}
      >
        <Fade in={loading}>
          <Box>{contentWithMessage()}</Box>
        </Fade>
      </Backdrop>
    );
  }

  // Si es overlay
  if (overlay) {
    return (
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: center ? 'center' : 'flex-start',
          justifyContent: center ? 'center' : 'flex-start',
          bgcolor: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(1px)',
          zIndex: 10,
          ...containerSx,
        }}
      >
        <Fade in={loading}>
          <Box>{contentWithMessage()}</Box>
        </Fade>
      </Box>
    );
  }

  // Contenedor normal
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: center ? 'center' : 'flex-start',
        justifyContent: center ? 'center' : 'flex-start',
        p: type === 'card' ? 0 : 2,
        ...containerSx,
      }}
      {...otherProps}
    >
      {contentWithMessage()}
      {children && (
        <Box sx={{ opacity: loading ? 0.3 : 1, pointerEvents: loading ? 'none' : 'auto' }}>
          {children}
        </Box>
      )}
    </Box>
  );
};

export default CustomLoading;
