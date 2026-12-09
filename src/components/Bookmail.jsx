import { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';

export default function Bookmail() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) setSubmitted(true);
  };

  return (
    <section id="boletin" className="x-section x-newsletter-wrap" aria-labelledby="x-newsletter-title">
      <div className="container">
        <div className="x-newsletter">
          <div className="x-newsletter__pattern" aria-hidden="true" />
          <div className="x-newsletter__content">
            <span className="x-eyebrow x-eyebrow--dark">Boletín XIENCIA</span>
            <h2 id="x-newsletter-title">
              Nuevas publicaciones, <span className="x-accent">directo a tu correo.</span>
            </h2>
            <p>Lanzamientos, convocatorias para autores y divulgación científica. Un correo al mes, sin spam.</p>
          </div>

          {submitted ? (
            <div className="x-newsletter__success" role="status">
              <CheckCircle2 size={22} />
              <span>¡Listo! Te avisaremos de las próximas publicaciones.</span>
            </div>
          ) : (
            <form className="x-newsletter__form" onSubmit={handleSubmit}>
              <label className="x-newsletter__field">
                <Mail size={18} aria-hidden="true" />
                <span className="sr-only">Correo electrónico</span>
                <input
                  type="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
              <button type="submit" className="x-btn x-btn--primary">
                Suscribirme <ArrowRight size={16} />
              </button>
              <small>Puedes darte de baja cuando quieras. Consulta nuestra <a href="#privacidad">política de privacidad</a>.</small>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
