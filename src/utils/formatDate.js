import { addHours, format } from "date-fns";

export const formatDateToYYYYMMDD = (dateString) => {
  const date = new Date(dateString);

  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0"); // Los meses en JavaScript son 0-indexados.
  const day = String(date.getUTCDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);

  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0"); // Los meses en JavaScript son 0-indexados.
  const year = date.getUTCFullYear();
  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}`;
};

export const formatDate4 = (dateString) => {
  const date = new Date(dateString);

  // Array con los nombres abreviados de los meses
  const monthNames = [
    "Ene",
    "Feb",
    "Mar",
    "Abr",
    "May",
    "Jun",
    "Jul",
    "Ago",
    "Sep",
    "Oct",
    "Nov",
    "Dic",
  ];

  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = monthNames[date.getUTCMonth()]; // Usar el array de nombres
  const year = date.getUTCFullYear();

  return `${day} ${month} ${year}`;
};

export const formatDate2 = (dateString) => {
  const date = new Date(dateString);

  const options = {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  };

  // Formatear la fecha y hora sin incluir la zona horaria
  return date.toLocaleDateString("es-ES", options).replace(",", "").trim();
};

export const formatDate3 = (dateString) => {
  const date = new Date(dateString);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Los meses en JavaScript son 0-indexados.
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}`;
};

export const daysBetweenDates = (dateString1, dateString2) => {
  // Convertir las cadenas de fecha a objetos Date
  const date1 = new Date(dateString1);
  const date2 = new Date(dateString2);

  // Calcular la diferencia en milisegundos
  const differenceInMilliseconds = Math.abs(date2 - date1);

  // Convertir la diferencia de milisegundos a días
  const millisecondsInOneDay = 24 * 60 * 60 * 1000; // Horas * minutos * segundos * milisegundos
  const differenceInDays = Math.ceil(
    differenceInMilliseconds / millisecondsInOneDay
  );

  return differenceInDays;
};

export const getCurrentDateTimeISO = () => {
  const date = new Date();

  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0"); // Los meses en JavaScript son 0-indexados.
  const day = String(date.getUTCDate()).padStart(2, "0");
  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");
  const seconds = String(date.getUTCSeconds()).padStart(2, "0");
  const milliseconds = String(date.getUTCMilliseconds()).padStart(3, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${milliseconds}Z`;
};

export const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const formatPercentage = (value, decimalPlaces = 2) => {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "percent",
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  });

  return formatter.format(value);
};

export const formatValue = (value, decimalPlaces = 2) => {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  });

  return formatter.format(value);
};

export const getStartAndEndOfDay = () => {
  const now = new Date();

  // Obtener el inicio del día en UTC
  const startOfDay = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0)
  );

  // Obtener el final del día en UTC
  const endOfDay = new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate(),
      23,
      59,
      59
    )
  );

  // Formatear las fechas en UTC
  const formatDateUTC = (date) => {
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0"); // Los meses en JavaScript son 0-indexados.
    const day = String(date.getUTCDate()).padStart(2, "0");
    const hours = String(date.getUTCHours()).padStart(2, "0");
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");
    const seconds = String(date.getUTCSeconds()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
  };

  return {
    startOfDay: formatDateUTC(startOfDay),
    endOfDay: formatDateUTC(endOfDay),
  };
};

export const formatShortDate = (dateString) => {
  const date = new Date(dateString);
  const day = date.getUTCDate(); // Obtener el día en UTC
  const month = date.toLocaleString("es-ES", {
    month: "short",
    timeZone: "UTC",
  });
  const year = date.getUTCFullYear().toString().slice(-2);

  return `${day}-${month.charAt(0).toUpperCase() + month.slice(1)}-${year}`;
};

export function formatDateWithTimezone(dateString) {
  const date = new Date(dateString);

  const options = {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  };

  // Formatear la fecha y hora sin incluir la zona horaria
  return date.toLocaleDateString("es-ES", options).replace(",", "").trim();
}

export function formatDateTimezone(dateString) {
  const date = new Date(dateString);

  const options = {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  };

  // Formatear la fecha y hora sin incluir la zona horaria
  return date.toLocaleDateString("es-ES", options).replace(",", "").trim();
}

export const getCurrentFormattedDate = () => {
  const now = new Date();

  // Formatear componentes de la fecha en UTC
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0"); // Mes (de 0 a 11, se suma 1)
  const day = String(now.getUTCDate()).padStart(2, "0"); // Día del mes
  const hours = String(now.getUTCHours()).padStart(2, "0"); // Horas UTC
  const minutes = String(now.getUTCMinutes()).padStart(2, "0"); // Minutos UTC
  const seconds = String(now.getUTCSeconds()).padStart(2, "0"); // Segundos UTC

  // Combinar en el formato deseado
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`;
};

export const getDateTwoYearsAgo = () => {
  const now = new Date();

  // Restar 2 años a la fecha actual
  now.setFullYear(now.getFullYear() - 2);

  // Formatear componentes de la fecha
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // Mes (de 0 a 11, se suma 1)
  const day = String(now.getDate()).padStart(2, "0"); // Día del mes
  const hours = String(now.getHours()).padStart(2, "0"); // Horas
  const minutes = String(now.getMinutes()).padStart(2, "0"); // Minutos
  const seconds = String(now.getSeconds()).padStart(2, "0"); // Segundos

  // Combinar en el formato deseado
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
};

export const getDateTwoMonthsAgo = () => {
  const now = new Date();

  // Restar 2 meses a la fecha actual
  now.setMonth(now.getMonth() - 2);

  // Formatear componentes de la fecha
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // Mes (de 0 a 11, se suma 1)
  const day = String(now.getDate()).padStart(2, "0"); // Día del mes
  const hours = String(now.getHours()).padStart(2, "0"); // Horas
  const minutes = String(now.getMinutes()).padStart(2, "0"); // Minutos
  const seconds = String(now.getSeconds()).padStart(2, "0"); // Segundos

  // Combinar en el formato deseado
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
};

export const getDateTwentyDaysAgo = () => {
  const now = new Date();

  // Restar 20 días a la fecha actual
  now.setDate(now.getUTCDate() - 5);

  // Formatear componentes de la fecha
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0"); // Mes (de 0 a 11, se suma 1)
  const day = String(now.getUTCDate()).padStart(2, "0"); // Día del mes
  const hours = String(now.getUTCHours()).padStart(2, "0"); // Horas UTC
  const minutes = String(now.getUTCMinutes()).padStart(2, "0"); // Minutos UTC
  const seconds = String(now.getUTCSeconds()).padStart(2, "0"); // Segundos UTC

  // Combinar en el formato deseado
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`;
};
