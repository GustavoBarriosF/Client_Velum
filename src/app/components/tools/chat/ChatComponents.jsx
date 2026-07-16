import React, { useState, useRef, useEffect } from "react";
import {
  Avatar,
  Box,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  TextField,
  IconButton,
  Divider,
  Paper,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SendIcon from "@mui/icons-material/Send";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/es"; // Importar idioma español
import io from "socket.io-client"; // Importa socket.io
import { useClient } from "@/hooks/useClient";
import { HOST_CHAT } from "@/utils/varGlobal";

// Extensión para manejar tiempos relativos como "hace 5 minutos"
dayjs.extend(relativeTime);

// Configurar dayjs para que use español
dayjs.locale("es");

// Inicializamos el socket fuera del componente para que persista entre renders
const socket = io(HOST_CHAT);

// Función que convierte la fecha a un formato "hace X tiempo"
const timeAgo = (dateString) => {
  return dayjs(dateString).fromNow(); // Ejemplo: "hace 5 minutos"
};

const ChatComponent = () => {
  const { client, loading, error } = useClient();
  const [message, setMessage] = useState("");

  //   const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const [selectedContact, setSelectedContact] = useState("Soporte");

  // Referencia para el contenedor de los mensajes
  const messagesEndRef = useRef(null);

  // Función que se desplaza al último mensaje
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Cada vez que el historial de chat cambie, desplazarse al final
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (client) {
      socket.emit("clientRoom", client._id);

      // Escuchar mensajes enviados a la sala del cliente
      socket.on("loadMessages", (data) => {
        if (data.length > 0) {
          setMessages(data);
        } else {
          setMessages([]);
        }
      });

      return () => {
        socket.off("loadMessages");
      };
    }
  }, [client]);

  useEffect(() => {
    if (client) {
      socket.on("newMessageFromClient", (msg) => {
        if (msg.clientId === client._id) {
          setMessages((prevMessages) => [...prevMessages, msg]);
          setMessage("");
        }
      });

      return () => {
        socket.off("newMessageFromClient");
      };
    }
  }, [client]);

  useEffect(() => {
    if (client) {
      socket.on("newMessageFromSupport", (msg) => {
        if (msg.clientId === client._id) {
          setMessages((prevMessages) => [...prevMessages, msg]);
          setMessage("");
        }
      });

      return () => {
        socket.off("newMessageFromSupport");
      };
    }
  }, [client]);

  const sendMessage = () => {
    if (message.trim()) {
      const messageId = Date.now().toString(); // Generar un id simple basado en la hora actual
      socket.emit("clientMessage", {
        messageId,
        clientId: client._id,
        send: "Client",
        receive: "Support",
        message,
      });
    }
  };

  // Maneja el envío de mensajes con la tecla "Enter"
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  // Lista de contactos
  const contacts = [
    {
      name: "Soporte",
      message: "En linea",
      time: new Date(),
      online: true,
    },
  ];

  return (
    <Box sx={{ display: "flex", height: "65vh" }}>
      {/* Panel de Contactos */}
      <Box
        sx={{ width: 300, borderRight: "1px solid #e0e0e0", height: "65vh" }}
      >
        <Box sx={{ p: 2, display: "flex", alignItems: "center" }}>
          <Avatar sx={{ marginRight: 2 }}>G</Avatar>
          <Box>
            <Typography variant="subtitle1">
              {`${client ? client.firstname : "Cliente"} ${
                client ? client.lastname : ""
              }`}
            </Typography>
            <Typography variant="caption" color="textSecondary">
              Cliente
            </Typography>
          </Box>
        </Box>
        <Divider />
        <Box sx={{ p: 2 }}>
          <TextField
            fullWidth
            size="small"
            variant="outlined"
            placeholder="Buscar contactos"
            InputProps={{
              startAdornment: (
                <IconButton>
                  <SearchIcon />
                </IconButton>
              ),
            }}
          />
        </Box>
        <List>
          {contacts.map((contact, index) => (
            <ListItem
              button
              key={index}
              onClick={() => setSelectedContact(contact.name)}
              selected={index === 1}
              sx={{ borderRadius: 2 }}
            >
              <ListItemAvatar>
                <Avatar>{contact.name[0]}</Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Typography variant="subtitle1">{contact.name}</Typography>
                }
                secondary={contact.message}
              />
              {/* <Typography variant="caption" color="textSecondary">
                {timeAgo(contact.time)}
              </Typography> */}
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Panel de Chat */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          height: "65vh",
        }}
      >
        <Paper
          sx={{
            flex: 1,
            p: 2,
            overflowY: "auto",
            borderBottom: "1px solid #e0e0e0",
          }}
        >
          <Typography variant="h6" gutterBottom>
            {selectedContact}
          </Typography>
          {messages.map((msg) => (
            <Box
              key={msg._id}
              sx={{
                display: "flex",
                justifyContent:
                  msg.send === "Client" ? "flex-end" : "flex-start",
                mb: 1,
              }}
            >
              <Box
                sx={{
                  bgcolor: msg.send === "Client" ? "#e0f7fa" : "#e0e0e0",
                  borderRadius: 2,
                  p: 1,
                  maxWidth: "70%",
                }}
              >
                <Typography variant="body1" color="textPrimary">
                  {msg.message}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {msg.send} - {timeAgo(msg.createdAt)}
                </Typography>
              </Box>
            </Box>
          ))}
          {/* Elemento vacío al final del historial de mensajes para referenciar */}
          <div ref={messagesEndRef} />
        </Paper>
        <Box sx={{ display: "flex", alignItems: "center", p: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            placeholder="Escribe un mensaje..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress} // Captura la tecla "Enter"
            sx={{ marginRight: 2 }}
          />
          <IconButton color="primary" onClick={sendMessage}>
            <SendIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default ChatComponent;
