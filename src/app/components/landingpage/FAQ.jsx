"use client";

import { useState } from "react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "¿Qué es una empresa de fondeo?",
      answer:
        "Una empresa de fondeo proporciona capital a traders calificados para que operen en los mercados financieros. A cambio, compartimos las ganancias según el acuerdo establecido.",
    },
    {
      question: "¿En qué mercados puedo operar?",
      answer:
        "Puedes operar en tres mercados: Símbolos Sintéticos (disponibles 24/7, incluyendo fines de semana), Forex (pares de divisas durante horario de mercado), y Full Símbolos. Todos los mercados están disponibles en nuestros desafíos desde $5,000 hasta $100,000.",
    },
    {
      question: "¿Cuánto tiempo toma la evaluación?",
      answer:
        "Los desafíos de 1 fase tienen 30 días después de la primera operación. Los desafíos de 2 fases cuentan con tiempo ilimitado para completar las evaluaciones.",
    },
    {
      question: "¿Cuándo puedo retirar mis ganancias?",
      answer:
        "Puedes solicitar retiros una vez que estés operando con tu cuenta fondeada. Procesamos los pagos en menos de 24 horas.",
    },
    {
      question: "¿Qué pasa si pierdo dinero?",
      answer:
        "Nosotros asumimos todas las pérdidas. Tu único riesgo es la tarifa de evaluación inicial, que es mínima comparada con operar con tu propio capital.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">FAQ</span>
          <h2 className="section-title">Preguntas Frecuentes</h2>
        </div>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
            >
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{faq.question}</span>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="faq-icon"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
