export const getNewsLetterMarketForex = async () => {
  const url = `https://nfs.faireconomy.media/ff_calendar_thisweek.json?version=5b7e93c04cc34cc100d5660d64eddd35`;

  const response = await fetch(url, {
    method: "GET",
    // mode: "no-cors",
    headers: {
      "Content-Type": "application/json",
    },
  });

  // No podrás acceder al contenido de la respuesta con 'no-cors'
  return response;
};
