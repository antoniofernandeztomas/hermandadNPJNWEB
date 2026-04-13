import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3 className="footer-logo">Hermandad NPJN</h3>
          <p className="footer-desc">
            Conservando la devoción y tradición de Mula desde el Siglo XVII.
          </p>
        </div>
        <div className="footer-links">
          <h4>Enlaces</h4>
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#historia">Historia</a></li>
            <li><a href="#pasos">Pasos</a></li>
            <li><a href="#junta">Junta Directiva</a></li>
          </ul>
        </div>
        <div className="footer-social">
          <h4>Redes Sociales</h4>
          <div className="social-icons">
            <a href="#" className="social-icon">IG</a>
            <a href="#" className="social-icon">FB</a>
            <a href="#" className="social-icon">X</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Hermandad Nuestro Padre Jesús Nazareno de Mula. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
