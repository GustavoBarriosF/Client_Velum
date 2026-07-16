import { HOST_BACKEND } from "@/utils/varGlobal";

export const getAllPositionAccount = async (account, token) => {
  const url = `${HOST_BACKEND}/api/v1/positions/getAllAccount/${account}`;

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

export const createPositions = async (data, token) => {
  const url = `${HOST_BACKEND}/api/v1/positions/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();
  return result;
};
