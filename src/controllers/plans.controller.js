import { HOST_BACKEND } from "@/utils/varGlobal";

export const listPlans = async (token) => {
  const url = `${HOST_BACKEND}/api/v1/plans/toList`;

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
