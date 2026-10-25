import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NarniaPromoCard, MemoirCard } from './promoCards';

export default function PromoCarousel1() {
  const [offset, setOffset] = useState(0);

  const cards = [
    {
      id: 'dream-harbor',
      type: 'image',
      image: '/images/promo_dream_harbor.jpg',
      alt: 'Welcome to Dream Harbor'
    },
    {
      id: 'cookbooks',
      type: 'image',
      image: '/images/promo_cookbooks.jpg',
      alt: 'Shop Our Latest Cookbooks'
    },
    {
      id: 'narnia-card',
      type: 'component',
      component: <NarniaPromoCard />
    },
    {
      id: 'memoirs',
      type: 'component',
      component: <MemoirCard />
    }
  ];

  return (
    <section className="promo-carousel-section" aria-label="Colecciones destacadas">
      <div className="container promo-carousel-container">
        <button
          className="promo-side-arrow arrow-left"
          onClick={() => setOffset((prev) => (prev > 0 ? prev - 1 : 0))}
          aria-label="Promociones anteriores"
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
          aria-label="Promociones siguientes"
        >
          <ChevronRight size={28} color="#9ca3af" />
        </button>
      </div>
    </section>
  );
}
