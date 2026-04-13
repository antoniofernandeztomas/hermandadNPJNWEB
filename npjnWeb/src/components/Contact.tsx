import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contacto" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="section-title">Contacto</h2>
            <div className="title-divider"></div>
            <p className="contact-text">
              Si deseas ponerte en contacto con la Hermandad, solicitar información sobre inscripciones, o tienes alguna duda, puedes utilizar el siguiente formulario o escribirnos directamente.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-icon gold-text">📍</span>
                <span>Casa de Hermandad, Mula (Murcia)</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon gold-text">📧</span>
                <span>info@hermandad-jesus-mula.es</span>
              </div>
            </div>
          </div>
          
          <div className="contact-form-wrapper glass-panel">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre y Apellidos *</label>
                <input type="text" required placeholder="Tu nombre" />
              </div>
              <div className="form-group">
                <label>Correo Electrónico *</label>
                <input type="email" required placeholder="tu@email.com" />
              </div>
              <div className="form-group">
                <label>Mensaje *</label>
                <textarea rows={5} required placeholder="¿En qué te podemos ayudar?"></textarea>
              </div>
              
              <button 
                type="submit" 
                className={`btn-submit ${status !== 'idle' ? 'btn-disabled' : ''}`}
                disabled={status !== 'idle'}
              >
                {status === 'idle' && 'Enviar Mensaje'}
                {status === 'submitting' && 'Enviando...'}
                {status === 'success' && '¡Mensaje Enviado!'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
