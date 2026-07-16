import { HOST_BACKEND } from "@/utils/varGlobal";

export const createChallenge = async (
  token,
  phase,
  idClient,
  idPlan,
  idWallet,
  conActivacion,
  pago,
  valorPlan,
  idTransaction
) => {
  const url = `${HOST_BACKEND}/api/v1/challenge/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({
      phase,
      idClient,
      idPlan,
      idWallet,
      conActivacion,
      pago,
      valorPlan,
      idTransaction,
    }),
  });

  const data = await response.json();
  return data;
};

export const getChallengeById = async (token, challengeId) => {
  const url = `${HOST_BACKEND}/api/v1/challenge/challengeById/${challengeId}`;

  const resChallenge = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const dataChallenge = await resChallenge.json();

  return dataChallenge;
};

export const getChallengeByMonth = async (token, year, month, idClient) => {
  const url = `${HOST_BACKEND}/api/v1/challenge/challengeByMonth/${year}/${month}/${idClient}`;

  const resChallenge = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const dataChallenge = await resChallenge.json();

  return dataChallenge;
};

export const createAccountChallenge = async (
  token,
  idChallenge,
  idClient,
  phase
) => {
  const url = `${HOST_BACKEND}/api/v1/challenge/account/create`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({ idChallenge, idClient, phase }),
  });

  const data = await response.json();
  return data;
};

export const reviewRequestChallenge = async (token, login) => {
  const url = `${HOST_BACKEND}/api/v1/challenge/reviewRequest`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({ login }),
  });

  const data = await response.json();
  return data;
};
