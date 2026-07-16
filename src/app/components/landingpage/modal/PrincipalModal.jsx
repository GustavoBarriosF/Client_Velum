import { Box, Button, Fab, Modal, Typography, Backdrop } from "@mui/material";
import {
  IconX,
  IconTrophy,
  IconCurrencyDollar,
  IconFlame,
  IconSparkles,
} from "@tabler/icons-react";
import Image from "next/image";
import React from "react";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "95vw", sm: "90vw", md: "75vw", lg: "65vw" },
  maxHeight: { xs: "95vh", md: "92vh" },
  bgcolor: "transparent",
  borderRadius: 6,
  overflow: "hidden",
  outline: "none",
  p: { xs: 2.5, sm: 3, md: 4 },

  // Fondo con imagen + oscurecido con gradiente
  backgroundImage: 'url("/img/fondofindeano.png")',
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",

  // Overlay de gradiente sobre la imagen
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    // background: `
    //   linear-gradient(135deg,
    //     rgba(18,32,52,0.75) 0%,
    //     rgba(30,15,50,0.75) 50%,
    //     rgba(18,32,52,0.75) 100%
    //   )
    // `,
    borderRadius: 6,
    zIndex: 0,
  },

  // Borde gradiente animado
  border: "3px solid transparent",
  backgroundOrigin: "border-box",
  backgroundClip: "padding-box",
  boxShadow: "0 0 0 3px transparent",

  // Sombras múltiples con colores
  "@keyframes pulseGlow": {
    "0%, 100%": {
      boxShadow: `
        0 0 0 3px rgba(255,0,128,0.5),
        0 0 20px rgba(255,0,128,0.4), 
        0 0 40px rgba(121,40,202,0.3),
        0 0 60px rgba(0,212,255,0.2)
      `,
    },
    "50%": {
      boxShadow: `
        0 0 0 3px rgba(121,40,202,0.7),
        0 0 40px rgba(255,0,128,0.6), 
        0 0 60px rgba(121,40,202,0.5),
        0 0 80px rgba(0,212,255,0.4),
        0 0 100px rgba(7,255,114,0.3)
      `,
    },
  },

  "@keyframes popupIn": {
    "0%": {
      opacity: 0,
      transform: "translate(-50%, -55%) scale(0.8) rotateX(20deg)",
    },
    "60%": {
      transform: "translate(-50%, -48%) scale(1.03) rotateX(-5deg)",
    },
    "100%": {
      opacity: 1,
      transform: "translate(-50%, -50%) scale(1) rotateX(0deg)",
    },
  },

  animation:
    "popupIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), pulseGlow 3s ease-in-out infinite",
};

const titleBlockSx = {
  display: "inline-block",
  textAlign: "center",
  textTransform: "uppercase",
  fontWeight: 900,
  fontSize: { xs: "1.5rem", sm: "1.9rem", md: "2.3rem", lg: "2.5rem" },
  lineHeight: 1.2,
  // Texto blanco puro
  color: "#ffffff",
  // Múltiples sombras con colores vibrantes para destacar
  textShadow: `
    0 0 10px rgba(255,0,128,0.8),
    0 0 20px rgba(255,0,128,0.6),
    0 0 30px rgba(121,40,202,0.6),
    0 0 40px rgba(0,212,255,0.4),
    0 2px 4px rgba(0,0,0,0.9),
    0 4px 8px rgba(0,0,0,0.7)
  `,
  px: { xs: 2.5, md: 4 },
  py: { xs: 1.5, md: 2 },
  borderRadius: 4,
  mx: "auto",
  position: "relative",
  zIndex: 100,

  // Fondo semitransparente oscuro para más contraste
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(
        ellipse at center,
        rgba(0,0,0,0.5) 0%,
        rgba(18,32,52,0.3) 50%,
        transparent 100%
      )
    `,
    borderRadius: 4,
    zIndex: -1,
    backdropFilter: "blur(10px)",
  },

  // Animación de brillo en las sombras
  "@keyframes textGlowPulse": {
    "0%, 100%": {
      textShadow: `
        0 0 10px rgba(255,0,128,0.8),
        0 0 20px rgba(255,0,128,0.6),
        0 0 30px rgba(121,40,202,0.6),
        0 0 40px rgba(0,212,255,0.4),
        0 2px 4px rgba(0,0,0,0.9),
        0 4px 8px rgba(0,0,0,0.7)
      `,
    },
    "50%": {
      textShadow: `
        0 0 15px rgba(255,0,128,1),
        0 0 30px rgba(255,0,128,0.8),
        0 0 45px rgba(121,40,202,0.8),
        0 0 60px rgba(0,212,255,0.6),
        0 2px 4px rgba(0,0,0,0.9),
        0 4px 8px rgba(0,0,0,0.7)
      `,
    },
  },
  animation: "textGlowPulse 3s ease-in-out infinite",
};

const priceBoxSx = {
  position: "relative",
  textAlign: "center",
  textTransform: "uppercase",
  fontWeight: 700,
  fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" },
  color: "#fff",
  px: { xs: 2.5, sm: 3, md: 3.5 },
  py: { xs: 1.3, md: 1.7 },
  borderRadius: 4,
  background: `
    linear-gradient(135deg, 
      rgba(255,0,128,0.2) 0%, 
      rgba(121,40,202,0.2) 100%
    )
  `,
  border: "2px solid rgba(255,0,128,0.4)",
  backdropFilter: "blur(10px)",
  zIndex: 100,

  "&::before": {
    content: '""',
    position: "absolute",
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    background: "linear-gradient(90deg, #ff0080, #7928ca, #00d4ff, #07ff72)",
    borderRadius: 4,
    opacity: 0,
    transition: "opacity 0.3s ease",
    zIndex: -1,
    "@keyframes borderGlow": {
      "0%, 100%": {
        opacity: 0.3,
      },
      "50%": {
        opacity: 0.7,
      },
    },
    animation: "borderGlow 2s ease-in-out infinite",
  },

  "&:hover": {
    transform: "translateY(-3px)",
    transition: "transform 0.3s ease",
  },
};

export default function PrincipalModal({ show, onClose }) {
  return (
    <Modal
      open={show}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 300,
          sx: {
            backgroundColor: "rgba(0,0,0,0.4)",
            backdropFilter: "blur(8px)",
          },
        },
      }}
    >
      <Box sx={modalStyle}>
        {/* Botón cerrar con efecto hover */}
        <Fab
          size="small"
          aria-label="close"
          onClick={onClose}
          sx={{
            top: { xs: 12, md: 16 },
            right: { xs: 12, md: 16 },
            position: "absolute",
            background: "linear-gradient(135deg, #ff0080 0%, #7928ca 100%)",
            color: "#fff",
            zIndex: 200,
            transition: "all 0.3s ease",
            boxShadow: "0 0 15px rgba(255,0,128,0.6)",
            "&:hover": {
              background: "linear-gradient(135deg, #ff3399 0%, #9d4edd 100%)",
              transform: "rotate(90deg) scale(1.15)",
              boxShadow: "0 0 25px rgba(255,0,128,1)",
            },
          }}
        >
          <IconX />
        </Fab>

        {/* Contenido principal */}
        <Box
          sx={{
            height: "80vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 2, sm: 2.5, md: 3 },
            position: "relative",
            zIndex: 2,
          }}
        ></Box>
      </Box>
    </Modal>
  );
}
