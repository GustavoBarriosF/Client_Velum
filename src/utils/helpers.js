export function formatearNombreyApellido(texto) {
  if (texto) {
    // Convertimos todo a minúsculas y lo dividimos por espacios
    const partes = texto.trim().toLowerCase().split(" ");

    if (partes.length < 2) return texto; // Si no hay al menos dos partes, no hacemos nada

    //Capitalizamos la primera letra del nombre y del segundo nombre
    const nombre = partes[0].charAt(0).toUpperCase() + partes[0].slice(1);
    const inicial = partes[1].charAt(0).toUpperCase();

    return `${nombre} ${inicial}.`;
  } else {
    return "";
  }
}

export function formatearFechaUTC(fechaISO) {
  const fecha = new Date(fechaISO);

  // Opciones para formatear en español
  const opciones = {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC", // Asegura que se use UTC
  };

  return fecha.toLocaleDateString("es-ES", opciones);
}

export const formatToK = (value) => {
  if (value >= 1000000) {
    return (value / 1000000).toFixed(1).replace(".0", "") + "M";
  }
  if (value >= 1000) {
    return (value / 1000).toFixed(1).replace(".0", "") + "K";
  }
  return (value / 1000).toFixed(1) + "K";
};

export const formatCurrency = (value) => {
  return "$" + formatToK(value);
};

export const numeroAPosicion = (num) => {
  // Validar que sea un número válido
  if (typeof num !== "number" || num < 1 || num > 100) {
    return "número inválido";
  }

  // Casos especiales del 1 al 10
  const especiales = {
    1: "primera",
    2: "segunda",
    3: "tercera",
    4: "cuarta",
    5: "quinta",
    6: "sexta",
    7: "séptima",
    8: "octava",
    9: "novena",
    10: "décima",
  };

  // Si está en los casos especiales, retornar directamente
  if (especiales[num]) {
    return especiales[num];
  }

  // Para números del 11 al 19
  const once_diecinueve = {
    11: "undécima",
    12: "duodécima",
    13: "decimotercera",
    14: "decimocuarta",
    15: "decimoquinta",
    16: "decimosexta",
    17: "decimoséptima",
    18: "decimoctava",
    19: "decimonovena",
  };

  if (once_diecinueve[num]) {
    return once_diecinueve[num];
  }

  // Decenas
  const decenas = {
    20: "vigésima",
    30: "trigésima",
    40: "cuadragésima",
    50: "quincuagésima",
    60: "sexagésima",
    70: "septuagésima",
    80: "octogésima",
    90: "nonagésima",
  };

  // Si es una decena exacta
  if (decenas[num]) {
    return decenas[num];
  }

  // Para números compuestos (21-99)
  if (num > 20 && num < 100) {
    const decena = Math.floor(num / 10) * 10;
    const unidad = num % 10;

    const unidades = {
      1: "primera",
      2: "segunda",
      3: "tercera",
      4: "cuarta",
      5: "quinta",
      6: "sexta",
      7: "séptima",
      8: "octava",
      9: "novena",
    };

    return `${decenas[decena]} ${unidades[unidad]}`;
  }

  // Para 100
  if (num === 100) {
    return "centésima";
  }

  return "número fuera de rango";
};
