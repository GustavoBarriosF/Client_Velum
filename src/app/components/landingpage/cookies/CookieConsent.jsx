"use client";

import { useState, useEffect } from "react";

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("veltrix_cookie_consent");
    if (!consent) setShowBanner(true);
  }, []);

  const updateConsent = (status) => {
    if (!window.gtag) return;

    const isGranted = status === "granted";

    window.gtag("consent", "update", {
      ad_storage: isGranted ? "granted" : "denied",
      analytics_storage: isGranted ? "granted" : "denied",
      ad_user_data: isGranted ? "granted" : "denied",
      ad_personalization: isGranted ? "granted" : "denied",
    });
  };

  const acceptCookies = () => {
    localStorage.setItem("veltrix_cookie_consent", "granted");
    updateConsent("granted");
    setShowBanner(false);
  };

  const rejectCookies = () => {
    localStorage.setItem("veltrix_cookie_consent", "denied");
    updateConsent("denied");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        background: "#122034",
        color: "white",
        padding: "18px 24px",
        width: "100%",
        zIndex: "9999",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 -4px 12px rgba(0,0,0,0.3)",
      }}
    >
      <p style={{ margin: 0, fontSize: "14px", maxWidth: "70%" }}>
        Utilizamos cookies para mejorar tu experiencia y analizar el uso del
        sitio. Puedes aceptar o rechazar. Solo se activarán si das tu
        consentimiento.
      </p>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={rejectCookies}
          style={{
            background: "transparent",
            border: "1px solid #07ff72",
            color: "#07ff72",
            padding: "6px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Rechazar
        </button>

        <button
          onClick={acceptCookies}
          style={{
            background: "#07ff72",
            border: "none",
            padding: "6px 14px",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
            color: "#122034",
          }}
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}
