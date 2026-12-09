import { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight } from 'lucide-react';
import BookCard from './BookCard';
import { fetchBooks } from '../services/api';

const LATEST_COUNT = 4;

/** Más recientes primero según la fecha de alta en el sistema (createdAt), luego por id. */
const byNewest = (a, b) =>
  String(b.createdAt || '').localeCompare(String(a.createdAt || '')) || b.id - a.id;

/** Portada: los últimos libros agregados al catálogo. */
export default function LatestBooks({ onSelectBook, onAddToCart, refreshTrigger }) {
  const [state, setState] = useState({ books: [], loading: true, error: null });

  useEffect(() => {
    let active = true;
    fetchBooks()
      .then((data) => {
        if (active) setState({ books: [...(data || [])].sort(byNewest).slice(0, LATEST_COUNT), loading: false, error: null });
      })
      .catch((err) => {
        if (active) setState({ books: [], loading: false, error: err.message || 'No se pudo conectar con el servidor.' });
      });
    return () => { active = false; };
  }, [refreshTrigger]);

  const { books, loading, error } = state;

  return (
    <section id="novedades" className="x-section x-section--tint" aria-labelledby="x-latest-title">
      <div className="container">
        <header className="x-section__head x-section__head--split">
          <div>
            <span className="x-eyebrow">Novedades</span>
            <h2 id="x-latest-title" className="x-section__title">Últimas publicaciones</h2>
          </div>
          
        </header>

        {loading && (
          <div className="x-state">
            <div className="x-spinner" />
            <p>Cargando publicaciones…</p>
          </div>
        )}

        {error && !loading && (
          <div className="x-state x-state--error">
            <AlertCircle size={30} />
            <p className="x-state__title">No pudimos cargar las novedades</p>
            <p className="x-state__desc">{error}</p>
          </div>
        )}

        {!loading && !error && (
          books.length > 0 ? (
            <div className="x-books-grid">
              {books.map((book) => (
                <BookCard key={book.id} book={book} onSelectBook={onSelectBook} onAddToCart={onAddToCart} />
              ))}
            </div>
          ) : (
            <div className="x-state">
              <p className="x-state__title">Aún no hay publicaciones</p>
              <p className="x-state__desc">Muy pronto encontrarás aquí nuestras novedades editoriales.</p>
            </div>
          )
        )}
      </div>
    </section>
  );
}
