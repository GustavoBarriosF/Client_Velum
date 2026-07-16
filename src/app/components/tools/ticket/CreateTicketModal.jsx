import { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  IconButton,
} from "@mui/material";
import { useUser } from "@/hooks/useUser";
import CloseIcon from "@mui/icons-material/Close";
import { HOST_BACKEND } from "@/utils/varGlobal";
import Swal from "sweetalert2";
import { createTicketController } from "@/controllers/ticket.controller";
import Cookies from "js-cookie";

const CreateTicketModal = ({ open, handleClose, callback }) => {
  const user = useUser(); // Hook para obtener el usuario
  const token = Cookies.get("token");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState(null);

  const handleSubmit = async () => {
    const ticketData = {
      title,
      message,
      sender: user._id, // Campo "sender" tomado del hook
      attachment: attachment ? attachment : "", // Adjuntar si existe o cadena vacía
    };

    try {
      const response = await createTicketController(token, ticketData);

      if (response.ok) {
        callback();
        handleClose();
        Swal.fire({
          text: "Se ha creado el ticket de forma satisfactoria.",
          icon: "success",
          showConfirmButton: false,
          timer: 2000,
          width: 300,
        });
      } else {
        Swal.fire({
          text: "Error al crear el ticket.",
          icon: "error",
          showConfirmButton: false,
          timer: 2000,
          width: 300,
        });
      }
    } catch (error) {
      Swal.fire({
        text: `Error en la petición: ${error}`,
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
        width: 300,
      });
    }
  };

  const handleFileChange = (e) => {
    setAttachment(e.target.files[0]);
  };

  return (
    <Modal open={open} onClose={handleClose} sx={{ zIndex: 1 }}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          bgcolor: "background.paper",
          p: 4,
          boxShadow: 24,
          borderRadius: 2,
        }}
      >
        <Grid container justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Crear Ticket</Typography>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Grid>

        <TextField
          fullWidth
          label="Asunto"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Mensaje"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          margin="normal"
          multiline
          rows={4}
        />
        {/* <Button variant="contained" component="label" fullWidth sx={{ mt: 2 }}>
          Subir Imagen
          <input type="file" hidden onChange={handleFileChange} />
        </Button> */}

        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleSubmit}
          sx={{ mt: 2 }}
        >
          Enviar Ticket
        </Button>
      </Box>
    </Modal>
  );
};

export default CreateTicketModal;
