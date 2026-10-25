import React, { useState } from 'react';
import BookStackIllustration from './BookStackIllustration';
import { CheckCircle2 } from 'lucide-react';

export default function Bookmail() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubmitted(true);
    }
  };

  return (
    <section id="bookmail" className="bookmail-section">
      <div className="container">
        <div className="bookmail-card">
          <div className="bookmail-content-left">
            <h2 className="bookmail-heading">Crea tu Bookmail</h2>

            <p className="bookmail-subheading">
              Mantente al día con lo que más te apasiona: nuevos lanzamientos, noticias de autores, recomendaciones de lectura y mucho más.
            </p>

            <p className="bookmail-offer">
              ¡Además, obtén un <strong>20% de descuento</strong> en tu primera compra!
            </p>

            {submitted ? (
              <div className="bookmail-success-msg">
                <CheckCircle2 size={24} color="#059669" />
                <span>¡Gracias por suscribirte! Revisa tu bandeja de entrada para obtener tu código del 20% de descuento.</span>
              </div>
            ) : (
              <form className="bookmail-form" onSubmit={handleSubmit}>
                <div className="bookmail-input-group">
                  <input
                    type="email"
                    id="bookmail-email-input"
                    className="bookmail-input"
                    placeholder="Tu correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Tu correo electrónico"
                  />
                  <button type="submit" className="bookmail-submit-btn">
                    SUSCRÍBETE AHORA
                  </button>
                </div>
              </form>
            )}

            <p className="bookmail-disclaimer">
              Al hacer clic en &ldquo;Suscríbete ahora&rdquo;, aceptas recibir correos de novedades y promociones de nuestra editorial. Puedes cancelar la suscripción en cualquier momento. Consulta nuestra{' '}
              <a href="#privacy">Política de Privacidad</a> y{' '}
              <a href="#terms">Términos de Servicio</a>. Este sitio está protegido por reCAPTCHA y aplican la{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Política de Privacidad</a> y{' '}
              <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">Términos de Servicio</a> de Google.
            </p>
          </div>

          <div className="bookmail-content-right">
            <BookStackIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
