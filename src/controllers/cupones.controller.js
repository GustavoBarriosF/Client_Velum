import { formatDateToYYYYMMDD } from "@/utils/formatDate";
import { HOST_BACKEND } from "@/utils/varGlobal";

export const filterGeneral = async (token) => {
  const currencyDate = formatDateToYYYYMMDD(Date());
  const url = `${HOST_BACKEND}/api/v1/cupon/filter?LimitByClient=false&LimitByAfiliado=false&visible=true&estado=ACTIVO&fecha_inicio<=${currencyDate}&fecha_caducidad>=${currencyDate}`;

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

export const filterForClient = async (idClient, token) => {
  const currencyDate = formatDateToYYYYMMDD(Date());
  const url = `${HOST_BACKEND}/api/v1/cupon/filter?LimitByClient=true&LimitByAfiliado=false&visible=true&fecha_inicio<=${currencyDate}&fecha_caducidad>=${currencyDate}&ClientLimit=${idClient}`;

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

export const filterForReferrals = async (idReferrals, token) => {
  const currencyDate = formatDateToYYYYMMDD(Date());
  const url = `${HOST_BACKEND}/api/v1/cupon/filter?LimitByClient=false&LimitByAfiliado=true&visible=true&fecha_inicio<=${currencyDate}&fecha_caducidad>=${currencyDate}&ReferidoLimit=${idReferrals}`;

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

export const validaCupon = async (cuponCode, token) => {
  const currencyDate = formatDateToYYYYMMDD(Date());
  const url = `${HOST_BACKEND}/api/v1/cupon/filter?codigo=${cuponCode}`;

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

export const validaUso = async (cuponId, clientId, token) => {
  const url = `${HOST_BACKEND}/api/v1/usoCupon/obtenerUsos/${clientId}/${cuponId}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const data = await response.text();
  return data;
};

export const validaUsoGeneral = async (cuponId, token) => {
  const url = `${HOST_BACKEND}/api/v1/usoCupon/obtenerUsosCupon/${cuponId}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const data = await response.text();
  return data;
};

export const createUsoCupon = async (dataUso, token) => {
  const url = `${HOST_BACKEND}/api/v1/usoCupon`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataUso),
  });

  const data = await response.json();
  return data;
};

export const getAllCupons = async (token) => {
  const url = `${HOST_BACKEND}/api/v1/cupon/list`;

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

export const filtrarCuponesParaCliente = (cupones, idClient, idReferente) => {
  const fechaActual = new Date(); // Obtiene la fecha actual

  return cupones.filter((cupon) => {
    const fechaInicio = new Date(cupon.fecha_inicio);
    const fechaCaducidad = new Date(cupon.fecha_caducidad);

    return (
      cupon.estado.toUpperCase() === "ACTIVO" &&
      fechaActual >= fechaInicio &&
      fechaActual <= fechaCaducidad &&
      cupon.visible === true &&
      (!cupon.LimitByClient || cupon.ClientLimit === idClient) && // Validación de cliente
      (!cupon.LimitByAfiliado || cupon.ReferidoLimit === idReferente) // Validación de afiliado
    );
  });
};
