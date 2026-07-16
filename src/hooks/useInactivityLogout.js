import { logout } from "@/controllers/users.controller";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Swal from "sweetalert2";

const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-dark",
    title: "custom-swal-title-dark",
    content: "custom-swal-content-dark",
    confirmButton: "custom-swal-confirm-dark",
    cancelButton: "custom-swal-cancel-dark",
  },
  buttonsStyling: false,
};

const useInactivityLogout = (token) => {
  const idUser = Cookies.get("user");
  const router = useRouter();
  useEffect(() => {
    let timeout;

    const resetTimeout = () => {
      // Si hay actividad, reiniciamos el temporizador de inactividad
      clearTimeout(timeout);
      timeout = setTimeout(async () => {
        if (token) {
          await logout(token);
          Swal.fire({
            ...swalConfig,
            text: "Sesion cerrada por inactividad",
            icon: "info",
            color: "#ffffff",
          }).then(() => {
            router.replace("/");
          });
        }
      }, 60 * 60 * 1000); // 5 minutos en milisegundos
    };

    // Cerrar sesión cuando el cliente recargue o cierre la página
    const handleBeforeUnload = async (event) => {
      event.preventDefault();
      if (token) {
        await logout(token, idUser);
        router.replace("/auth/auth1/login");
      }
      return (event.returnValue = "");
    };

    // Escuchar eventos de actividad del usuario
    window.addEventListener("mousemove", resetTimeout);
    window.addEventListener("keydown", resetTimeout);

    // Escuchar el evento de recarga o cierre de la página
    // window.addEventListener("beforeunload", handleBeforeUnload);

    // Llamamos a resetTimeout una vez al cargar el componente para iniciar el temporizador
    resetTimeout();

    // Limpiar los eventos y el timeout cuando se desmonte el componente
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("mousemove", resetTimeout);
      window.removeEventListener("keydown", resetTimeout);
      // window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [token]); // Agrega el token como dependencia del hook
};

export default useInactivityLogout;
