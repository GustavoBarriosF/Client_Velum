"use client";

let toastCounter = 0;

export function showToast(message, type = "info", title = "") {
  // Solo ejecutar en el cliente
  if (typeof window === "undefined") {
    console.warn("Toast called on server side");
    return;
  }

  const icons = {
    info: "ℹ️",
    success: "✓",
    warning: "⚠️",
    error: "✕",
  };

  const defaultTitles = {
    info: "Información",
    success: "¡Éxito!",
    warning: "Atención",
    error: "Error",
  };

  // Encontrar o crear contenedor
  let container = document.querySelector("#toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  // Crear toast único
  const toastId = `toast-${Date.now()}-${toastCounter++}`;
  const toast = document.createElement("div");
  toast.id = toastId;
  toast.className = `toast ${type}`;

  toast.innerHTML = `
    <div class="toast-icon">${icons[type]}</div>
    <div class="toast-content">
      <div class="toast-title">${title || defaultTitles[type]}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close" type="button" aria-label="Cerrar notificación">×</button>
  `;

  // Añadir al contenedor
  container.appendChild(toast);

  // Cerrar al hacer clic
  const closeBtn = toast.querySelector(".toast-close");
  const closeToast = () => {
    toast.style.animation = "fadeOut 0.4s ease forwards";
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 400);
  };

  closeBtn.addEventListener("click", closeToast);

  // Auto-cerrar después de 3 segundos
  setTimeout(closeToast, 3000);
}
