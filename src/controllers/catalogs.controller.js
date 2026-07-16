import { HOST_BACKEND } from "@/utils/varGlobal";

export const planTypesAllController = async (token) => {
  const url = `${HOST_BACKEND}/api/v1/catalog/plantypes`;

  const response = await fetch(url, {
    method: "get",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const { data } = await response.json();
  return { status: response.ok, data };
};
