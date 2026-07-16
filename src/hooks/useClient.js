import { getClient } from "@/controllers/clients.controller";
import Cookies from "js-cookie";
import { useEffect, useState, useCallback } from "react";

export const CLIENT_STATE = {
  NOT_LOGGED: null,
  NOT_KNOWN: undefined,
};

export function useClient() {
  const [client, setClient] = useState(CLIENT_STATE.NOT_KNOWN);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = Cookies.get("token");
  const userId = Cookies.get("user");

  const fetchClient = useCallback(async () => {
    if (!token || !userId) {
      setClient(CLIENT_STATE.NOT_LOGGED);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const result = await getClient(userId, token);
      setClient(result.data);
      setError(null);
    } catch (err) {
      setError(err);
      setClient(CLIENT_STATE.NOT_LOGGED);
    } finally {
      setLoading(false);
    }
  }, [token, userId]);

  useEffect(() => {
    fetchClient();
  }, [fetchClient]);

  return { client, loading, error };
}
