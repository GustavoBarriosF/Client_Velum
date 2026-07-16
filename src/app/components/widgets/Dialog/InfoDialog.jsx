import React, { useState, forwardRef } from "react";
import {
  Box,
  Typography,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Button,
  Zoom,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import CloseIcon from "@mui/icons-material/Close";

// Configuración de la transición de zoom
const Transition = forwardRef(function Transition(props, ref) {
  return <Zoom ref={ref} {...props} />;
});

export default function InfoDialog({ open, onClose }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      TransitionComponent={Transition} // Añade la transición aquí
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
        >
          <InfoIcon sx={{ fontSize: 60, color: "#64b5f6" }} />
          <Typography
            variant="h6"
            component="div"
            fontWeight="bold"
            align="center"
          >
            Estamos muy contentos de informarte
          </Typography>
        </Box>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Typography variant="body2" color="textSecondary" align="center">
          Nuestros planes estarán activos para que puedas adquirirlos a partir
          del 12 de noviembre.
        </Typography>
      </DialogContent>
    </Dialog>
  );
}
