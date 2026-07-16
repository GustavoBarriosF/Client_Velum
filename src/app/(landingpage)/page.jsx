// app/page.jsx
import "./otrosCSS.css";
import Navbar from "../components/landingpage/Navbar";
import Hero from "../components/landingpage/Hero";
import Challenges from "../components/landingpage/Challenges";
import Tournaments from "../components/landingpage/Tournaments";
import About from "../components/landingpage/About";
import Benefits from "../components/landingpage/Benefits";
import FAQ from "../components/landingpage/FAQ";
import CTA from "../components/landingpage/CTA";
import Contact from "../components/landingpage/Contact";
import Footer from "../components/landingpage/Footer";
import Process from "../components/landingpage/Process";

export const metadata = {
  title:
    "Veltrix Funding | Cuentas de Fondeo para Traders - Prop Firm Profesional",
  description:
    "Cuentas de fondeo desde $5,000 hasta $100,000 USD para operar en Símbolos Sintéticos, Forex y Full Símbolos. Desafíos con reglas claras, sin riesgo personal, retiros rápidos y soporte 24/7.",
  keywords: [
    "cuentas fondeadas",
    "prop firm",
    "prop trading",
    "fondeo para traders",
    "cuentas de trading",
    "desafíos de trading",
    "funded accounts",
    "Veltrix Funding",
  ],
  alternates: {
    canonical: "https://veltrixfunding.com",
  },
  openGraph: {
    title: "Veltrix Funding | Cuentas de Fondeo para Traders",
    description:
      "Opera con capital real en Símbolos Sintéticos, Forex y Full Símbolos. Prop firm con reglas claras, retiros rápidos y soporte permanente.",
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
  twitter: {
    card: "summary_large_image",
    title: "Veltrix Funding – Cuentas de Fondeo para Traders",
    description:
      "Participa en desafíos de trading y consigue una cuenta fondeada de hasta $100,000 USD con reglas claras y retiros rápidos.",
    images: ["https://veltrixfunding.com/opengraph-image.png"],
  },
};

function getStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: "Veltrix Funding",
    url: "https://veltrixfunding.com",
    logo: "https://veltrixfunding.com/images/logo.png",
    description:
      "Veltrix Funding es una prop firm que ofrece cuentas de fondeo para traders desde $5,000 hasta $100,000 USD, con reglas claras, soporte 24/7 y retiros rápidos.",
    sameAs: [
      "https://t.me/veltrixfunding",
      "https://www.instagram.com/veltrixfunding",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "PA",
    },
    areaServed: {
      "@type": "GeoCircle",
      description: "Traders de todo el mundo",
    },
  };
}

export default function Home() {
  const structuredData = JSON.stringify(getStructuredData());

  return (
    <>
      <Navbar />
      <Hero />
      <Process />
      <Challenges />
      <Tournaments />
      <About />
      <Benefits />
      <FAQ />
      <CTA />
      <Contact />

      {/* Bloque extra de contenido SEO (texto explicativo para Google) */}
      <section className="seo-section">
        <div className="container">
          <h2>Cuentas de Fondeo para Traders con Reglas Claras</h2>
          <p>
            Veltrix Funding es una prop firm diseñada para traders que desean
            operar con capital real sin arriesgar su propio dinero. A través de
            desafíos de trading de 1 y 2 fases, los traders pueden acceder a
            cuentas fondeadas desde $5,000 hasta $100,000 USD en mercados como
            Símbolos Sintéticos, Forex y Full Símbolos.
          </p>
          <p>
            Nuestro modelo se centra en reglas transparentes, gestión del
            riesgo, y una estructura de pagos competitiva con retiros rápidos.
            No establecemos un tiempo máximo para superar las fases, pero sí un
            periodo máximo de inactividad de 30 días consecutivos. Si el trader
            deja de operar durante más de 30 días, el desafío se invalida por
            inactividad, manteniendo así cuentas activas y responsables.
          </p>
          <h3>Ventajas de operar con una Prop Firm como Veltrix Funding</h3>
          <ul>
            <li>Sin riesgo personal: operas con nuestro capital.</li>
            <li>
              Retiros rápidos en menos de 24 horas cuando alcanzas tus
              objetivos.
            </li>
            <li>
              Tres mercados disponibles para adaptarse a tu estilo de trading.
            </li>
            <li>
              Reglas claras y divulgación de riesgos para una operación
              responsable.
            </li>
          </ul>
        </div>
      </section>

      <Footer />

      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
    </>
  );
}
