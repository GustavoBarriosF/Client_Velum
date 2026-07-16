import { HOST_BACKEND } from "@/utils/varGlobal";

export const coinsAllController = async (token) => {
  const url = `${HOST_BACKEND}/api/v1/coins`;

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

export const netForCoinController = async (token) => {
  const url = `${HOST_BACKEND}/api/v1/networks`;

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
