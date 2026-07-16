import Image from "next/image";
import Link from "next/link";
import TrustScoreCard from "../myComponents/TrustScoreCard";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <Image
              src="/images/logo.png"
              alt="Veltrix Funding"
              width={160}
              height={40}
              className="footer-logo"
            />
            <p className="footer-description">
              Empoderando traders en todo el mundo con capital real y
              oportunidades ilimitadas desde el 22 de noviembre de 2025.
            </p>
            <div className="social-links">
              <a
                href="https://t.me/veltrixfunding"
                aria-label="Telegram"
                target="_blank"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 240 240"
                  fill="currentColor"
                >
                  <path d="M120 0C53.73 0 0 53.73 0 120s53.73 120 120 120 120-53.73 120-120S186.27 0 120 0zm58.47 81.71l-24.39 115.19c-1.84 8.13-6.64 10.13-13.46 6.31l-37.23-27.42-17.98 17.32c-1.98 1.98-3.63 3.63-7.45 3.63l2.65-37.66 68.53-61.85c2.98-2.65-.66-4.13-4.65-1.48L67.7 130.27l-36.57-11.43c-7.96-2.49-8.13-7.96 1.65-11.78l143.07-55.17c6.64-2.49 12.45 1.48 10.62 9.82z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/veltrixfunding?igsh=b3k1ejQ5OGhwODVx"
                aria-label="Instagram"
                target="_blank"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M12.5 0h-5A7.5 7.5 0 0 0 0 7.5v5A7.5 7.5 0 0 0 7.5 20h5a7.5 7.5 0 0 0 7.5-7.5v-5A7.5 7.5 0 0 0 12.5 0zm5 12.5a5 5 0 0 1-5 5h-5a5 5 0 0 1-5-5v-5a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v5z" />
                  <path d="M10 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 7.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  <circle cx="15.5" cy="4.5" r="1" />
                </svg>
              </a>
              <a href="#" aria-label="YouTube" target="_blank">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M23.5 6.2c-.3-1.2-1.2-2.1-2.4-2.4C19.3 3.5 12 3.5 12 3.5s-7.3 0-9.1.3C1.7 4.1.8 5 .5 6.2.2 7.4 0 9.1 0 12s.2 4.6.5 5.8c.3 1.2 1.2 2.1 2.4 2.4 1.8.3 9.1.3 9.1.3s7.3 0 9.1-.3c1.2-.3 2.1-1.2 2.4-2.4.3-1.2.5-2.9.5-5.8s-.2-4.6-.5-5.8zM9.6 15.5V8.5l6.4 3.5-6.4 3.5z" />
                </svg>
              </a>
            </div>
            {/* <TrustScoreCard score={3.8} /> */}
            {/* <div
              className="trustpilot-widget"
              data-locale="es-ES"
              data-template-id="56278e9abfbbba0bdcd568bc"
              data-businessunit-id="6959c94fca6f6aed3292d8d3"
              data-style-height="52px"
              data-style-width="100%"
              data-token="3ca675f3-0fb3-49ce-b27a-04c16484531b"
              style={{ maxWidth: "350px", margin: "0 auto" }}
            >
              <a
                href="https://es.trustpilot.com/review/veltrixfunding.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver nuestras reseñas en Trustpilot"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                Trustpilot
              </a>
            </div> */}
          </div>
          <div className="footer-column">
            <h4 className="footer-title">Empresa</h4>
            <ul className="footer-links">
              <li>
                <Link href="#nosotros">Sobre Nosotros</Link>
              </li>
              <li>
                <Link href="#desafios">Desafíos</Link>
              </li>
              {/* <li>
                <Link href="#">Blog</Link>
              </li> */}
              <li>
                <Link href="#torneos">Torneos</Link>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4 className="footer-title">Recursos</h4>
            <ul className="footer-links">
              {/* <li>
                <Link href="#">Centro de Ayuda</Link>
              </li> */}
              <li>
                <Link href="/academy">Academia</Link>
              </li>
              {/* <li>
                <Link href="#">Herramientas</Link>
              </li>
              <li>
                <Link href="#">API Documentation</Link>
              </li> */}
            </ul>
          </div>
          <div className="footer-column">
            <h4 className="footer-title">Legal</h4>
            <ul className="footer-links">
              <li>
                <Link href="/terminos-y-condiciones">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/politica-de-cookies">Política de Cookies</Link>
              </li>
              <li>
                <Link href="/divulgacion-de-riesgos">
                  Divulgación de Riesgos
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Veltrix Funding. Todos los derechos reservados.</p>
          <p className="footer-disclaimer">
            Advertencia de riesgo: El trading de Símbolos Sintéticos y Forex
            conlleva un alto nivel de riesgo y puede no ser adecuado para todos
            los inversores. Opera responsablemente.
          </p>
        </div>
      </div>
    </footer>
  );
}
