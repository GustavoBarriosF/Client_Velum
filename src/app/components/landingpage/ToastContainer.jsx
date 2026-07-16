"use client";

import { useEffect } from "react";

export default function ToastContainer() {
  useEffect(() => {
    // Crear contenedor de toast si no existe
    if (!document.getElementById("toast-container")) {
      const container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
  }, []);

  return null;
}
