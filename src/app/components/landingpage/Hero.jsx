"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-background"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Cuentas de Fondeo para{" "}
              <span className="gradient-text">Traders</span>
              <br />
              Convierte tu Trading en una Carrera Profesional
            </h1>
            <p className="hero-description">
              Accede a cuentas educativas desde $5,000 hasta $100,000 USD para
              operar en Símbolos Sintéticos y Forex. Sin riesgos personales, con
              retiros rápidos y soporte 24/7.
            </p>
            <div className="hero-buttons">
              <Link href="#desafios" className="btn btn-primary btn-lg">
                <span>Explorar Desafíos</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 10H16M16 10L10 4M16 10L10 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link href="#torneos" className="btn btn-outline">
                Torneos
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <h3 className="stat-number">Nov 22</h3>
                <p className="stat-label">Lanzamiento 2025</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">$100K</h3>
                <p className="stat-label">Capital Máximo</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">24/7</h3>
                <p className="stat-label">Soporte Disponible</p>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-card">
              <Image
                src="/images/kai-elyn-hero.png"
                alt="Traders de Veltrix Funding operando con cuentas de fondeo"
                width={500}
                height={600}
                className="character-img"
                priority
              />
              <div className="floating-badge badge-1">
                <span className="badge-icon">✓</span>
                <span>Retiros en 24h</span>
              </div>
              <div className="floating-badge badge-2">
                <span className="badge-icon">📈</span>
                <span>3 Mercados</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </section>
  );
}
