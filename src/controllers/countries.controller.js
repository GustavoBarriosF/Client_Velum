import { HOST_BACKEND } from "@/utils/varGlobal";

export const countriesAllController = async () => {
  const url = `${HOST_BACKEND}/api/v1/countries/getAllCountries`;

  const response = await fetch(url, {
    method: "get",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  return data;
};

export const getCityByCountry = async (country) => {
  const url = `${HOST_BACKEND}/api/v1/countries_cities/getByName/${country}`;

  const response = await fetch(url, {
    method: "get",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  return data;
};
