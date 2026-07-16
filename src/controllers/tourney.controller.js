import { HOST_BACKEND } from "@/utils/varGlobal";

export const getTournamentsForRegistration = async (token) => {
  const url = `${HOST_BACKEND}/api/v1/tourney/getTournamentsForRegistration`;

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

export const getTourneyById = async (token, id) => {
  const url = `${HOST_BACKEND}/api/v1/tourney/getTourney/${id}`;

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
