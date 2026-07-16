import { HOST_BACKEND } from "@/utils/varGlobal";

export const twoFactorAuthByEmail = async (idCliente) => {
  const url = `${HOST_BACKEND}/api/v1/transactions/generate2fabyemail`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ idCliente }),
  });

  const data = await response.json();
  return data;
};

export const twoFactorAuthValidationController = async (dataValidation) => {
  const url = `${HOST_BACKEND}/api/v1/transactions/verify2fabyemail`;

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
