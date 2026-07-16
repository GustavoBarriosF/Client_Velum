import { HOST_BACKEND } from "@/utils/varGlobal";
import { urPK } from "@mui/x-date-pickers";

export const getMyTicketController = async (token, idClient) => {
  const url = `${HOST_BACKEND}/api/v1/tickets/client/${idClient}`;

  const response = await fetch(url, {
    method: "get",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const data = await response.json();
  return data;
};

export const createTicketController = async (token, ticketData) => {
  const url = `${HOST_BACKEND}/api/v1/tickets`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(ticketData),
  });

  return response;
};

export const createComentTicketController = async (token, responseTicket) => {
  const url = `${HOST_BACKEND}/api/v1/tickets/comment`;

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(responseTicket),
  });

  const data = await response.json();
  return { status: response.ok, data };
};
