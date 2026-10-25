import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PoohEditionsCard, CelebrityBookClubCard, UsborneCard } from './promoCards';

export default function PromoCarousel2() {
  const [offset, setOffset] = useState(0);

  const cards = [
    {
      id: 'pooh-card',
      type: 'component',
      component: <PoohEditionsCard />
    },
    {
      id: 'celebrity-bookclub',
      type: 'component',
      component: <CelebrityBookClubCard />
    },
    {
      id: 'paddington',
      type: 'image',
      image: '/images/promo_paddington.jpg',
      alt: 'The Paddington Bear Collection'
    },
    {
      id: 'usborne',
      type: 'component',
      component: <UsborneCard />
    }
  ];

  return (
    <section className="promo-carousel-section promo-carousel-row-2" aria-label="Colecciones y Ediciones Especiales">
      <div className="container promo-carousel-container">
        <button
          className="promo-side-arrow arrow-left"
          onClick={() => setOffset((prev) => (prev > 0 ? prev - 1 : 0))}
          aria-label="Artículos anteriores"
        >
          <ChevronLeft size={28} color="#9ca3af" />
        </button>

        <div className="promo-cards-grid">
          {cards.map((card) => (
            <div key={card.id} className="promo-card-item">
              {card.type === 'image' ? (
                <div className="promo-img-card">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="promo-card-img"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="promo-custom-card">
                  {card.component}
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          className="promo-side-arrow arrow-right"
          onClick={() => setOffset((prev) => prev + 1)}
          aria-label="Artículos siguientes"
        >
          <ChevronRight size={28} color="#9ca3af" />
        </button>
      </div>
    </section>
  );
}
