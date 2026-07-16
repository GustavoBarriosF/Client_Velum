import Image from "next/image";

export default function Benefits() {
  const benefits = [
    {
      number: "01",
      title: "Sin Riesgo Personal",
      description:
        "Opera cuentas fondeadas con nuestro capital sin comprometer tu dinero. Las pérdidas las asumimos nosotros; tu foco está en ejecutar tu plan de trading.",
    },
    {
      number: "02",
      title: "Tres Mercados para Prop Trading",
      description:
        "Construye tu estrategia en Símbolos Sintéticos (24/7), Forex o Full Símbolos. Como prop firm, te damos flexibilidad para que operes donde te sientas más fuerte.",
    },
    {
      number: "03",
      title: "Escalabilidad Real de Capital",
      description:
        "Comienza con cuentas de fondeo desde $5,000 y escala hasta $100,000 USD según tu desempeño. Cuanto mejor operas, mayor capital puedes gestionar.",
    },
    {
      number: "04",
      title: "Entorno Profesional y Herramientas",
      description:
        "Accede a plataformas de trading y herramientas de análisis pensadas para prop trading, con datos en tiempo real y condiciones competitivas para traders activos.",
    },
  ];

  return (
    <section id="beneficios" className="benefits">
      <div className="container">
        <div className="benefits-content">
          <div className="benefits-text">
            <span className="section-badge">Por Qué Elegirnos</span>
            <h2 className="section-title">
              Beneficios de Operar con Nuestra Prop Firm
            </h2>
            <p className="section-description">
              Veltrix Funding está diseñada para traders que quieren vivir del
              trading sin cargar solos con el riesgo. Nuestro modelo de cuentas
              de fondeo combina capital real, reglas claras y una política de
              retiros ágil para que puedas enfocarte en lo más importante:
              operar con disciplina y consistencia.
            </p>
            <div className="benefits-list">
              {benefits.map((benefit) => (
                <div key={benefit.number} className="benefit-item">
                  <div className="benefit-number">{benefit.number}</div>
                  <div className="benefit-content">
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="benefits-image">
            <Image
              src="/images/kai-full.png"
              alt="Trader de Veltrix Funding gestionando una cuenta fondeada"
              width={400}
              height={600}
            />
            <div className="benefits-stats">
              <div className="stat-box">
                <h4>3</h4>
                <p>Mercados</p>
              </div>
              <div className="stat-box">
                <h4>100K</h4>
                <p>Capital Máx</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
