import React, { useState, useEffect } from 'react';
import { X, Plus, BookOpen, Layers, Users, Shield, CheckCircle, AlertCircle, Lock, ShieldCheck } from 'lucide-react';
import {
  fetchCategories,
  createCategory,
  fetchAuthors,
  createAuthor,
  createBook,
  fetchRoles
} from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminModal({ isOpen, onClose, onBookCreated, onOpenLogin }) {
  const { user, isAdmin, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('books'); // 'books' | 'categories' | 'authors' | 'roles'
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loadingInitial, setLoadingInitial] = useState(false);

  // Status message
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Book Form
  const [bookTitle, setBookTitle] = useState('');
  const [bookIsbn, setBookIsbn] = useState('');
  const [bookDoi, setBookDoi] = useState('');
  const [bookKeywords, setBookKeywords] = useState('');
  const [bookPublicationDate, setBookPublicationDate] = useState('');
  const [bookPublisher, setBookPublisher] = useState('');
  const [bookPages, setBookPages] = useState('');
  const [bookStock, setBookStock] = useState('10');
  const [bookCoverUrl, setBookCoverUrl] = useState('');
  const [bookSynopsis, setBookSynopsis] = useState('');
  const [bookCategoryId, setBookCategoryId] = useState('');
  const [selectedAuthorIds, setSelectedAuthorIds] = useState([]);
  const [savingBook, setSavingBook] = useState(false);

  // Category Form
  const [catName, setCatName] = useState('');
  const [catDescription, setCatDescription] = useState('');
  const [savingCategory, setSavingCategory] = useState(false);

  // Author Form
  const [authorFirstName, setAuthorFirstName] = useState('');
  const [authorLastName, setAuthorLastName] = useState('');
  const [authorNationality, setAuthorNationality] = useState('');
  const [authorBiography, setAuthorBiography] = useState('');
  const [savingAuthor, setSavingAuthor] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setLoadingInitial(true);
    setErrorMessage('');
    setSuccessMessage('');

    Promise.all([fetchCategories(), fetchAuthors(), fetchRoles()])
      .then(([catList, autList, roleList]) => {
        setCategories(catList || []);
        setAuthors(autList || []);
        setRoles(roleList || []);
        if (catList?.length > 0 && !bookCategoryId) {
          setBookCategoryId(catList[0].id);
        }
      })
      .catch((err) => {
        setErrorMessage(err.message || 'Error cargando datos del servidor');
      })
      .finally(() => {
        setLoadingInitial(false);
      });
  }, [isOpen]);

  const handleCreateBook = async (e) => {
    e.preventDefault();
    if (!bookTitle.trim()) {
      setErrorMessage('El título del libro es obligatorio');
      return;
    }

    try {
      setSavingBook(true);
      setErrorMessage('');

      const payload = {
        title: bookTitle.trim(),
        isbn: bookIsbn.trim() || undefined,
        doi: bookDoi.trim() || undefined,
        keywords: bookKeywords.trim() || undefined,
        publicationDate: bookPublicationDate || undefined,
        publisher: bookPublisher.trim() || undefined,
        pages: bookPages ? parseInt(bookPages, 10) : undefined,
        stock: bookStock ? parseInt(bookStock, 10) : 0,
        coverUrl: bookCoverUrl.trim() || undefined,
        synopsis: bookSynopsis.trim() || undefined,
        categoryId: bookCategoryId ? Number(bookCategoryId) : undefined,
        authorIds: selectedAuthorIds
      };

      await createBook(payload);

      setSuccessMessage('¡Libro registrado exitosamente en la base de datos!');
      // Reset form
      setBookTitle('');
      setBookIsbn('');
      setBookDoi('');
      setBookKeywords('');
      setBookPublicationDate('');
      setBookPublisher('');
      setBookPages('');
      setBookCoverUrl('');
      setBookSynopsis('');
      setSelectedAuthorIds([]);

      onBookCreated?.();
    } catch (err) {
      setErrorMessage(err.message || 'Error al guardar el libro');
    } finally {
      setSavingBook(false);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!catName.trim()) {
      setErrorMessage('El nombre de la categoría es obligatorio');
      return;
    }

    try {
      setSavingCategory(true);
      setErrorMessage('');

      const newCategory = await createCategory({
        name: catName.trim(),
        description: catDescription.trim() || undefined,
        active: true
      });

      setCategories((prev) => [...prev, newCategory]);
      setSuccessMessage('¡Categoría creada exitosamente!');
      setCatName('');
      setCatDescription('');
    } catch (err) {
      setErrorMessage(err.message || 'Error al guardar la categoría');
    } finally {
      setSavingCategory(false);
    }
  };

  const handleCreateAuthor = async (e) => {
    e.preventDefault();
    if (!authorFirstName.trim()) {
      setErrorMessage('El nombre del autor es obligatorio');
      return;
    }

    try {
      setSavingAuthor(true);
      setErrorMessage('');

      const newAuthor = await createAuthor({
        firstName: authorFirstName.trim(),
        lastName: authorLastName.trim() || undefined,
        nationality: authorNationality.trim() || undefined,
        biography: authorBiography.trim() || undefined,
        active: true
      });

      setAuthors((prev) => [...prev, newAuthor]);
      setSuccessMessage('¡Autor registrado exitosamente!');
      setAuthorFirstName('');
      setAuthorLastName('');
      setAuthorNationality('');
      setAuthorBiography('');
    } catch (err) {
      setErrorMessage(err.message || 'Error al guardar el autor');
    } finally {
      setSavingAuthor(false);
    }
  };

  const handleAuthorToggle = (authorId) => {
    setSelectedAuthorIds((prev) =>
      prev.includes(authorId) ? prev.filter((id) => id !== authorId) : [...prev, authorId]
    );
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container admin-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Cerrar modal">
          <X size={22} />
        </button>

        <div className="admin-modal-header">
          <div className="admin-header-top-row">
            <div>
              <h2 className="admin-title">Panel de Gestión Editorial</h2>
              <p className="admin-subtitle">
                Administra tus entidades conectadas directamente a MySQL Workbench (`db_editorial`)
              </p>
            </div>
            {isAuthenticated && isAdmin && (
              <div className="admin-auth-indicator">
                <ShieldCheck size={16} color="#16a34a" />
                <span>Sesión: <strong>{user?.fullName || user?.username}</strong></span>
                <span className="role-tag-mini">ADMIN</span>
              </div>
            )}
          </div>
        </div>

        {(!isAuthenticated || !isAdmin) ? (
          <div className="admin-guard-block">
            <div className="guard-icon-wrapper">
              <Lock size={40} color="#dc2626" />
            </div>
            <h3>Acceso de Administrador Requerido</h3>
            <p>
              Debes iniciar sesión con una cuenta de <strong>ADMINISTRADOR</strong> para registrar y editar libros, categorías y autores.
            </p>
            <button
              className="admin-login-guard-btn"
              onClick={() => {
                onClose();
                onOpenLogin?.();
              }}
            >
              Iniciar Sesión como Administrador
            </button>
          </div>
        ) : (
          <>

        {/* Navigation Tabs */}
        <div className="admin-tabs-nav">
          <button
            className={`admin-tab-btn ${activeTab === 'books' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('books');
              setSuccessMessage('');
              setErrorMessage('');
            }}
          >
            <BookOpen size={16} />
            <span>Registrar Libro</span>
          </button>

          <button
            className={`admin-tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('categories');
              setSuccessMessage('');
              setErrorMessage('');
            }}
          >
            <Layers size={16} />
            <span>Categorías ({categories.length})</span>
          </button>

          <button
            className={`admin-tab-btn ${activeTab === 'authors' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('authors');
              setSuccessMessage('');
              setErrorMessage('');
            }}
          >
            <Users size={16} />
            <span>Autores ({authors.length})</span>
          </button>

          <button
            className={`admin-tab-btn ${activeTab === 'roles' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('roles');
              setSuccessMessage('');
              setErrorMessage('');
            }}
          >
            <Shield size={16} />
            <span>Roles del Sistema ({roles.length})</span>
          </button>
        </div>

        {/* Notification alerts */}
        {successMessage && (
          <div className="alert-box success">
            <CheckCircle size={18} />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="alert-box error">
            <AlertCircle size={18} />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="modal-scroll-content admin-tab-content">
          {/* TAB 1: BOOKS */}
          {activeTab === 'books' && (
            <form onSubmit={handleCreateBook} className="admin-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label>Título del Libro *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ej. Rayuela"
                    value={bookTitle}
                    onChange={(e) => setBookTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>ISBN</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ej. 978-8437604572"
                    value={bookIsbn}
                    onChange={(e) => setBookIsbn(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>DOI (Identificador de Objeto Digital)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ej. 10.1000/182-ejemplo"
                    value={bookDoi}
                    onChange={(e) => setBookDoi(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Fecha de Publicación</label>
                  <input
                    type="date"
                    className="form-input"
                    value={bookPublicationDate}
                    onChange={(e) => setBookPublicationDate(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Palabras Clave (separadas por comas)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ej. Ciencia ficción, Inteligencia Artificial, Futuro"
                    value={bookKeywords}
                    onChange={(e) => setBookKeywords(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Categoría</label>
                  <select
                    className="form-input"
                    value={bookCategoryId}
                    onChange={(e) => setBookCategoryId(e.target.value)}
                  >
                    <option value="">-- Seleccionar Categoría --</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Editorial</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ej. Editorial FIME"
                    value={bookPublisher}
                    onChange={(e) => setBookPublisher(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Autores (selecciona uno o varios)</label>
                <div className="authors-checkbox-list">
                  {authors.length > 0 ? (
                    authors.map((a) => (
                      <label key={a.id} className="author-checkbox-item">
                        <input
                          type="checkbox"
                          checked={selectedAuthorIds.includes(a.id)}
                          onChange={() => handleAuthorToggle(a.id)}
                        />
                        <span>{a.fullName} ({a.nationality || 'Sin nacionalidad'})</span>
                      </label>
                    ))
                  ) : (
                    <p className="hint-text">No hay autores registrados. Puedes agregar uno en la pestaña de Autores.</p>
                  )}
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Stock / Ejemplares</label>
                  <input
                    type="number"
                    min="0"
                    className="form-input"
                    placeholder="10"
                    value={bookStock}
                    onChange={(e) => setBookStock(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Páginas</label>
                  <input
                    type="number"
                    min="1"
                    className="form-input"
                    placeholder="350"
                    value={bookPages}
                    onChange={(e) => setBookPages(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Portada (Formato Imagen: URL de la imagen .jpg, .png, .webp)</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://images.unsplash.com/photo-... o /images/portada.jpg"
                  value={bookCoverUrl}
                  onChange={(e) => setBookCoverUrl(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Resumen de la Obra</label>
                <textarea
                  rows="4"
                  className="form-textarea"
                  placeholder="Resumen o sinopsis completa de la obra literaria o científica..."
                  value={bookSynopsis}
                  onChange={(e) => setBookSynopsis(e.target.value)}
                />
              </div>

              <button type="submit" className="admin-submit-btn" disabled={savingBook}>
                <Plus size={16} />
                <span>{savingBook ? 'Guardando en BD...' : 'Guardar Libro'}</span>
              </button>
            </form>
          )}

          {/* TAB 2: CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="admin-subgrid">
              <form onSubmit={handleCreateCategory} className="admin-form">
                <h3 className="subform-title">Nueva Categoría</h3>
                <div className="form-group">
                  <label>Nombre de Categoría *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ej. Poesía Contemporánea"
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Descripción</label>
                  <textarea
                    rows="2"
                    className="form-textarea"
                    placeholder="Descripción de la categoría..."
                    value={catDescription}
                    onChange={(e) => setCatDescription(e.target.value)}
                  />
                </div>
                <button type="submit" className="admin-submit-btn" disabled={savingCategory}>
                  <Plus size={16} />
                  <span>{savingCategory ? 'Guardando...' : 'Agregar Categoría'}</span>
                </button>
              </form>

              <div className="admin-list-panel">
                <h3 className="subform-title">Categorías Existentes ({categories.length})</h3>
                <div className="chip-list">
                  {categories.map((c) => (
                    <div key={c.id} className="chip-item">
                      <strong>{c.name}</strong>
                      {c.description && <p>{c.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: AUTHORS */}
          {activeTab === 'authors' && (
            <div className="admin-subgrid">
              <form onSubmit={handleCreateAuthor} className="admin-form">
                <h3 className="subform-title">Nuevo Autor</h3>
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Nombre *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Ej. Mario"
                      value={authorFirstName}
                      onChange={(e) => setAuthorFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Apellido</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Ej. Vargas Llosa"
                      value={authorLastName}
                      onChange={(e) => setAuthorLastName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Nacionalidad</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ej. Peruana"
                    value={authorNationality}
                    onChange={(e) => setAuthorNationality(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Biografía</label>
                  <textarea
                    rows="2"
                    className="form-textarea"
                    placeholder="Breve reseña biográfica..."
                    value={authorBiography}
                    onChange={(e) => setAuthorBiography(e.target.value)}
                  />
                </div>

                <button type="submit" className="admin-submit-btn" disabled={savingAuthor}>
                  <Plus size={16} />
                  <span>{savingAuthor ? 'Guardando...' : 'Agregar Autor'}</span>
                </button>
              </form>

              <div className="admin-list-panel">
                <h3 className="subform-title">Autores Registrados ({authors.length})</h3>
                <div className="chip-list">
                  {authors.map((a) => (
                    <div key={a.id} className="chip-item">
                      <strong>{a.fullName}</strong>
                      <span className="author-nat">({a.nationality || 'Internacional'})</span>
                      {a.biography && <p>{a.biography}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ROLES */}
          {activeTab === 'roles' && (
            <div className="admin-list-panel">
              <h3 className="subform-title">Roles Registrados en la Base de Datos</h3>
              <p className="hint-text">
                Actualmente se ha implementado el rol inicial solicitado (1 solo rol: ADMIN).
              </p>
              <div className="chip-list">
                {roles.map((r) => (
                  <div key={r.id} className="chip-item role-chip">
                    <div className="role-chip-header">
                      <Shield size={18} color="#2563eb" />
                      <strong>{r.name}</strong>
                    </div>
                    <p>{r.description || 'Sin descripción'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        </>
        )}
      </div>
    </div>
  );
}
