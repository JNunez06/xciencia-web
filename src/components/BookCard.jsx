import { useState } from 'react';
import { ArrowRight, BookmarkPlus, Star } from 'lucide-react';

const yearOf = (book) => (book.publicationDate ? String(book.publicationDate).slice(0, 4) : null);

function CoverFallback({ title }) {
  return (
    <div className="x-cover-fallback" aria-hidden="true">
      <span className="x-cover-fallback__x">X</span>
      <span className="x-cover-fallback__title">{title}</span>
    </div>
  );
}

/** Tarjeta de libro usada en el catálogo y en "Últimas publicaciones". */
export default function BookCard({ book, onSelectBook, onAddToCart }) {
  const [coverBroken, setCoverBroken] = useState(false);

  const authorNames = book.authors?.length
    ? book.authors.map((a) => a.fullName).join(', ')
    : 'Autoría por confirmar';
  const year = yearOf(book);
  const showCover = book.coverUrl && !coverBroken;

  return (
    <article className="x-book-card">
      <button
        className="x-book-card__cover"
        onClick={() => onSelectBook?.(book.id)}
        aria-label={`Ver detalles de ${book.title}`}
      >
        {showCover ? (
          <img src={book.coverUrl} alt="" loading="lazy" onError={() => setCoverBroken(true)} />
        ) : (
          <CoverFallback title={book.title} />
        )}
        <span className="x-book-card__free">Acceso abierto</span>
      </button>

      <div className="x-book-card__body">
        {book.category && <span className="x-tag">{book.category.name}</span>}
        <h3 className="x-book-card__title">
          <button onClick={() => onSelectBook?.(book.id)}>{book.title}</button>
        </h3>
        <p className="x-book-card__author">{authorNames}</p>

        <div className="x-book-card__meta">
          {year && <span>{year}</span>}
          {book.averageRating > 0 && (
            <span className="x-rating">
              <Star size={13} fill="currentColor" /> {book.averageRating.toFixed(1)}
            </span>
          )}
        </div>

        <div className="x-book-card__actions">
          <button className="x-link-btn" onClick={() => onSelectBook?.(book.id)}>
            Ver detalles <ArrowRight size={15} />
          </button>
          <button
            className="x-icon-btn x-icon-btn--sm"
            onClick={() => onAddToCart?.(book)}
            aria-label={`Guardar ${book.title} en mis lecturas`}
            title="Guardar en mis lecturas"
          >
            <BookmarkPlus size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
