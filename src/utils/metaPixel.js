export const fbPixel = {
  // PageView (ya incluido en código base)

  // Registro
  trackSignUp: () => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "CompleteRegistration");
    }
  },

  // Inicio checkout
  trackInitiateCheckout: (value, currency = "USD") => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "InitiateCheckout", {
        value: value,
        currency: currency,
      });
    }
  },

  // Compra
  trackPurchase: (value, currency = "USD") => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "Purchase", {
        value: value,
        currency: currency,
      });
    }
  },

  // Lead (cuando alguien deja email)
  trackLead: () => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "Lead");
    }
  },
};
