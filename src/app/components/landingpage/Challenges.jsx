"use client";

import { useState, useEffect } from "react";
import { challengeData } from "@/lib/challengeData";
import { showToast } from "@/lib/toast";

export default function Challenges() {
  const [currentMarket, setCurrentMarket] = useState("sinteticos");
  const [currentPhase, setCurrentPhase] = useState("1fase");
  const [currentSize, setCurrentSize] = useState("5k");
  const [mounted, setMounted] = useState(false);

  // Esperar a que el componente esté montado
  useEffect(() => {
    setMounted(true);
  }, []);

  const data = challengeData[currentMarket]?.[currentPhase]?.[currentSize];

  const handleMarketChange = (market) => {
    if (!mounted) return;

    setCurrentMarket(market);

    // Si cambiamos a Full y estamos en 5k, cambiar a 10k
    if (market === "full" && currentSize === "5k") {
      setCurrentSize("10k");

      // Mostrar toast después de que el DOM se actualice
      setTimeout(() => {
        showToast(
          "Full Símbolos comienza desde $10K. Hemos ajustado tu selección.",
          "info",
          "Información"
        );
      }, 100);
    }
  };

  const handleSizeChange = (size) => {
    if (!mounted) return;

    // Prevenir seleccionar 5k en Full
    if (currentMarket === "full" && size === "5k") {
      showToast(
        "El mercado Full Símbolos comienza desde $10K",
        "warning",
        "¡Atención!"
      );
      return;
    }

    setCurrentSize(size);
  };

  const renderTable = () => {
    if (!data) return null;

    if (currentPhase === "1fase") {
      return (
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Fase Desafío</th>
              <th>Fase Fondeo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="label-cell">Drawdown</td>
              <td>{data.drawdownDesafio}</td>
              <td>{data.drawdownFondeo}</td>
            </tr>
            <tr>
              <td className="label-cell">Pérdida Diaria</td>
              <td>{data.perdidaDiariaDesafio}</td>
              <td>{data.perdidaDiariaFondeo}</td>
            </tr>
            <tr>
              <td className="label-cell">Pérdida Total</td>
              <td>{data.perdidaTotalDesafio}</td>
              <td>{data.perdidaTotalFondeo}</td>
            </tr>
            <tr>
              <td className="label-cell">Objetivo</td>
              <td>{data.objetivoDesafio}</td>
              <td>{data.objetivoFondeo}</td>
            </tr>
            <tr>
              <td className="label-cell">Días Mínimos</td>
              <td>{data.diasMinimos}</td>
              <td>{data.diasMinimosFondeo}</td>
            </tr>
            <tr>
              <td className="label-cell">Apalancamiento</td>
              <td colSpan="2" style={{ textAlign: "center" }}>
                {data.apalancamiento}
              </td>
            </tr>
            <tr>
              <td className="label-cell">Máximo Pago</td>
              <td colSpan="2" style={{ textAlign: "center" }}>
                {data.maximoPago}
              </td>
            </tr>
            <tr>
              <td className="label-cell">División de Gana</td>
              <td colSpan="2" style={{ textAlign: "center" }}>
                {data.divisionGana}
              </td>
            </tr>
            <tr>
              <td className="label-cell">Reembolso</td>
              <td colSpan="2" style={{ textAlign: "center" }}>
                {data.reembolso}
              </td>
            </tr>
          </tbody>
        </table>
      );
    } else if (currentPhase === "0fases") {
      return (
        <table>
          <thead>
            <tr>
              <th></th>

              <th>Fase Fondeo</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="label-cell">Drawdown</td>
              <td>{data.drawdownFondeo}</td>
              <td></td>
            </tr>
            <tr>
              <td className="label-cell">Pérdida Diaria</td>
              <td>{data.perdidaDiariaFondeo}</td>
              <td></td>
            </tr>
            <tr>
              <td className="label-cell">Pérdida Total</td>
              <td>{data.perdidaTotalFondeo}</td>
              <td></td>
            </tr>
            <tr>
              <td className="label-cell">Objetivo</td>
              <td>{data.objetivoFondeo}</td>
              <td></td>
            </tr>
            <tr>
              <td className="label-cell">Días Mínimos</td>
              <td style={{ textAlign: "center" }}>{data.diasMinimos}</td>
              <td></td>
            </tr>
            <tr>
              <td className="label-cell">Apalancamiento</td>
              <td style={{ textAlign: "center" }}>{data.apalancamiento}</td>
              <td></td>
            </tr>
            <tr>
              <td className="label-cell">Máximo Pago</td>
              <td style={{ textAlign: "center" }}>{data.maximoPago}</td>
              <td></td>
            </tr>
            <tr>
              <td className="label-cell">División de Gana</td>
              <td style={{ textAlign: "center" }}>{data.divisionGana}</td>
              <td></td>
            </tr>
            <tr>
              <td className="label-cell">Reembolso</td>
              <td style={{ textAlign: "center" }}>{data.reembolso}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      );
    } else {
      return (
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Fase Desafío 1</th>
              <th>Fase Desafío 2</th>
              <th>Fase Fondeo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="label-cell">Drawdown</td>
              <td>{data.drawdownDesafio1}</td>
              <td>{data.drawdownDesafio2}</td>
              <td>{data.drawdownFondeo}</td>
            </tr>
            <tr>
              <td className="label-cell">Pérdida Diaria</td>
              <td>{data.perdidaDiariaDesafio1}</td>
              <td>{data.perdidaDiariaDesafio2}</td>
              <td>{data.perdidaDiariaFondeo}</td>
            </tr>
            <tr>
              <td className="label-cell">Pérdida Total</td>
              <td>{data.perdidaTotalDesafio1}</td>
              <td>{data.perdidaTotalDesafio2}</td>
              <td>{data.perdidaTotalFondeo}</td>
            </tr>
            <tr>
              <td className="label-cell">Objetivo</td>
              <td>{data.objetivoDesafio1}</td>
              <td>{data.objetivoDesafio2}</td>
              <td>{data.objetivoFondeo}</td>
            </tr>
            <tr>
              <td className="label-cell">Días Mínimos</td>
              <td>{data.diasMinimos}</td>
              <td>{data.diasMinimos}</td>
              <td>{data.diasMinimosFondeo}</td>
            </tr>
            <tr>
              <td className="label-cell">Apalancamiento</td>
              <td colSpan="3" style={{ textAlign: "center" }}>
                {data.apalancamiento}
              </td>
            </tr>
            <tr>
              <td className="label-cell">Máximo Pago</td>
              <td colSpan="3" style={{ textAlign: "center" }}>
                {data.maximoPago}
              </td>
            </tr>
            <tr>
              <td className="label-cell">División de Gana</td>
              <td colSpan="3" style={{ textAlign: "center" }}>
                {data.divisionGana}
              </td>
            </tr>
            <tr>
              <td className="label-cell">Reembolso</td>
              <td colSpan="3" style={{ textAlign: "center" }}>
                {data.reembolso}
              </td>
            </tr>
          </tbody>
        </table>
      );
    }
  };

  // No renderizar hasta que esté montado (evita hidratación)
  if (!mounted) {
    return (
      <section id="desafios" className="challenges">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Nuestros Desafíos</span>
            <h2 className="section-title">Cargando...</h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="desafios" className="challenges">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Nuestros Desafíos</span>
          <h2 className="section-title">Tu Decisión, Tus Ganancias</h2>
          <p className="section-description">
            Elige entre 3 mercados diferentes y el tamaño de capital que mejor
            se adapte a tu estrategia de trading. Todos nuestros desafíos de
            fondeo están diseñados para evaluar tu consistencia, disciplina y
            gestión del riesgo como trader profesional.
          </p>
        </div>

        {/* Market Tabs */}
        <div className="market-tabs">
          {[
            { key: "sinteticos", label: "Sintéticos" },
            { key: "forex", label: "Forex" },
            // { key: "full", label: "Full Símbolos" },
          ].map(({ key, label }) => (
            <button
              key={key}
              className={`market-tab ${currentMarket === key ? "active" : ""}`}
              onClick={() => handleMarketChange(key)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>

        {/* Phase Tabs */}
        <div className="phase-tabs">
          {[
            { key: "1fase", label: "1 Fase" },
            { key: "2fases", label: "2 Fases" },
            { key: "0fases", label: "Fondeo Directo" },
          ].map(({ key, label, FD }) => {
            if (currentMarket === "full" && key === "0fases") return null; // O simplemente omitir

            return (
              <button
                key={key}
                className={`phase-tab ${currentPhase === key ? "active" : ""}`}
                onClick={() => setCurrentPhase(key)}
                type="button"
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Size Selection */}
        <div className="size-selection">
          {["5k", "10k", "25k", "50k", "100k"].map((size) => (
            <button
              key={size}
              className={`size-btn ${currentSize === size ? "active" : ""}`}
              onClick={() => handleSizeChange(size)}
              type="button"
            >
              ${size.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Challenge Card */}
        {data && (
          <div
            className="challenge-card"
            style={{
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Banda de descuento */}
            {data.discount > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: "15px",
                  right: "-30px",
                  zIndex: 10,
                  background:
                    "linear-gradient(135deg, #f44336 0%, #d32f2f 100%)",
                  color: "#ffffff",
                  padding: "5px 40px",
                  transform: "rotate(45deg)",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  boxShadow: "0 4px 12px rgba(244, 67, 54, 0.5)",
                  textAlign: "center",
                  minWidth: "120px",
                }}
              >
                {Math.round(data.discount * 100)}% OFF
              </div>
            )}

            <div className="challenge-header">
              <div className="challenge-info">
                <h3>
                  Tamaño: <span>{currentSize.toUpperCase()} USD</span>
                </h3>
                <p>
                  Precio Evaluación:{" "}
                  <span>
                    $ {(data.price * (1 - data.discount)).toFixed(2)} USD
                  </span>{" "}
                  {data.price * (1 - data.discount) < data?.price && (
                    <span
                      style={{
                        color: "red",
                        paddingLeft: "8px",
                        textDecoration: "line-through",
                      }}
                    >
                      $ {data.price.toFixed(2)} USD
                    </span>
                  )}
                </p>
                <p>
                  Precio Activación:{" "}
                  <span>
                    {data.activation === "-" ? "-" : `$ ${data.activation} USD`}{" "}
                  </span>
                </p>
              </div>
              <button className="btn btn-primary btn-lg" type="button">
                Comprar
              </button>
            </div>

            <div className="challenge-table">{renderTable()}</div>

            <div className="challenge-notes">
              <p>
                <strong>Nota:</strong> En los desafíos de 1 fase se paga un
                valor inicial para comenzar la etapa de evaluación. Al cumplir
                los objetivos de dicha fase, el cliente deberá pagar el saldo
                correspondiente al plan adquirido para que se realice la entrega
                de la fase fondeada. Estos pagos no son recurrentes; solo se
                cobran una vez por cada cuenta de 1 fase.
                <br />
                En los desafíos de 2 fases, únicamente se paga el valor del
                desafío para obtener acceso a ambas fases.
              </p>

              <p>
                Los desafíos no están sujetos a un plazo máximo para completar
                sus fases. Sin embargo, se establece un período máximo de
                inactividad de 30 días consecutivos. Los desafíos que excedan
                dicho período sin registrar actividad serán automáticamente
                invalidados por inactividad.
              </p>
              {/* <p>
                <strong>Nota:</strong> Los desafíos no están sujetos a un plazo
                máximo para la superación de sus fases. No obstante, se
                establece un período máximo de inactividad de 30 días
                consecutivos. Aquellos desafíos que excedan dicho período sin
                registrar actividad serán automáticamente invalidados por
                inactividad.
              </p> */}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
