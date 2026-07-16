import "./global.css";
import React from "react";
import { Providers } from "@/store/providers";
import MyApp from "./app";
import Script from "next/script";
import { Exo_2, Montserrat } from "next/font/google";
import CookieConsent from "./components/landingpage/cookies/CookieConsent";
import GoogleAnalytics from "./components/landingpage/analytics/GoogleAnalytics";
import KommunicateChat from "./components/customs/Kommunicate";

const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-primary",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-secondary",
  display: "swap",
});

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata = {
  // Metadata genérica para todo el sitio (dashboard, auth, etc.)
  title: "Veltrix Funding | Cuentas de Fondeo para Traders",
  description:
    "Veltrix Funding es una prop firm que ofrece cuentas de fondeo desde $5,000 hasta $100,000 USD para traders que operan en Símbolos Sintéticos, Forex y Full Símbolos.",
  keywords: [
    "cuentas fondeadas",
    "prop firm",
    "prop trading",
    "fondeo para traders",
    "cuentas de trading",
    "símbolos sintéticos",
    "forex",
    "Veltrix Funding",
  ],
  openGraph: {
    title: "Veltrix Funding | Cuentas de Fondeo para Traders",
    description:
      "Opera con capital real en Veltrix Funding. Desafíos de trading, cuentas fondeadas y retiros rápidos para traders de todo el mundo.",
    url: "https://veltrixfunding.com",
    siteName: "Veltrix Funding",
    images: [
      {
        url: "https://veltrixfunding.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Veltrix Funding - Cuentas de fondeo para traders",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${exo2.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-MJQ1SSMM07"
        />

        <Script
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MJQ1SSMM07');
          `,
          }}
        />

        {/* Meta Pixel Code */}
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}
            (window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');

            fbq('init', '1751212888903252');
            fbq('track', 'PageView');
          `}
        </Script>

        {/* TrustBox script */}
        <Script
          type="text/javascript"
          src="//widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
          async
        />
      </head>
      <body>
        <Providers>
          <MyApp>{children}</MyApp>
        </Providers>

        {/* Componente cliente que escucha cambios de ruta */}
        <CookieConsent />
        <GoogleAnalytics />
        {/* <KommunicateChat /> */}
      </body>
    </html>
  );
}
