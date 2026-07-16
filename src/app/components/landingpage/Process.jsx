import React from "react";

export default function Process() {
  const steps = [
    {
      number: "1",
      title: "Regístrate",
      description:
        "Crea tu cuenta y elige el desafío que mejor se adapte a tus objetivos.",
    },
    {
      number: "2",
      title: "Evaluación",
      description:
        "Completa las fases de evaluación demostrando tu habilidad como trader.",
    },
    {
      number: "3",
      title: "Opera Fondeado",
      description:
        "Recibe tu cuenta fondeada y comienza a operar para obtener una recompensa por tu operativa.",
    },
    {
      number: "4",
      title: "Retira Ganancias",
      description: "Solicita retiros y recibe tu dinero.",
    },
  ];

  return (
    <section className="process">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Cómo Funciona</span>
          <h2 className="section-title">Tu Camino al Éxito en 4 Pasos</h2>
        </div>
        <div className="process-steps">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <div className="step">
                <div className="step-number">{step.number}</div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="step-arrow">
                  <svg width="60" height="20" viewBox="0 0 60 20" fill="none">
                    <path
                      d="M0 10H58M58 10L48 1M58 10L48 19"
                      stroke="#07ff72"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
