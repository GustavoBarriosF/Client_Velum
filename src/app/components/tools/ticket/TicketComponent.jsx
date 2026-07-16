import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  IconButton,
  Pagination,
  Button,
} from "@mui/material";
import {
  Delete,
  AddComment,
  SearchSharp,
  Search,
  Pageview,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import {
  createComentTicketController,
  getMyTicketController,
} from "@/controllers/ticket.controller";
import { useUser } from "@/hooks/useUser";
import Cookies from "js-cookie";
import { formatDateWithTimezone } from "@/utils/formatDate";
import { getUser } from "@/controllers/users.controller";
import CreateTicketModal from "./CreateTicketModal";
import TicketModal from "./TicketModal";
import Loading from "../../myComponents/Loading";
import Swal from "sweetalert2";

// Componente de tickets
const TicketComponent = () => {
  const theme = useTheme();
  const user = useUser();
  const token = Cookies.get("token");
  const [process, setProcess] = useState(false);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [ticketData, setTicketData] = useState(null);
  const [userSupportData, setUserSupportData] = useState({});
  const [resumenTicket, setResumenTicket] = useState({
    total: 0,
    pending: 0,
    closed: 0,
    open: 0,
  });
  const [open, setOpen] = useState(false); // Estado para controlar el modal
  const [openTicket, setOpenTicket] = useState(false); // Estado para controlar el modal

  const handleOpen = () => setOpen(true); // Función para abrir el modal
  const handleClose = () => setOpen(false); // Función para cerrar el modal

  const handleSendMessage = async (idTicket, sender, respuesta) => {
    const result = await createComentTicketController(token, {
      idTicket,
      sender,
      respuesta,
    });

    if (result.status) {
      getTicket();
      setOpenTicket();
      Swal.fire({
        text: "Se ha enviado el comentario al ticket de forma satisfactoria.",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
        width: 300,
      });
    } else {
      Swal.fire({
        text: "Error al enviar el comentario.",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
        width: 300,
      });
    }
  };

  // Obtener tickets del usuario
  const getTicket = async () => {
    if (user && token) {
      setProcess(true);
      const result = await getMyTicketController(token, user._id);
      setFilteredTickets(result);
      setResumenTicket({
        total: result.length,
        pending: result.filter((ticket) => ticket.status === "pending").length,
        open: result.filter((ticket) => ticket.status === "in-progress").length,
        closed: result.filter((ticket) => ticket.status === "closed").length,
      });
      setProcess(false);
    }
  };

  // Obtener nombre del usuario de soporte
  const getUserSupport = async (userId) => {
    if (!userSupportData[userId]) {
      const { status, data } = await getUser(userId, token);
      if (status === "success") {
        setUserSupportData((prev) => ({
          ...prev,
          [userId]: data.nameUser,
        }));
      }
    }
  };

  useEffect(() => {
    getTicket();
  }, [user]);

  // Filtrar tickets según su estado
  const filterTickets = async (status) => {
    const result = await getMyTicketController(token, user._id);
    if (status === "Total") {
      setFilteredTickets(result);
    } else {
      setFilteredTickets(result.filter((ticket) => ticket.status === status));
    }
  };

  return (
    <>
      {ticketData && (
        <TicketModal
          open={openTicket}
          onClose={() => setOpenTicket(false)}
          ticketData={ticketData}
          onSendMessage={handleSendMessage}
        />
      )}
      <CreateTicketModal
        open={open}
        handleClose={handleClose}
        callback={getTicket}
      />
      <Loading show={process} />
      <Box sx={{ padding: 4 }}>
        {/* Resumen de tickets */}
        <Grid container spacing={2} mb={4}>
          <Grid item xs={3}>
            <Button
              onClick={() => filterTickets("Total")}
              fullWidth
              color="primary"
            >
              <Grid elevation={3} sx={{ padding: 2, textAlign: "center" }}>
                <Typography variant="h3">{resumenTicket.total}</Typography>
                <Typography pt={1} variant="h6">
                  Total Tickets
                </Typography>
              </Grid>
            </Button>
          </Grid>
          <Grid item xs={3}>
            <Button
              onClick={() => filterTickets("Pending")}
              fullWidth
              color="warning"
            >
              <Grid elevation={3} sx={{ padding: 2, textAlign: "center" }}>
                <Typography variant="h3" color="warning">
                  {resumenTicket.pending}
                </Typography>
                <Typography pt={1} variant="h6">
                  Tickets Pendientes
                </Typography>
              </Grid>
            </Button>
          </Grid>
          <Grid item xs={3}>
            <Button
              onClick={() => filterTickets("Open")}
              fullWidth
              color="success"
            >
              <Grid elevation={3} sx={{ padding: 2, textAlign: "center" }}>
                <Typography variant="h3">{resumenTicket.open}</Typography>
                <Typography pt={1} variant="h6">
                  Tickets Abiertos
                </Typography>
              </Grid>
            </Button>
          </Grid>
          <Grid item xs={3}>
            <Button
              onClick={() => filterTickets("Closed")}
              fullWidth
              color="error"
            >
              <Grid elevation={3} sx={{ padding: 2, textAlign: "center" }}>
                <Typography variant="h3">{resumenTicket.closed}</Typography>
                <Typography pt={1} variant="h6">
                  Tickets Cerrados
                </Typography>
              </Grid>
            </Button>
          </Grid>
        </Grid>

        <Grid container mb={2} mt={2} justifyContent="flex-end">
          <Button onClick={handleOpen}>Crear Ticket</Button>
        </Grid>

        {/* Tabla de tickets */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Descripcion</TableCell>
                <TableCell>Asignado</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell>Fecha</TableCell>
                <TableCell>Accion</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTickets.map((ticket) => {
                // Llamamos a la función para obtener los datos de soporte de manera asíncrona fuera del render
                getUserSupport(ticket.supportUser);

                return (
                  <TableRow key={ticket._id}>
                    <TableCell>
                      <Typography variant="h6">{ticket.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {ticket.message}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Avatar
                          sx={{
                            width: 24,
                            height: 24,
                            textTransform: "capitalize",
                          }}
                        >
                          {userSupportData[ticket.supportUser] &&
                            userSupportData[ticket.supportUser].charAt(0)}
                        </Avatar>
                        <Typography
                          sx={{
                            fontWeight: "bold",
                            marginLeft: 1,
                            textTransform: "capitalize",
                          }}
                        >
                          {"Soporte Veltrix" || ""}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography
                        color={
                          ticket.status === "closed"
                            ? "error.main"
                            : ticket.status === "in-progress"
                            ? "success.main"
                            : "warning.main"
                        }
                      >
                        {ticket.status === "in-progress"
                          ? "Abierto"
                          : ticket.status === "closed"
                          ? "Cerrado"
                          : "En progreso"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {formatDateWithTimezone(ticket.createdAt)}
                    </TableCell>
                    <TableCell>
                      <IconButton
                        aria-label="delete"
                        onClick={() => {
                          setTicketData(ticket);
                          setOpenTicket(true);
                        }}
                      >
                        <Pageview />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        {/* Paginación */}
        <Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
          <Pagination count={10} color="primary" />
        </Box>
      </Box>
    </>
  );
};

export default TicketComponent;
