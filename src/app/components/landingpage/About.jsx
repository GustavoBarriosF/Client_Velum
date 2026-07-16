import Image from "next/image";

export default function About() {
  const features = [
    {
      icon: (
        <path
          d="M20 5L25 15L35 16.5L27.5 24L29.5 35L20 29.5L10.5 35L12.5 24L5 16.5L15 15L20 5Z"
          stroke="#07ff72"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
      title: "Capital Real en Cuentas Fondeadas",
      text: "Opera con cuentas de fondeo para traders desde $5,000 hasta $100,000 USD sin arriesgar tu propio dinero. Tú pones la estrategia, nosotros el capital.",
    },
    {
      icon: (
        <path
          d="M20 5C11.7 5 5 11.7 5 20C5 28.3 11.7 35 20 35C28.3 35 35 28.3 35 20C35 11.7 28.3 5 20 5ZM20 30C14.5 30 10 25.5 10 20C10 14.5 14.5 10 20 10C25.5 10 30 14.5 30 20C30 25.5 25.5 30 20 30Z"
          stroke="#07ff72"
          strokeWidth="2"
        />
      ),
      title: "Tres Mercados para tu Estilo",
      text: "Opera en Símbolos Sintéticos 24/7, Forex o Full Símbolos. Nuestra prop firm se adapta a tu estrategia y a tu forma de leer el mercado.",
    },
    {
      icon: (
        <path
          d="M20 10V20L30 25M35 20C35 28.2843 28.2843 35 20 35C11.7157 35 5 28.2843 5 20C5 11.7157 11.7157 5 20 5C28.2843 5 35 11.7157 35 20Z"
          stroke="#07ff72"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
      title: "Retiros Rápidos para Traders Fondeados",
      text: "Cuando alcanzas tus objetivos, puedes solicitar tus retiros y recibir tus ganancias en menos de 24 horas, con un proceso directo y transparente.",
    },
    {
      icon: (
        <path
          d="M5 20L15 30L35 10"
          stroke="#07ff72"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
      title: "Prop Firm con Reglas Claras",
      text: "Diseñamos desafíos de trading con reglas simples, divulgación de riesgos y sin letra pequeña. Sabes exactamente qué necesitas para conseguir tu cuenta fondeada.",
    },
  ];

  return (
    <section id="nosotros" className="about">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Quiénes Somos</span>
          <h2 className="section-title">
            Prop Firm de Cuentas de Fondeo para Traders en Todo el Mundo
          </h2>
          <p className="section-description">
            Veltrix Funding nace el 22 de noviembre de 2025 como una prop firm
            enfocada en traders que quieren dar el salto a operar con capital
            real. Nuestro objetivo es conectar tu habilidad en los mercados con
            cuentas fondeadas sólidas, reglas transparentes y una estructura de
            pagos justa.
          </p>
          <p className="section-description">
            Ofrecemos desafíos de trading en Símbolos Sintéticos, Forex y Full
            Símbolos, pensados para evaluar tu consistencia, tu gestión del
            riesgo y tu disciplina como trader profesional, sin que tengas que
            poner en juego tu propio capital.
          </p>
        </div>
        <div className="about-content">
          <div className="about-image">
            <Image
              src="/images/elyn-full.png"
              alt="Trader fondeada de Veltrix Funding operando con cuenta de fondeo"
              width={400}
              height={500}
            />
            <div className="about-badge">
              <span className="badge-number">2025</span>
              <span className="badge-text">Lanzamiento</span>
            </div>
          </div>
          <div className="about-features">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    {feature.icon}
                  </svg>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-text">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
