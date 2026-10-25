import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Heart } from 'lucide-react';

export default function BookShowcase({ onAddToCart }) {
  const [activeTab, setActiveTab] = useState('NUEVOS LANZAMIENTOS');
  const [scrollIndex, setScrollIndex] = useState(0);

  const tabs = ['NUEVOS LANZAMIENTOS', 'MÁS VENDIDOS', 'PRÓXIMAMENTE'];

  const booksData = {
    'NUEVOS LANZAMIENTOS': [
      {
        id: 1,
        title: 'The Land of Sweet Forever',
        author: 'Harper Lee, Casey Cep',
        image: '/images/book_1.jpg',
        price: '$28.99',
        tag: 'Nuevo'
      },
      {
        id: 2,
        title: 'Motherland',
        author: 'Julia Ioffe',
        image: '/images/book_2.jpg',
        price: '$32.00',
        tag: 'Tendencia'
      },
      {
        id: 3,
        title: 'Royal Witch',
        author: 'Philippa Gregory',
        image: '/images/book_3.jpg',
        price: '$29.99',
        tag: 'Más Vendido'
      },
      {
        id: 4,
        title: 'The 10:12',
        author: 'Anna Maloney',
        image: '/images/book_4.jpg',
        price: '$27.50',
        tag: 'Suspense'
      },
      {
        id: 5,
        title: 'The Best American Short Stories 2024',
        author: 'Viet Thanh Nguyen, Heidi Pitlor',
        image: '/images/book_5.jpg',
        price: '$21.99',
        tag: 'Antología'
      },
      {
        id: 6,
        title: 'Queen of Lombard Street',
        author: 'Lisa Kleypas',
        image: '/images/book_6.jpg',
        price: '$26.00',
        tag: 'Romance'
      }
    ],
    'MÁS VENDIDOS': [
      {
        id: 3,
        title: 'Royal Witch',
        author: 'Philippa Gregory',
        image: '/images/book_3.jpg',
        price: '$29.99',
        tag: 'N° 1 en Ventas'
      },
      {
        id: 2,
        title: 'Motherland',
        author: 'Julia Ioffe',
        image: '/images/book_2.jpg',
        price: '$32.00',
        tag: 'Recomendado'
      },
      {
        id: 6,
        title: 'Queen of Lombard Street',
        author: 'Lisa Kleypas',
        image: '/images/book_6.jpg',
        price: '$26.00',
        tag: 'Romance Top'
      },
      {
        id: 1,
        title: 'The Land of Sweet Forever',
        author: 'Harper Lee, Casey Cep',
        image: '/images/book_1.jpg',
        price: '$28.99',
        tag: 'Bestseller'
      },
      {
        id: 4,
        title: 'The 10:12',
        author: 'Anna Maloney',
        image: '/images/book_4.jpg',
        price: '$27.50',
        tag: 'Misterio N° 1'
      },
      {
        id: 5,
        title: 'The Best American Short Stories 2024',
        author: 'Viet Thanh Nguyen, Heidi Pitlor',
        image: '/images/book_5.jpg',
        price: '$21.99',
        tag: 'Literatura'
      }
    ],
    'PRÓXIMAMENTE': [
      {
        id: 4,
        title: 'The 10:12',
        author: 'Anna Maloney',
        image: '/images/book_4.jpg',
        price: '$27.50',
        tag: 'Preventa'
      },
      {
        id: 1,
        title: 'The Land of Sweet Forever',
        author: 'Harper Lee, Casey Cep',
        image: '/images/book_1.jpg',
        price: '$28.99',
        tag: 'Preventa'
      },
      {
        id: 5,
        title: 'The Best American Short Stories 2024',
        author: 'Viet Thanh Nguyen, Heidi Pitlor',
        image: '/images/book_5.jpg',
        price: '$21.99',
        tag: 'Preventa'
      },
      {
        id: 2,
        title: 'Motherland',
        author: 'Julia Ioffe',
        image: '/images/book_2.jpg',
        price: '$32.00',
        tag: 'Preventa'
      },
      {
        id: 3,
        title: 'Royal Witch',
        author: 'Philippa Gregory',
        image: '/images/book_3.jpg',
        price: '$29.99',
        tag: 'Preventa'
      },
      {
        id: 6,
        title: 'Queen of Lombard Street',
        author: 'Lisa Kleypas',
        image: '/images/book_6.jpg',
        price: '$26.00',
        tag: 'Preventa'
      }
    ]
  };

  const currentBooks = booksData[activeTab] || booksData['NUEVOS LANZAMIENTOS'];

  const handleNext = () => {
    setScrollIndex((prev) => (prev + 1) % 2);
  };

  const handlePrev = () => {
    setScrollIndex((prev) => (prev - 1 + 2) % 2);
  };

  return (
    <section id="books" className="book-showcase-section">
      <div className="container">
        {/* Category Tabs */}
        <div className="showcase-tabs-container">
          <div className="showcase-tabs" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                className={`showcase-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(tab);
                  setScrollIndex(0);
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Carousel Grid Area with Side Arrows */}
        <div className="showcase-slider-wrapper">
          <button
            className="showcase-side-arrow arrow-prev"
            onClick={handlePrev}
            aria-label="Libros anteriores"
          >
            <ChevronLeft size={28} color="#9ca3af" />
          </button>

          <div className="books-grid">
            {currentBooks.map((book) => (
              <div key={book.id} className="book-card">
                <div className="book-cover-wrapper">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="book-cover-img"
                    loading="lazy"
                  />
                  {/* Subtle 3D book spine overlay */}
                  <div className="book-spine-effect" />
                  
                  {/* Hover Quick Action */}
                  <div className="book-hover-actions">
                    <button
                      className="add-to-cart-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart?.(book);
                      }}
                      title="Agregar al carrito"
                    >
                      <ShoppingCart size={15} />
                      <span>Agregar</span>
                    </button>
                  </div>
                </div>

                <div className="book-meta">
                  <h3 className="book-title">
                    <a href="#book-details">{book.title}</a>
                  </h3>
                  <p className="book-author">
                    <span>por </span>
                    <a href="#author" className="author-link">{book.author}</a>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            className="showcase-side-arrow arrow-next"
            onClick={handleNext}
            aria-label="Libros siguientes"
          >
            <ChevronRight size={28} color="#9ca3af" />
          </button>
        </div>

        {/* View All Button */}
        <div className="view-all-wrapper">
          <button className="view-all-btn">
            Ver Todos
          </button>
        </div>
      </div>
    </section>
  );
}
