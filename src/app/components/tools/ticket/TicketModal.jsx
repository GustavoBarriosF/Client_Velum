import { useEffect, useState } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  IconButton,
  Divider,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import { useClient } from "@/hooks/useClient";
import { formatDateWithTimezone } from "@/utils/formatDate";

const TicketModal = ({ open, onClose, ticketData, onSendMessage }) => {
  const { client, loading, error } = useClient();
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      onSendMessage(ticketData._id, client.userId, newMessage);
      setNewMessage("");
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="ticket-modal-title"
      sx={{ zIndex: 1 }}
    >
      <Box
        sx={{
          maxWidth: "600px",
          width: "90%",
          margin: "auto",
          bgcolor: "background.paper",
          borderRadius: 2,
          p: 3,
          boxShadow: 24,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" id="ticket-modal-title">
            Ticket número: {ticketData._id}
          </Typography>
          <Box>
            <IconButton>
              <RefreshIcon />
            </IconButton>
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Ticket Info */}
        <Box mt={2} mb={2}>
          <Typography>
            <strong>Cliente:</strong>{" "}
            {client && `${client.firstname} ${client.lastname}`}
          </Typography>
          <Typography>
            <strong>Correo:</strong> {ticketData.sender.email}
          </Typography>
          <Typography>
            <strong>Fecha:</strong>{" "}
            {formatDateWithTimezone(ticketData.createdAt)}
          </Typography>
          <Typography>
            <strong>Asunto:</strong> {ticketData.title}
          </Typography>
          <Typography>
            <strong>Mensaje:</strong> {ticketData.message}
          </Typography>
        </Box>

        <Divider />

        {/* Messages Section */}
        <Box
          mt={2}
          mb={2}
          sx={{
            maxHeight: "300px",
            overflowY: "auto",
            bgcolor: "grey.100",
            p: 2,
            borderRadius: 1,
          }}
        >
          {ticketData.response.map((message, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start", // Todo a la izquierda
                mb: 2,
              }}
            >
              <Box
                sx={{
                  bgcolor:
                    client && message.idUser === client.userId
                      ? "lightgreen"
                      : "lightblue",
                  p: 2,
                  borderRadius: 1,
                  width: "100%", // Ocupa todo el ancho del contenedor padre
                  color: "black",
                }}
              >
                {/* Encabezado de Remitente y Fecha */}
                <Box mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    <strong>Remitente:</strong>{" "}
                    {message.idUser === ticketData.supportUser
                      ? "Soporte"
                      : "Yo"}{" "}
                    | <strong>Fecha:</strong>{" "}
                    {formatDateWithTimezone(message.createdAt)}
                  </Typography>
                </Box>

                {/* Mensaje */}
                <Typography>{message.description}</Typography>
              </Box>
            </Box>
          ))}
        </Box>

        <Divider />

        {/* New Message Section */}
        <Box display="flex" alignItems="center" mt={2}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Responder ticket"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <IconButton
            color="primary"
            onClick={handleSendMessage}
            disabled={ticketData.status === "closed" ? true : false}
          >
            <SendIcon />
          </IconButton>
        </Box>
      </Box>
    </Modal>
  );
};

export default TicketModal;
