import './Steps.css';

const stepsData = [
  {
    id: 1,
    name: "Titulado Ntro. Padre Jesús Nazareno",
    artist: "Anonimo",
    year: "Siglo XVII",
    image: "https://images.unsplash.com/photo-1616238612760-b605abfc0e87?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "La Verónica",
    artist: "Escuela Local",
    year: "Siglo XVIII",
    image: "https://images.unsplash.com/photo-1599818858763-7eb65e8a0f9b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "San Juan Evangelista",
    artist: "Taller Murciano",
    year: "1940",
    image: "https://images.unsplash.com/photo-1577709322287-67c87c71acbd?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Steps() {
  return (
    <section id="pasos" className="steps-section">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Nuestros Pasos</h2>
          <div className="title-divider center-divider"></div>
          <p className="section-subtitle">El patrimonio escultural de nuestra Hermandad</p>
        </div>

        <div className="steps-grid">
          {stepsData.map((step) => (
            <div key={step.id} className="step-card glass-panel">
              <div className="step-image-container">
                <img src={step.image} alt={step.name} className="step-image" />
                <div className="step-overlay">
                  <span className="step-year">{step.year}</span>
                </div>
              </div>
              <div className="step-info">
                <h3>{step.name}</h3>
                <p className="step-artist">Autor: {step.artist}</p>
                <button className="btn-text gold-text">Ver Detalles &rarr;</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
