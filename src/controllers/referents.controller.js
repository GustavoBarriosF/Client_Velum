import { HOST_BACKEND } from "@/utils/varGlobal";

export const getReferentClientController = async (idClient, token) => {
  const url = `${HOST_BACKEND}/api/v1/referentes/client/${idClient}`;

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

export const createReferentController = async (dataReferent, token) => {
  const url = `${HOST_BACKEND}/api/v1/referentes`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataReferent),
  });

  const data = await response.json();
  return data;
};

export const getInfoReferentControlle = async (codReferent, token) => {
  const url = `${HOST_BACKEND}/api/v1/transaccionreferidos/TransactionReferidosStats/${codReferent}`;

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

export const getWithdrawalsReferent = async (codReferent, token) => {
  const url = `${HOST_BACKEND}/api/v1/solicitudes-retiro-referente/referente/${codReferent}`;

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

export const getTransactReferent = async (codReferent, token) => {
  const url = `${HOST_BACKEND}/api/v1/transaccionreferidos/codref/${codReferent}`;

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

export const getReferentByCodReferentController = async (
  codReferent,
  token
) => {
  const url = `${HOST_BACKEND}/api/v1/referentes/codReferente/${codReferent}`;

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

export const withdrawalCommissionsController = async (
  dataWithdrawal,
  token
) => {
  const url = `${HOST_BACKEND}/api/v1/solicitudes-retiro-referente`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataWithdrawal),
  });

  const data = await response.json();
  return data;
};
