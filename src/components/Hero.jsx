import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'narnia',
      bgImage: '/images/hero_narnia.jpg',
      supertitle: '',
      title: 'NARNIA',
      subtitle: "EL SOBRINO DEL MAGO",
      tagline: '¡Lee los libros detrás de la gran película!',
      extra: 'Próximamente en Febrero de 2027',
      ctaText: 'VER COLECCIÓN',
      ctaLink: '#books',
      theme: 'fantasy'
    },
    {
      id: 'fantasy',
      bgImage: '/images/hero_narnia.jpg',
      supertitle: 'HISTORIAS ÉPICAS TE ESPERAN',
      title: 'FANTASÍA CLÁSICA',
      subtitle: 'DESCUBRE REINOS INMERSIVOS',
      tagline: 'Desde crónicas atemporales hasta grandes mitologías modernas',
      extra: 'Colección especial de editorial',
      ctaText: 'EXPLORAR EL REINO',
      ctaLink: '#books',
      theme: 'voyager'
    },
    {
      id: 'pooh',
      bgImage: '/images/hero_narnia.jpg',
      supertitle: 'CELEBRACIÓN DEL CENTENARIO',
      title: 'WINNIE-THE-POOH',
      subtitle: '100 AÑOS EN EL BOSQUE DE LOS CIEN ACRES',
      tagline: 'Ediciones conmemorativas ilustradas para regalo',
      extra: 'Disponibles ahora en tapa dura y estuches',
      ctaText: 'VER LOS CLÁSICOS',
      ctaLink: '#books',
      theme: 'pooh'
    }
  ];

  const totalDots = 6;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const active = slides[currentSlide % slides.length];

  return (
    <section className="hero-banner-section" aria-label="Presentación destacada">
      <div className="hero-banner-viewport">
        {/* Background Image with Ambient Glow Overlays */}
        <div
          className="hero-bg-layer"
          style={{ backgroundImage: `url(${active.bgImage})` }}
        >
          <div className="hero-gradient-overlay" />
        </div>

        {/* Left Arrow Button */}
        <button
          className="hero-nav-arrow arrow-left"
          onClick={prevSlide}
          aria-label="Diapositiva anterior"
        >
          <ChevronLeft size={24} color="#333" />
        </button>

        {/* Right Arrow Button */}
        <button
          className="hero-nav-arrow arrow-right"
          onClick={nextSlide}
          aria-label="Diapositiva siguiente"
        >
          <ChevronRight size={24} color="#333" />
        </button>

        {/* Center Content */}
        <div className="hero-content container">
          {active.supertitle && (
            <span className="hero-supertitle">{active.supertitle}</span>
          )}

          <h1 className="hero-title">{active.title}</h1>

          <h2 className="hero-subtitle">{active.subtitle}</h2>

          <p className="hero-tagline">{active.tagline}</p>

          {active.extra && <p className="hero-extra-note">{active.extra}</p>}

          <div className="hero-cta-wrapper">
            <a href={active.ctaLink} className="hero-cta-button">
              {active.ctaText}
            </a>
          </div>
        </div>

        {/* Carousel Pagination Indicator Dots */}
        <div className="hero-pagination-dots" role="tablist" aria-label="Paginación de carrusel">
          {Array.from({ length: totalDots }).map((_, idx) => (
            <button
              key={idx}
              className={`pagination-dot ${idx === currentSlide % totalDots ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx % slides.length)}
              aria-label={`Ir a la diapositiva ${idx + 1}`}
              aria-selected={idx === currentSlide % totalDots}
              role="tab"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
