"use client";

import Link from "next/link";
import styles from "./css/Tournaments.module.css";
import { useClient } from "@/hooks/useClient";

export default function Tournaments() {
  const { client } = useClient();

  const prizes = [
    {
      icon: "💰",
      title: "Premios en Efectivo",
      description: "Desde $350 hasta $10,000 en premios líquidos directos.",
    },
    {
      icon: "🎯",
      title: "Cuentas Fondeadas",
      description: "Gana cuentas de hasta $100K sin costo de desafío.",
    },
    {
      icon: "🎟️",
      title: "Cupones Exclusivos",
      description: "Descuentos del 30% hasta el 70% en desafíos seleccionados.",
    },
  ];

  return (
    <section id="torneos" className={styles.tournaments}>
      <div className={styles.container}>
        {/* Header principal mejorado */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>
            🏆 Torneos de Trading Veltrix
          </span>
          <h2 className={styles.sectionTitle}>
            Demuestra tu <span className={styles.gradientText}>Talento</span> y
            Gana Premios Reales
          </h2>
          <p className={styles.sectionDescription}>
            Participa en los torneos semanales, mensuales y trimestrales de
            Veltrix Funding. Compite contra traders de todo el mundo, escala
            posiciones en el ranking y gana
            <strong>
              {" "}
              premios en efectivo, cuentas fondeadas y cupones exclusivos
            </strong>
            .
            <br />
            <br />
            No solo compites por el premio…{" "}
            <strong>compites por demostrar de qué estás hecho.</strong>
          </p>
        </div>

        {/* Grid de premios */}
        <div className={styles.prizesGrid}>
          {prizes.map((prize, index) => (
            <div key={index} className={styles.prizeCard}>
              <div className={styles.prizeIcon}>{prize.icon}</div>
              <h3>{prize.title}</h3>
              <p>{prize.description}</p>
            </div>
          ))}
        </div>

        {/* Sección: Camino al torneo en 4 pasos (estilo timeline horizontal) */}
        <section className={styles.stepsSection}>
          <h3 className={styles.stepsTitle}>Tu camino al torneo en 4 pasos</h3>
          <p className={styles.stepsSubtitle}>
            Sigue estos pasos y en pocos minutos estarás compitiendo en los
            torneos de Veltrix Funding.
          </p>

          <div className={styles.stepsTimeline}>
            {/* Paso 1 */}
            <div className={styles.stepItem}>
              <div className={styles.stepCircle}>
                <span className={styles.stepNumber}>1</span>
              </div>
              <h4 className={styles.stepHeading}>Regístrate</h4>
              <p className={styles.stepText}>
                Crea tu cuenta en Veltrix Funding con tu correo y algunos datos
                básicos.
              </p>
              {client && (
                <Link
                  href="https://veltrixfunding.com/auth/auth1/register"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.stepLink}
                >
                  Crear cuenta
                </Link>
              )}
            </div>

            <div className={styles.stepArrow}>➜</div>

            {/* Paso 2 */}
            <div className={styles.stepItem}>
              <div className={styles.stepCircle}>
                <span className={styles.stepNumber}>2</span>
              </div>
              <h4 className={styles.stepHeading}>Inicia sesión</h4>
              <p className={styles.stepText}>
                Ingresa con tu usuario/correo y contraseña para acceder al
                panel.
              </p>
              {client && (
                <Link
                  href="https://veltrixfunding.com/auth/auth1/login"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.stepLink}
                >
                  Iniciar sesión
                </Link>
              )}
            </div>

            <div className={styles.stepArrow}>➜</div>

            {/* Paso 3 */}
            <div className={styles.stepItem}>
              <div className={styles.stepCircle}>
                <span className={styles.stepNumber}>3</span>
              </div>
              <h4 className={styles.stepHeading}>Recarga tu Billetera</h4>
              <p className={styles.stepText}>
                Desde <strong>“Mi Billetera”</strong> haz clic en{" "}
                <strong>“Depositar”</strong> y carga el valor del torneo o
                contáctanos por soporte.
              </p>
            </div>

            <div className={styles.stepArrow}>➜</div>

            {/* Paso 4 */}
            <div className={styles.stepItem}>
              <div className={styles.stepCircle}>
                <span className={styles.stepNumber}>4</span>
              </div>
              <h4 className={styles.stepHeading}>Inscríbete al torneo</h4>
              <p className={styles.stepText}>
                En la sección <strong>“Torneos”</strong> elige el torneo que
                quieras y haz clic en <strong>“Registrarme”</strong>. ¡Ya estás
                dentro!
              </p>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaContent}>
            <h3>¿Listo para tu próximo torneo?</h3>
            <p>
              {client
                ? "Ingresa ahora, elige tu torneo, inscríbete y empieza a competir."
                : "Crea tu cuenta, recarga tu billetera y participa en los próximos torneos de Veltrix Funding."}
            </p>
          </div>
          <Link
            href={
              client
                ? "/Dashboard/evaluation/competitions"
                : "/auth/auth1/register"
            }
            className={styles.ctaButton}
          >
            {client ? "Ver torneos disponibles" : "Crea tu cuenta"}
          </Link>
        </div>
      </div>

      {/* Elementos decorativos */}
      <div className={styles.decorativeShapes}>
        <div className={styles.shape1}></div>
        <div className={styles.shape2}></div>
        <div className={styles.shape3}></div>
      </div>
    </section>
  );
}
