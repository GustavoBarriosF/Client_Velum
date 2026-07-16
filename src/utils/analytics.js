export const trackEvent = (eventName, eventParams = {}) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, eventParams);
  }
};

export const analytics = {
  // Cuando alguien se registra
  signUp: (method = "Email") => {
    trackEvent("sign_up", {
      method: method,
      event_category: "User",
      event_label: "Registration",
    });
  },

  // Cuando alguien ve página de precios
  viewPricing: () => {
    trackEvent("view_item_list", {
      event_category: "Engagement",
      event_label: "Pricing Page",
    });
  },

  // Cuando inicia checkout
  beginCheckout: (challengeType, price) => {
    trackEvent("begin_checkout", {
      currency: "USD",
      value: price,
      items: [
        {
          item_id: challengeType,
          item_name: `Desafío ${challengeType}`,
          price: price,
        },
      ],
    });
  },

  // Cuando completa compra
  purchase: (transactionId, challengeType, price) => {
    trackEvent("purchase", {
      transaction_id: transactionId,
      value: price,
      currency: "USD",
      items: [
        {
          item_id: challengeType,
          item_name: `Desafío ${challengeType}`,
          price: price,
        },
      ],
    });
  },

  // Click en CTA
  clickCTA: (ctaText, location) => {
    trackEvent("cta_click", {
      cta_text: ctaText,
      page_location: location,
    });
  },
};
