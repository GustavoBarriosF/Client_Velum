import { HOST_BACKEND } from "@/utils/varGlobal";

export const getAllDocumentTypesController = async (token) => {
  const url = `${HOST_BACKEND}/api/v1/document-types`;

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

export const createDocumentController = async (dataDocument, token) => {
  const url = `${HOST_BACKEND}/api/v1/documents`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataDocument),
  });

  const data = await response.json();
  return data;
};

export const updateDocumentController = async (id, dataDocument, token) => {
  const url = `${HOST_BACKEND}/api/v1/documents/${id}`;

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(dataDocument),
  });

  const data = await response.json();
  return data;
};

export const getDocumentClientController = async (idClient, token) => {
  const url = `${HOST_BACKEND}/api/v1/documents/client/${idClient}`;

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
