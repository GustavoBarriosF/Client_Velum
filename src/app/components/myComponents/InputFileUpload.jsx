import * as React from "react";
import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

// PALETA CORPORATIVA
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Estilos para ocultar el input de archivo
const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

// Botón con estilo corporativo
const UploadButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${SECONDARY} 0%, #35ff99 100%)`,
  color: PRIMARY,
  fontWeight: 700,
  textTransform: "none",
  borderRadius: 12,
  padding: theme.spacing(1, 3),
  boxShadow: "0 8px 24px rgba(7, 255, 114, 0.35)",
  gap: theme.spacing(1),
  fontSize: "0.9rem",

  "& .MuiSvgIcon-root": {
    color: PRIMARY,
  },

  "&:hover": {
    background: `linear-gradient(135deg, #35ff99 0%, ${SECONDARY} 100%)`,
    boxShadow: "0 10px 30px rgba(7, 255, 114, 0.45)",
    transform: "translateY(-1px)",
  },

  "&:active": {
    transform: "translateY(0)",
    boxShadow: "0 6px 18px rgba(7, 255, 114, 0.3)",
  },
}));

// Componente de alerta para el Snackbar
const Alert = React.forwardRef(function Alert(props, ref) {
  return (
    <MuiAlert
      elevation={6}
      ref={ref}
      variant="filled"
      {...props}
      sx={{
        backgroundColor: DARK,
        color: LIGHT,
        border: `1px solid ${SECONDARY}`,
        fontWeight: 600,
        "& .MuiAlert-icon": {
          color: SECONDARY,
        },
      }}
    />
  );
});

export default function InputFileUpload({
  onChange,
  mxWidth = 500,
  mxHeight = 500,
}) {
  // Estado para el Snackbar (mensaje de error)
  const [snackbarOpen, setSnackbarOpen] = React.useState(false);

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];

    // Validar el tipo de archivo (solo permitir png, jpg, jpeg)
    const validTypes = ["image/png", "image/jpg", "image/jpeg"];
    if (file && !validTypes.includes(file.type)) {
      setSnackbarOpen(true);
      return;
    }

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const image = new Image();
        image.src = reader.result;
        image.onload = () => {
          const canvas = document.createElement("canvas");
          const maxWidth = mxWidth;
          const maxHeight = mxHeight;

          let width = image.width;
          let height = image.height;

          // Mantener la relación de aspecto
          if (width > height) {
            if (width > maxWidth) {
              height = Math.round((height *= maxWidth / width));
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width = Math.round((width *= maxHeight / height));
              height = maxHeight;
            }
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d");
          if (!ctx) return;

          ctx.drawImage(image, 0, 0, width, height);

          // Convertir el lienzo de vuelta al formato base64
          const base64String = canvas.toDataURL("image/jpeg", 0.7);

          // Llamar a onChange con la imagen comprimida
          onChange(base64String);
        };
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <UploadButton
        component="label"
        role={undefined}
        variant="contained"
        tabIndex={-1}
        startIcon={<CloudUploadIcon />}
      >
        Subir archivos
        <VisuallyHiddenInput type="file" onChange={handleFileChange} multiple />
      </UploadButton>

      {/* Snackbar para mostrar el mensaje de error */}
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity="error">
          Formato de archivo no válido. Solo se permiten archivos PNG, JPG o
          JPEG.
        </Alert>
      </Snackbar>
    </>
  );
}
