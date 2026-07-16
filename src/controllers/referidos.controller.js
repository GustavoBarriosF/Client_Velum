import { HOST_BACKEND } from "@/utils/varGlobal";

export const createRefridosController = async (dataReferidos, token) => {
  const url = `${HOST_BACKEND}/api/v1/referidos`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataReferidos),
  });

  const data = await response.json();
  return data;
};

export const getReferidoByIdClientController = async (idClient) => {
  const url = `${HOST_BACKEND}/api/v1/referidos/byIdClient/${idClient}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  return data;
};

export const getReferidoByCodReferentController = async (
  codReferente,
  token
) => {
  const url = `${HOST_BACKEND}/api/v1/referidos/byCodReferente/${codReferente}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const data = await response.json();
  return data;
};
