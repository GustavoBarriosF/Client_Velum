"use client";

import { useClient } from "@/hooks/useClient";
import Link from "next/link";

export default function CTA() {
  const { client } = useClient();
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-content">
          <div className="cta-text">
            <h2 className="cta-title">
              ¿Listo Para Comenzar tu Carrera de Trading?
            </h2>
            <p className="cta-description">
              Únete a Veltrix Funding desde el 22 de noviembre de 2025. Opera
              con capital real desde $5,000 hasta $100,000 en Símbolos
              Sintéticos, Forex, o Full Símbolos.
            </p>
          </div>
          <div className="cta-buttons">
            <Link
              href={client ? "/Dashboard" : "/auth/auth1/login"}
              className="btn btn-primary btn-lg"
            >
              Comenzar Ahora
            </Link>
            <Link href="#contacto" className="btn btn-outline-light">
              Más Información
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
