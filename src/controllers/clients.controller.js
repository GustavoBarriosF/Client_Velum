import { HOST_BACKEND } from "@/utils/varGlobal";

export const ceateClient = async (dataClient) => {
  const url = `${HOST_BACKEND}/api/v1/clients/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataClient),
  });

  const data = await response.json();
  return data;
};

export const getClient = async (userId, token) => {
  const url = `${HOST_BACKEND}/api/v1/clients/getClient/${userId}`;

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

export const updateClientController = async (userId, dataProfile, token) => {
  const url = `${HOST_BACKEND}/api/v1/clients/updateClient/${userId}`;

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataProfile),
  });

  const data = await response.json();
  return data;
};
