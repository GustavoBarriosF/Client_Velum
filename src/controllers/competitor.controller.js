import { HOST_BACKEND } from "@/utils/varGlobal";

export const createCompetitor = async (token, idClient, idTourney) => {
  const url = `${HOST_BACKEND}/api/v1/competitor/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({ idClient, idTourney }),
  });

  const res = await response.json();
  return { status: response.ok, data: res };
};
