import './Hero.css';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content container">
        <h2 className="hero-subtitle animate-fade-in">Hermandad de</h2>
        <h1 className="hero-title animate-fade-in delay-100">
          Ntro. Padre Jesús Nazareno
        </h1>
        <p className="hero-description animate-fade-in delay-200">
          Mula
        </p>
        <div className="hero-actions animate-fade-in delay-300">
          <a href="#historia" className="btn-primary">Descubre nuestra historia</a>
        </div>
      </div>
    </section>
  );
}
