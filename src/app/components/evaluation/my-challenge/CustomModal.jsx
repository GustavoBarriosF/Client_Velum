import React, { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  Button,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAndroid, faFirefox, faWindows } from "@fortawesome/free-brands-svg-icons";

const CustomModal = ({ open, handleClose, data }) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleSnackbarClose = () => setSnackbarOpen(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setSnackbarMessage("Copiado al portapapeles");
    setSnackbarOpen(true);
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    borderRadius: "10px",
    boxShadow: 24,
    p: 4,
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box sx={style}>
          <Typography
            id="modal-title"
            variant="h5"
            component="h2"
            textAlign="center"
            mb={2}
            color="primary"
          >
            Datos de la Cuenta
          </Typography>

          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={2}
          >
            <Typography variant="body1">
              <strong>Cuenta:</strong>
            </Typography>
            <Typography variant="body1">{data?.account}</Typography>
            <Tooltip
              title="Copiar cuenta"
              slotProps={{
                tooltip: {
                  sx: {
                    bgcolor: "#07ff72",
                    color: "#122034",
                  },
                },
              }}
            >
              <IconButton onClick={() => handleCopy(data?.account)}>
                <ContentCopyIcon />
              </IconButton>
            </Tooltip>
          </Box>

          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={2}
          >
            <Typography variant="body1">
              <strong>Contraseña:</strong>
            </Typography>
            <Typography variant="body1">{data?.masterPass}</Typography>
            <Tooltip
              title="Copiar contraseña"
              slotProps={{
                tooltip: {
                  sx: {
                    bgcolor: "#07ff72",
                    color: "#122034",
                  },
                },
              }}
            >
              <IconButton onClick={() => handleCopy(data?.masterPass)}>
                <ContentCopyIcon />
              </IconButton>
            </Tooltip>
          </Box>

          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            mb={2}
          >
            <IconButton
              onClick={() => {
                window.location.href = "/download/FutureKings.exe";
              }}
              sx={{ pl: 3, pr: 3 }}
            >
              <FontAwesomeIcon
                icon={faWindows}
                color="#04a6ea"
                width={35}
                height={35}
              />
            </IconButton>
            <IconButton
              onClick={() => {
                window.location.href = "/download/meta5pro.apk";
              }}
              sx={{ pl: 3, pr: 3 }}
            >
              <FontAwesomeIcon
                icon={faAndroid}
                color="#9fc136"
                width={35}
                height={35}
              />
            </IconButton>
            <IconButton
              onClick={() => {
                window.open("https://futureKingsmt5.tgsm.io/", "_blank");
              }}
              sx={{ pl: 3, pr: 3 }}
            >
              <FontAwesomeIcon
                icon={faFirefox}
                color="#f87a05"
                width={35}
                height={35}
              />
            </IconButton>
          </Box>

          <Button
            variant="contained"
            fullWidth
            onClick={handleClose}
            sx={{ mt: 2 }}
          >
            Cerrar
          </Button>
        </Box>
      </Modal>

      {/* Snackbar para mostrar la alerta de copiado */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="success"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default CustomModal;
