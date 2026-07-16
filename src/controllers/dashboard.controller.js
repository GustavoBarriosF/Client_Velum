import { HOST_BACKEND } from "@/utils/varGlobal";

export const getStatisticController = async (clientId, token) => {
  const url = `${HOST_BACKEND}/api/v1/dashboardClient/${clientId}`;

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

export const getAccountInfoController = async (clientId, token) => {
  const url = `${HOST_BACKEND}/api/v1/dashboardClient/perfilstats/${clientId}`;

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
