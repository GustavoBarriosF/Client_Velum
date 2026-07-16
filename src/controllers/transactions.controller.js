import { HOST_BACKEND } from "@/utils/varGlobal";

export const getAllTransactionsClient = async (idClient, token) => {
  const url = `${HOST_BACKEND}/api/v1/transactions/getTransactionsByWalletId/${idClient}`;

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

export const getTransactionByIdController = async (idTransaction, token) => {
  const url = `${HOST_BACKEND}/api/v1/transactions/getTransactionById/${idTransaction}`;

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

export const getCheckLastTransaction = async (idClient, token) => {
  const url = `${HOST_BACKEND}/api/v1/transactions/checkLastTransaction/${idClient}`;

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
