import { HOST_BACKEND } from "@/utils/varGlobal";

export const getRuleLost = async (token, idRule) => {
  const url = `${HOST_BACKEND}/api/v1/rulesCatalog/getRule?id=${idRule}`;

  const response = await fetch(url, {
    method: "get",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const data = await response.json();
  return data;
};
