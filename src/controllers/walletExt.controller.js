import { HOST_BACKEND } from "@/utils/varGlobal";

export const getWalletRegistrate = async (idClient, token) => {
  const url = `${HOST_BACKEND}/api/v1/walletExt/getWalletsExt/${idClient}`;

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

export const createWalletController = async (dataWallet, token) => {
  const url = `${HOST_BACKEND}/api/v1/walletExt/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataWallet),
  });

  const data = await response.json();
  return data;
};

export const updateWalletController = async (idWallet, dataWallet, token) => {
  const url = `${HOST_BACKEND}/api/v1/walletExt/update/${idWallet}`;

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataWallet),
  });

  const data = await response.json();
  return data;
};

export const deleteWalletController = async (idWallet, token) => {
  const url = `${HOST_BACKEND}/api/v1/walletExt/delete/${idWallet}`;

  const response = await fetch(url, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const data = await response.json();
  return data;
};

export const getWalletOneController = async (wallet, idClient, token) => {
  const url = `${HOST_BACKEND}/api/v1/walletExt/getWalletOne?wallet=${wallet}&idClient=${idClient}`;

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

export const getWalletForClientController = async (idClient, token) => {
  const url = `${HOST_BACKEND}/api/v1/walletExt/getWalletsExt/${idClient}`;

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
