import { HOST_BACKEND } from "@/utils/varGlobal";

export const getMyAccounts = async (token, idClient) => {
  const url = `${HOST_BACKEND}/api/v1/accounts/getAllMyAccounts?idClient=${idClient}`;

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

export const getMyAccountsV2 = async (token, dataBody) => {
  const url = `${HOST_BACKEND}/api/v2/accounts/getMyAccounts`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataBody),
  });

  const data = await response.json();
  return data;
};

export const getAccountV2 = async (token, account) => {
  const url = `${HOST_BACKEND}/api/v2/accounts/getAccount?account=${account}`;

  const resAccounts = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const dataAccounts = await resAccounts.json();

  return dataAccounts;
};

export const getAccount = async (token, idClient, account) => {
  const url = `${HOST_BACKEND}/api/v1/accounts/getAccount?idClient=${idClient}&account=${account}`;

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

export const withdrawAccount = async (
  token,
  account,
  amount,
  comment,
  status,
  idClient,
) => {
  const url = `${HOST_BACKEND}/api/v1/accounts/withdrawAccount`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({ account, amount, comment, status, idClient }),
  });

  const data = await response.json();
  return data;
};

export const accountOrderHistory = async (token, account) => {
  const url = `${HOST_BACKEND}/api/v1/integration/AccountOrderHistory/${account}`;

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

export const newAccountDemo = async (token, idClient, capital, typeMarket) => {
  const url = `${HOST_BACKEND}/api/v2/accounts/createAccountDemo`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({ idClient, capital, typeMarket }),
  });

  const data = await response.json();
  return data;
};

export const getAccountDetails = async (token, login) => {
  const url = `${HOST_BACKEND}/velum/AccountDetails?login=${login}`;

  const resAccounts = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const dataAccounts = await resAccounts.json();

  return dataAccounts;
};

export const getUserDetails = async (token, login) => {
  const url = `${HOST_BACKEND}/velum/UserDetails?login=${login}`;

  const resAccounts = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const dataAccounts = await resAccounts.json();

  return dataAccounts;
};
