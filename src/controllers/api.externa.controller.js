export const getCountriesController = async () => {
  const url =
    "https://countriesnow.space/api/v0.1/countries/info?returns=currency,flag,unicodeFlag,dialCode";

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  return data;
};

export const getCitesController = async (country) => {
  const url = "https://countriesnow.space/api/v0.1/countries/cities";

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ country }),
  });

  const data = await response.json();
  return data;
};
