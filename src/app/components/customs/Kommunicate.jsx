"use client";

import { useEffect } from "react";

export default function KommunicateChat() {
  useEffect(() => {
    // Verifica que estamos en el cliente
    if (typeof window !== "undefined") {
      // Función para cargar Kommunicate
      (function (d, m) {
        var kommunicateSettings = {
          appId: process.env.NEXT_PUBLIC_KOMMUNICATE_APP_ID,
          automaticChatOpenOnNavigation: true,
          popupWidget: true,
        };

        var s = document.createElement("script");
        s.type = "text/javascript";
        s.async = true;
        s.src = "https://widget.kommunicate.io/v2/kommunicate.app";

        var h = document.getElementsByTagName("head")[0];
        h.appendChild(s);

        window.kommunicate = m;
        m._globals = kommunicateSettings;
      })(document, window.kommunicate || {});
    }
  }, []);

  return null; // Este componente no renderiza nada visible
}
