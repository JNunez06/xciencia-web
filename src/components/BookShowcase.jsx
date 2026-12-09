import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft, ChevronRight, ChevronDown, Search, RefreshCw, AlertCircle,
} from 'lucide-react';
import BookCard from './BookCard';
import { XienciaMark } from './XienciaLogo';
import { fetchBooks, fetchCategories } from '../services/api';
import { COLLECTIONS } from '../data/collections';

const PAGE_SIZE = 8;

const normalize = (s = '') =>
  s.toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function BookShowcase({ onAddToCart, onSelectBook, refreshTrigger, collectionRequest }) {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('recent');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = () => {
    setLoading(true);
    setError(null);
    Promise.all([fetchBooks(), fetchCategories()])
      .then(([booksData, categoriesData]) => {
        setBooks(booksData || []);
        setCategories(categoriesData || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'No se pudo conectar con el servidor.');
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, [refreshTrigger]);

  // "Ver colección" desde la sección de colecciones → filtra por la categoría que coincida.
  // Se aplica durante el render (patrón de React para ajustar estado cuando cambia una prop).
  const [handledRequest, setHandledRequest] = useState(null);
  if (collectionRequest && collectionRequest !== handledRequest && !loading) {
    const col = COLLECTIONS.find((c) => c.key === collectionRequest.key);
    const match = col && categories.find((cat) => col.keywords.some((k) => normalize(cat.name).includes(k)));
    setHandledRequest(collectionRequest);
    setActiveCategory(match ? String(match.id) : 'ALL');
    setQuery('');
    setPage(1);
  }

  const visibleBooks = useMemo(() => {
    const q = normalize(query.trim());
    const list = books.filter((book) => {
      if (activeCategory !== 'ALL' && book.category?.id !== Number(activeCategory)) return false;
      if (!q) return true;
      const haystack = [
        book.title,
        book.keywords,
        book.isbn,
        book.doi,
        ...(book.authors || []).map((a) => a.fullName),
      ].map(normalize).join(' ');
      return haystack.includes(q);
    });

    const sorted = [...list];
    if (sort === 'title') sorted.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'es'));
    else if (sort === 'rating') sorted.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
    else sorted.sort((a, b) => String(b.publicationDate || '').localeCompare(String(a.publicationDate || '')) || b.id - a.id);
    return sorted;
  }, [books, activeCategory, query, sort]);

  const totalPages = Math.max(1, Math.ceil(visibleBooks.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageBooks = visibleBooks.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const goToPage = (p) => {
    setPage(p);
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
    <header className="x-page-hero x-page-hero--compact">
      <div className="x-page-hero__bg" aria-hidden="true">
        <XienciaMark size={340} className="x-page-hero__mark" />
      </div>
      <div className="container x-page-hero__content">
        <nav className="x-breadcrumb" aria-label="Ruta de navegación">
          <a href="#inicio">Inicio</a>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">Catálogo</span>
        </nav>
        <span className="x-eyebrow x-eyebrow--dark">Catálogo</span>
        <h1 id="x-catalog-title" className="x-page-hero__title">Catálogo de publicaciones</h1>
        <p className="x-page-hero__lead x-serif">
          Obras de acceso abierto: consulta la ficha, las reseñas y descarga los archivos disponibles.
        </p>
      </div>
    </header>

    <section id="catalogo" className="x-section x-catalog" aria-labelledby="x-catalog-title">
      <div className="container">
        {/* Barra de búsqueda y orden */}
        <div className="x-catalog__toolbar">
          <label className="x-search" htmlFor="catalog-search">
            <span className="sr-only">Buscar publicaciones</span>
            <input
              id="catalog-search"
              type="search"
              placeholder="Buscar por título, autor, palabra clave, ISBN o DOI…"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            />
            <Search size={18} aria-hidden="true" />
          </label>

          <label className="x-select">
            <span className="x-select__label">Ordenar por:</span>
            <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
              <option value="recent">Más recientes</option>
              <option value="title">Título (A–Z)</option>
              <option value="rating">Mejor valoradas</option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </label>
        </div>

        {/* Filtros por categoría */}
        <div className="x-chips" role="tablist" aria-label="Filtrar por categoría">
          <button
            role="tab"
            aria-selected={activeCategory === 'ALL'}
            className={`x-chip ${activeCategory === 'ALL' ? 'is-active' : ''}`}
            onClick={() => { setActiveCategory('ALL'); setPage(1); }}
          >
            Todas <span className="x-chip__count">{books.length}</span>
          </button>
          {categories.map((cat) => {
            const count = books.filter((b) => b.category?.id === cat.id).length;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === String(cat.id)}
                className={`x-chip ${activeCategory === String(cat.id) ? 'is-active' : ''}`}
                onClick={() => { setActiveCategory(String(cat.id)); setPage(1); }}
              >
                {cat.name} <span className="x-chip__count">{count}</span>
              </button>
            );
          })}
        </div>

        {loading && (
          <div className="x-state">
            <div className="x-spinner" />
            <p>Cargando catálogo…</p>
          </div>
        )}

        {error && !loading && (
          <div className="x-state x-state--error">
            <AlertCircle size={30} />
            <p className="x-state__title">No pudimos consultar el catálogo</p>
            <p className="x-state__desc">{error}</p>
            <button className="x-btn x-btn--outline" onClick={loadData}>
              <RefreshCw size={16} /> Reintentar
            </button>
          </div>
        )}

        {!loading && !error && (
          pageBooks.length > 0 ? (
            <div className="x-books-grid">
              {pageBooks.map((book) => (
                <BookCard key={book.id} book={book} onSelectBook={onSelectBook} onAddToCart={onAddToCart} />
              ))}
            </div>
          ) : (
            <div className="x-state">
              <p className="x-state__title">Sin resultados</p>
              <p className="x-state__desc">Prueba con otra búsqueda o cambia la categoría seleccionada.</p>
            </div>
          )
        )}

        {/* Paginación */}
        {!loading && !error && totalPages > 1 && (
          <nav className="x-pagination" aria-label="Paginación del catálogo">
            <button
              className="x-page-btn"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Página anterior"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                className={`x-page-btn ${p === currentPage ? 'is-active' : ''}`}
                onClick={() => goToPage(p)}
                aria-current={p === currentPage ? 'page' : undefined}
              >
                {p}
              </button>
            ))}
            <button
              className="x-page-btn"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Página siguiente"
            >
              <ChevronRight size={16} />
            </button>
          </nav>
        )}
      </div>
    </section>
    </>
  );
}
