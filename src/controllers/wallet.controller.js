import { HOST_BACKEND } from "@/utils/varGlobal";

export const createWallet = async (dataUser) => {
  const url = `${HOST_BACKEND}/api/v1/wallet/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataUser),
  });

  const data = await response.json();
  return data;
};

export const getMyWallet = async (idClient) => {
  const url = `${HOST_BACKEND}/api/v1/wallet/getAmount/${idClient}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  return data;
};

export const withdraw = async (dataUser) => {
  const url = `${HOST_BACKEND}/api/v1/wallet/withdraw`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataUser),
  });

  const data = await response.json();
  return data;
};

export const transferWalletInter = async (dataTransfer) => {
  const url = `${HOST_BACKEND}/api/v1/wallet/transfer`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataTransfer),
  });

  const data = await response.json();
  return data;
};

export const moveWalletInternal = async (dataMove) => {
  const url = `${HOST_BACKEND}/api/v1/wallet/move`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataMove),
  });

  const data = await response.json();
  return data;
};

export const buyChallengesWithYourWallet = async (dataBuy) => {
  const url = `${HOST_BACKEND}/api/v1/wallet/shopping`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataBuy),
  });

  const data = await response.json();
  return data;
};

export const walletValidation = async (toWalletId) => {
  const url = `${HOST_BACKEND}/api/v1/wallet/getWalletWithUserInfo/${toWalletId}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  return data;
};

export const createInvoiceController = async (dataInvoice) => {
  const url = `${HOST_BACKEND}/api/v1/invoice/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataInvoice),
  });

  const data = await response.json();
  return { status: response.ok, data: data.data };
};

// {
//   price_amount,
//   order_description,
//   return_url,
//   ClientId,
// }
export const createInvoicePagueloFacil = async (token, dataInvoice) => {
  const url = `${HOST_BACKEND}/api/v1/paguelofacil/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataInvoice),
  });

  const data = await response.json();
  return { status: response.ok, data: data.data };
};

export const approveFundingPhasePayment = async (token, idTransaction) => {
  const url = `${HOST_BACKEND}/api/v1/wallet/funding-phase/approve/${idTransaction}`;

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const data = await response.json();
  return { status: response.ok, data: data.data };
};

export const cancelFundingPhasePayment = async (
  token,
  idTransaction,
  idClient
) => {
  const url = `${HOST_BACKEND}/api/v1/wallet/funding-phase/cancel/${idTransaction}`;

  const response = await fetch(url, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({ idClient }),
  });

  const data = await response.json();
  return { status: response.ok, data: data.data };
};

export const createCreditCard = async (token, cardData) => {
  const url = `${HOST_BACKEND}/api/v1/creditCard/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(cardData),
  });

  const data = await response.json();
  return data;
};
