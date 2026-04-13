import './History.css';

export default function History() {
  return (
    <section id="historia" className="history-section">
      <div className="container">
        <div className="history-grid">
          <div className="history-content">
            <h2 className="section-title">Nuestra Historia</h2>
            <div className="title-divider"></div>
            <p className="history-text">
              La Hermandad de Nuestro Padre Jesús Nazareno de Mula tiene unas profundas raíces en la devoción popular. Desde sus primeros estatutos, ha acompañado el sentir religioso y la tradición de la Semana Santa muleña, forjando un patrimonio inmaterial incalculable.
            </p>
            <p className="history-text">
              Con el paso de las décadas, la Hermandad ha sabido mantener vivo el fervor hacia sus titulares, participando activamente en las históricas procesiones que recorren las empinadas calles de nuestra ciudad cada año, donde el olor a incienso y el silencio sepulcral solo es interrumpido por los tambores tradicionales.
            </p>
            <div className="history-stats">
              <div className="stat-item">
                <span className="stat-number gold-text">1644</span>
                <span className="stat-label">Año de Origen</span>
              </div>
              <div className="stat-item">
                <span className="stat-number gold-text">+500</span>
                <span className="stat-label">Hermanos</span>
              </div>
            </div>
          </div>
          <div className="history-image-wrapper">
            <div className="glass-panel history-image-glass">
              {/* Placeholder image */}
              <img src="https://images.unsplash.com/photo-1540356557613-2d5ccbde72fe?q=80&w=1000&auto=format&fit=crop" alt="Detalle Semana Santa" className="history-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
