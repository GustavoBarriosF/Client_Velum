import { HOST_BACKEND } from "@/utils/varGlobal";

export const login = async (user, password) => {
  const url = `${HOST_BACKEND}/api/v1/users/login`;

  const response = await fetch(url, {
    method: "POST", // O 'POST' si la API requiere un POST request
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user,
      password,
      typeUser: "client",
    }),
  });

  const data = await response.json();
  return data;
};

export const resetPassword = async (password, user, newPassword, token) => {
  const url = `${HOST_BACKEND}/api/v1/users/resetPassword`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({
      user,
      password,
      newPassword,
    }),
  });

  const data = await response.json();
  return data;
};

export const verifyToken = async (token) => {
  const url = `${HOST_BACKEND}/api/v1/users/verifyToken`;

  const response = await fetch(url, {
    method: "GET", // O 'POST' si la API requiere un POST request
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  if (!response.ok) {
    throw new Error(`Error: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
};

export const logout = async (token, idUser) => {
  const url = `${HOST_BACKEND}/api/v1/users/logout`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token,
      idUser,
    },
  });

  const data = await response.json();
  return data;
};

export const setupTwoFactorAuthController = async (userId, token) => {
  const url = `${HOST_BACKEND}/api/v1/users/setupTwoFactorAuth`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({
      userId,
    }),
  });

  const data = await response.json();
  return data;
};

export const verifyTwoFactorAuth = async (userId, token, key) => {
  const url = `${HOST_BACKEND}/api/v1/users/verifyTwoFactorAuth`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({
      userId,
      key,
    }),
  });

  const data = await response.json();
  return data;
};

export const getUser = async (userId, token) => {
  const url = `${HOST_BACKEND}/api/v1/users/getUser?userId=${userId}`;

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

export const userUpdate = async (userId, token, dataUser) => {
  const url = `${HOST_BACKEND}/api/v1/users/update`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({
      userId,
      dataUser,
    }),
  });

  const data = await response.json();
  return data;
};

export const createUser = async (dataUser) => {
  const url = `${HOST_BACKEND}/api/v1/users/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataUser),
  });

  const data = await response.json();
  return data;
};

export const emailValidationController = async (dataValidation) => {
  const url = `${HOST_BACKEND}/api/v1/users/verify-email`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataValidation),
  });

  const data = await response.json();
  return { status: response.ok, data };
};

export const resetPasswordController = async (dataReset) => {
  const url = `${HOST_BACKEND}/api/v1/users/request-reset-password`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataReset),
  });

  const data = await response.json();
  return { status: response.ok, data };
};

export const verifyPasswordController = async (dataVerify) => {
  const url = `${HOST_BACKEND}/api/v1/users/verify-password`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataVerify),
  });

  const data = await response.json();
  return { status: response.ok, data };
};

export const resetAdminPasswordController = async (dataReset) => {
  const url = `${HOST_BACKEND}/api/v1/users/resetAdminPassword`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataReset),
  });

  const data = await response.json();
  return { status: response.ok, data };
};

export const resendVerificationController = async (dataResend) => {
  const url = `${HOST_BACKEND}/api/v1/users/resendverification`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dataResend),
  });

  const data = await response.json();
  return { status: response.ok, data };
};
