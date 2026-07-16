import { HOST_APIs_MT5_C } from "@/utils/varGlobal";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Solo se permite el método POST" });
  }

  const { user, password } = req.body;

  if (!user || !password) {
    return res
      .status(400)
      .send({ error: "El usuario y la contraseña son obligatorios" });
  }

  const passFinal = encodeURIComponent(password);
  const url = `${HOST_APIs_MT5_C}/Connect?user=${user}&password=${passFinal}&host=access.tgshost.org&port=32943&build=3661`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const errorData = await res.json();
    return res.status(res.status).send({ status: false, error: errorData });
  }

  if (res.ok) {
    const value = await res.text();
    res.status(200).send({ status: res.ok, token: value });
  }
}
