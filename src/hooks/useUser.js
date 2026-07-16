import { getUser } from "@/controllers/users.controller";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";

export const USER_STATE = {
  NOT_LOGGED: null,
  NOT_KNOWN: undefined,
};

export function useUser() {
  const [user, setUser] = useState(USER_STATE.NOT_KNOWN);
  const token = Cookies.get("token");
  const userId = Cookies.get("user");

  const getUserFunction = async () => {
    const result = await getUser(userId, token);

    setUser(result.data);
  };

  useEffect(() => {
    getUserFunction();
  }, []);

  return user;
}
