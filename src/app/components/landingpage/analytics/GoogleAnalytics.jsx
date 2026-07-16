"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    if (!GA_ID) return;

    // Enviar page_view REAL
    window.gtag?.("event", "page_view", {
      page_path: pathname,
    });
  }, [pathname]);

  return null;
}
