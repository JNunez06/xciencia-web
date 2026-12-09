import React, { useState, useEffect } from 'react';
import { X, Star, FileText, BookOpen, Send, Download, CheckCircle, AlertCircle } from 'lucide-react';
import { fetchBookById, fetchReviewsByBook, createReview } from '../services/api';

export default function BookDetailModal({ bookId, onClose, onAddToCart }) {
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // New review form state
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewError, setReviewError] = useState(null);

  useEffect(() => {
    if (!bookId) return;

    let isMounted = true;
    setLoading(true);
    setError(null);

    Promise.all([
      fetchBookById(bookId),
      fetchReviewsByBook(bookId)
    ])
      .then(([bookData, reviewsData]) => {
        if (isMounted) {
          setBook(bookData);
          setReviews(reviewsData || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Error al cargar los detalles del libro');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [bookId]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!userName.trim()) {
      setReviewError('Por favor ingresa tu nombre');
      return;
    }

    try {
      setSubmittingReview(true);
      setReviewError(null);

      const newReview = await createReview({
        bookId,
        userName: userName.trim(),
        rating,
        comment: comment.trim()
      });

      setReviews((prev) => [newReview, ...prev]);
      setUserName('');
      setComment('');
      setRating(5);
      setReviewSuccess(true);
      setTimeout(() => setReviewSuccess(false), 4000);

      // Refresh book data to recalculate rating
      const updatedBook = await fetchBookById(bookId);
      setBook(updatedBook);
    } catch (err) {
      setReviewError(err.message || 'No se pudo publicar la reseña');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (!bookId) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Cerrar modal">
          <X size={22} />
        </button>

        {loading && (
          <div className="modal-loading-state">
            <div className="spinner" />
            <p>Cargando información del libro desde la base de datos...</p>
          </div>
        )}

        {error && (
          <div className="modal-error-state">
            <AlertCircle size={32} color="#ef4444" />
            <p>{error}</p>
            <button className="retry-btn" onClick={onClose}>Cerrar</button>
          </div>
        )}

        {!loading && !error && book && (
          <div className="modal-scroll-content">
            {/* Top Section: Book Hero */}
            <div className="modal-book-header">
              <div className="modal-book-cover">
                <img
                  src={book.coverUrl || '/images/book_1.jpg'}
                  alt={book.title}
                  className="modal-cover-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80';
                  }}
                />
              </div>

              <div className="modal-book-info">
                {book.category && (
                  <span className="modal-badge-category">
                    {book.category.name}
                  </span>
                )}

                <h2 className="modal-book-title">{book.title}</h2>

                <p className="modal-book-authors">
                  <span>Por </span>
                  <strong>
                    {book.authors && book.authors.length > 0
                      ? book.authors.map((a) => a.fullName).join(', ')
                      : 'Autor Desconocido'}
                  </strong>
                </p>

                {/* Rating display */}
                <div className="modal-rating-summary">
                  <div className="stars-row">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={18}
                        className={star <= Math.round(book.averageRating || 0) ? 'star-filled' : 'star-empty'}
                      />
                    ))}
                  </div>
                  <span className="rating-value">{(book.averageRating || 0).toFixed(1)}</span>
                  <span className="rating-count">({book.totalReviews || 0} reseñas)</span>
                </div>

                <div className="modal-free-tag-row">
                  <span className="modal-free-tag">Acceso Abierto y Gratuito</span>
                  <div className={`modal-stock ${book.stock > 0 ? 'in-stock' : 'out-stock'}`}>
                    {book.stock > 0 ? `Ejemplares: ${book.stock}` : 'Disponible en formato digital'}
                  </div>
                </div>

                {/* Metadata List covering ISBN, DOI, Fecha Publicación */}
                <ul className="modal-meta-list">
                  {book.isbn && <li><span>ISBN:</span> <strong>{book.isbn}</strong></li>}
                  {book.doi && (
                    <li>
                      <span>DOI:</span>{' '}
                      <strong>
                        <a
                          href={`https://doi.org/${book.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="doi-link"
                          title="Ver identificador de objeto digital"
                        >
                          {book.doi}
                        </a>
                      </strong>
                    </li>
                  )}
                  {book.publicationDate && <li><span>Fecha Publicación:</span> <strong>{book.publicationDate}</strong></li>}
                  {book.publisher && <li><span>Editorial:</span> <strong>{book.publisher}</strong></li>}
                  {book.pages && <li><span>Páginas:</span> <strong>{book.pages}</strong></li>}
                </ul>

                <a
                  href="#modal-files-anchor"
                  className="modal-read-free-btn"
                  onClick={() => {
                    if (book.files && book.files.length > 0) {
                      alert(`Accediendo al archivo digital: ${book.files[0].originalName}`);
                    } else {
                      alert('Este libro está disponible en acceso abierto.');
                    }
                  }}
                >
                  <BookOpen size={18} />
                  <span>Leer / Descargar Obra Gratis</span>
                </a>
              </div>
            </div>

            {/* Keywords Section (Palabras Clave) */}
            {book.keywords && (
              <div className="modal-section modal-keywords-section">
                <h3 className="modal-section-title">Palabras Clave</h3>
                <div className="modal-keywords-list">
                  {book.keywords.split(',').map((kw, i) => (
                    <span key={i} className="keyword-chip">
                      #{kw.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Synopsis / Summary Section (Resumen) */}
            {book.synopsis && (
              <div className="modal-section">
                <h3 className="modal-section-title">Resumen de la Obra</h3>
                <p className="modal-synopsis-text">{book.synopsis}</p>
              </div>
            )}

            {/* Digital Files Section (BookFiles) */}
            <div className="modal-section">
              <h3 className="modal-section-title">Archivos Digitales Disponibles</h3>
              {book.files && book.files.length > 0 ? (
                <div className="modal-files-list">
                  {book.files.map((file) => (
                    <div key={file.id} className="file-item-card">
                      <div className="file-icon-box">
                        <FileText size={22} color="#1d4ed8" />
                      </div>
                      <div className="file-details">
                        <span className="file-name">{file.originalName}</span>
                        <span className="file-meta">
                          Formato: <strong>{file.format || 'Digital'}</strong> • {file.fileSize ? `${(file.fileSize / (1024 * 1024)).toFixed(2)} MB` : 'Descarga'}
                        </span>
                      </div>
                      <button
                        className="file-download-btn"
                        onClick={() => alert(`Iniciando descarga de: ${file.originalName}`)}
                        title="Descargar archivo"
                      >
                        <Download size={16} />
                        <span>Descargar</span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="modal-empty-text">No hay archivos digitales adjuntos a este libro actualmente.</p>
              )}
            </div>

            {/* Reviews Section */}
            <div className="modal-section">
              <h3 className="modal-section-title">
                Reseñas de Lectores ({reviews.length})
              </h3>

              {/* Form to submit review */}
              <form className="review-form" onSubmit={handleSubmitReview}>
                <h4 className="review-form-title">Escribir una Reseña</h4>

                {reviewSuccess && (
                  <div className="alert-box success">
                    <CheckCircle size={18} />
                    <span>¡Tu reseña ha sido publicada y guardada exitosamente!</span>
                  </div>
                )}

                {reviewError && (
                  <div className="alert-box error">
                    <AlertCircle size={18} />
                    <span>{reviewError}</span>
                  </div>
                )}

                <div className="rating-select-group">
                  <span className="rating-select-label">Tu Calificación:</span>
                  <div className="star-rating-buttons">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        className="star-btn"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        aria-label={`${star} estrellas`}
                      >
                        <Star
                          size={24}
                          className={(hoverRating || rating) >= star ? 'star-filled' : 'star-empty'}
                        />
                      </button>
                    ))}
                    <span className="rating-hint">{rating} de 5 estrellas</span>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="review-user-name">Tu Nombre *</label>
                  <input
                    id="review-user-name"
                    type="text"
                    className="form-input"
                    placeholder="Ej. María Pérez"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="review-comment">Tu Opinión / Comentario</label>
                  <textarea
                    id="review-comment"
                    rows="3"
                    className="form-textarea"
                    placeholder="Comparte qué te pareció el libro, la narrativa, los personajes..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="review-submit-btn"
                  disabled={submittingReview}
                >
                  <Send size={16} />
                  <span>{submittingReview ? 'Publicando...' : 'Publicar Reseña'}</span>
                </button>
              </form>

              {/* List of Reviews */}
              <div className="reviews-list">
                {reviews.length > 0 ? (
                  reviews.map((rev) => (
                    <div key={rev.id} className="review-card">
                      <div className="review-card-header">
                        <strong className="review-user">{rev.userName}</strong>
                        <div className="review-stars">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              size={14}
                              className={s <= rev.rating ? 'star-filled' : 'star-empty'}
                            />
                          ))}
                        </div>
                      </div>
                      {rev.comment && <p className="review-comment">{rev.comment}</p>}
                      <span className="review-date">
                        {rev.createdAt ? new Date(rev.createdAt).toLocaleDateString() : 'Reciente'}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="modal-empty-text">Aún no hay reseñas. ¡Sé el primero en compartir tu opinión!</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
