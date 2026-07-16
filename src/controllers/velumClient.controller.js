import { APIs_VELUM_SERVER } from "@/utils/varGlobal";

export const connect = async (account, password) => {
  const result = { status: false, token: null };
  const url = `${APIs_VELUM_SERVER}/api/client/auth/login`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      login: account,
      password,
      password_type: "master",
    }),
  });

  const resultado = await response.json();

  if (response.status === 200) {
    result.status = true;
    result.token = resultado.token;
  }

  return result;
};

export const accountSummaryController = async (token) => {
  const response = {
    status: false,
    data: null,
    codRes: null,
    message: null,
    fields: null,
  };

  const url = `${APIs_VELUM_SERVER}/api/client/account/summary`;
  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      Authorization: `Bearer ${token}`,
    },
  });

  response.codRes = res.status;
  response.message = res.message;

  const value = await res.json();
  if (res.status === 200) {
    response.status = true;
    response.data = value;
  }

  return response;
};
