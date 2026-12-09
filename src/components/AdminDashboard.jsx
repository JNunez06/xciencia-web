import React, { useState, useEffect } from 'react';
import {
  Bell,
  Mail,
  Menu,
  BookOpen,
  Layers,
  Users,
  Shield,
  Plus,
  Trash2,
  ExternalLink,
  LogOut,
  CheckCircle2,
  AlertCircle,
  X,
  LayoutDashboard,
  PlusCircle,
  Library,
  Megaphone,
  Fingerprint,
  Building2,
  Globe,
  Workflow,
  Share2,
  UserCog,
  BookCopy,
  Landmark,
  Activity,
  UsersRound,
  Gauge,
  FileBarChart,
  Wrench,
  Tags,
  PenTool,
  Construction
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  fetchBooks,
  fetchCategories,
  fetchAuthors,
  fetchRoles,
  createBook,
  createCategory,
  createAuthor,
  deleteBook
} from '../services/api';
import './AdminDashboard.css';
import XienciaLogo from './XienciaLogo';
import Submission from './Submission';

/**
 * Menú lateral (estructura inspirada en OMP).
 *  - tab:    abre una vista existente del panel
 *  - action: ejecuta una acción existente
 *  - sin tab ni action: sección aún no disponible (muestra "Próximamente")
 */
const MENU_SECTIONS = [
  {
    title: null,
    items: [{ key: 'overview', label: 'Panel general', icon: LayoutDashboard, tab: 'overview' }],
  },
  {
    title: 'Publicaciones',
    items: [
      { key: 'add', label: 'Añadir', icon: PlusCircle, tab: 'add' },
      { key: 'books', label: 'Catálogo', icon: Library, tab: 'books' },
      { key: 'categories', label: 'Categorías', icon: Tags, tab: 'categories' },
      { key: 'authors', label: 'Autores', icon: PenTool, tab: 'authors' },
      { key: 'notices', label: 'Avisos', icon: Megaphone },
      { key: 'doi', label: 'DOI', icon: Fingerprint },
    ],
  },
  {
    title: 'Ajustes',
    items: [
      { key: 'settings-press', label: 'Editorial', icon: Building2 },
      { key: 'settings-website', label: 'Sitio web', icon: Globe },
      { key: 'settings-workflow', label: 'Flujo de trabajo', icon: Workflow },
      { key: 'settings-distribution', label: 'Distribución', icon: Share2 },
      { key: 'roles', label: 'Usuarios/as y roles', icon: UserCog, tab: 'roles' },
    ],
  },
  {
    title: 'Estadísticas',
    items: [
      { key: 'stats-monographs', label: 'Monografías', icon: BookCopy },
      { key: 'stats-press', label: 'Editorial', icon: Landmark },
      { key: 'stats-activity', label: 'Actividad editorial', icon: Activity },
      { key: 'stats-users', label: 'Usuarios/as', icon: UsersRound },
      { key: 'stats-counter', label: 'Contador R5', icon: Gauge },
      { key: 'stats-reports', label: 'Informes', icon: FileBarChart },
    ],
  },
  {
    title: null,
    items: [{ key: 'tools', label: 'Herramientas', icon: Wrench }],
  },
];

const MENU_ITEMS = MENU_SECTIONS.flatMap((section) =>
  section.items.map((item) => ({ ...item, section: section.title })),
);

export default function AdminDashboard({ onBackToStore, onOpenBookModal }) {
  const { user, logout } = useAuth();

  // Active Sidebar Tab: 'overview' (exact mock) | 'books' | 'categories' | 'authors' | 'roles'
  const [activeTab, setActiveTab] = useState('overview');

  // Real data from API
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);

  // Quick Book Registration Modal inside Dashboard
  const [isNewBookOpen, setIsNewBookOpen] = useState(false);
  const [bookTitle, setBookTitle] = useState('');
  const [bookIsbn, setBookIsbn] = useState('');
  const [bookPublisher, setBookPublisher] = useState('');
  const [bookStock, setBookStock] = useState('10');
  const [bookCategoryId, setBookCategoryId] = useState('');
  const [bookCoverUrl, setBookCoverUrl] = useState('');
  const [savingBook, setSavingBook] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  // Load API data for counters and management
  const loadData = async () => {
    try {
      setLoading(true);
      const [bookList, catList, autList, roleList] = await Promise.all([
        fetchBooks().catch(() => []),
        fetchCategories().catch(() => []),
        fetchAuthors().catch(() => []),
        fetchRoles().catch(() => [])
      ]);
      setBooks(bookList || []);
      setCategories(catList || []);
      setAuthors(autList || []);
      setRoles(roleList || []);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateQuickBook = async (e) => {
    e.preventDefault();
    if (!bookTitle.trim()) return;

    try {
      setSavingBook(true);
      await createBook({
        title: bookTitle.trim(),
        isbn: bookIsbn.trim() || undefined,
        publisher: bookPublisher.trim() || undefined,
        stock: parseInt(bookStock, 10) || 1,
        categoryId: bookCategoryId ? Number(bookCategoryId) : undefined,
        coverUrl: bookCoverUrl.trim() || undefined
      });

      setStatusMsg({ type: 'success', text: '¡Libro registrado exitosamente en el catálogo!' });
      setBookTitle('');
      setBookIsbn('');
      setBookPublisher('');
      setBookStock('10');
      setBookCoverUrl('');
      setIsNewBookOpen(false);
      loadData();
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message || 'Error al crear el libro' });
    } finally {
      setSavingBook(false);
    }
  };

  const handleDeleteBook = async (id) => {
    if (!window.confirm('¿Está seguro de eliminar este libro?')) return;
    try {
      await deleteBook(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Error al eliminar libro');
    }
  };

  // Chart months and coordinates matching the mockup
  const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT'];

  // SVG Chart Geometry
  // ViewBox: 0 0 620 220
  // X: JAN=30, FEV=90, MAR=150, ABR=210, MAI=270, JUN=330, JUL=390, AGO=450, SET=510, OUT=570
  // Y: Bottom=180, Top=20
  const pointsTeal = [
    { x: 30, y: 172 },
    { x: 90, y: 172 },
    { x: 150, y: 155 },
    { x: 210, y: 72 }
  ];

  const pointsYellow = [
    { x: 30, y: 164 },
    { x: 90, y: 164 },
    { x: 150, y: 160 },
    { x: 210, y: 92 }
  ];

  const pointsDark = [
    { x: 30, y: 178 },
    { x: 90, y: 178 },
    { x: 150, y: 188 },
    { x: 210, y: 175 }
  ];

  return (
    <div className="admin-dashboard-page">
      {/* Container matching image card mockup */}
      <div className="dashboard-frame">
        {/* ============================================================== */}
        {/* LEFT NAVY SIDEBAR */}
        {/* ============================================================== */}
        <aside className="dashboard-sidebar" aria-label="Menú de administración">
          {/* Logo */}
          <div className="sidebar-logo">
            <XienciaLogo size="small" />
          </div>

          {/* Usuario */}
          <div className="sidebar-profile">
            <div className="profile-avatar-circle" aria-hidden="true">
              <span className="avatar-initials">
                {user?.username ? user.username.slice(0, 2).toUpperCase() : 'AD'}
              </span>
            </div>
            <div className="profile-details">
              <div className="profile-name">{user?.fullName || user?.username || 'Administrador'}</div>
              <div className="profile-sub">{user?.role || 'ADMIN'}</div>
            </div>
          </div>

          {/* Menú por secciones */}
          <nav className="sidebar-menu">
            {MENU_SECTIONS.map((section, index) => (
              <div key={section.title || `group-${index}`} className="menu-section">
                {section.title && <p className="menu-section-title">{section.title}</p>}
                <ul>
                  {section.items.map(({ key, label, icon: Icon, tab, action }) => {
                    const isActive = activeTab === key;
                    const isPending = !tab && !action;
                    return (
                      <li key={key}>
                        <button
                          className={`menu-btn ${isActive ? 'active' : ''} ${isPending ? 'is-pending' : ''}`}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => setActiveTab(key)}
                          title={isPending ? `${label} (próximamente)` : label}
                        >
                          <Icon size={17} strokeWidth={1.8} className="menu-icon" />
                          <span className="menu-label">{label}</span>
                          {isPending && <span className="menu-soon">Pronto</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          {/* Pie: volver al sitio y salir */}
          <div className="sidebar-footer">
            <button className="sidebar-action-link" onClick={onBackToStore} title="Ver sitio público">
              <BookOpen size={15} />
              <span>Ver sitio público</span>
            </button>
            <button className="sidebar-action-link logout" onClick={logout} title="Cerrar sesión">
              <LogOut size={15} />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </aside>

        {/* ============================================================== */}
        {/* MAIN DASHBOARD CONTENT */}
        {/* ============================================================== */}
        <main className="dashboard-main">
          {/* TOP TEAL HEADER BAR */}
          <header className="main-teal-header">
            <div className="header-left-title">
              <span>En desarrollo</span>
            </div>

            <div className="header-right-actions">
              {/* Notification Bell */}
              <button className="teal-icon-btn" title="Notificaciones (2)">
                <Bell size={16} />
                <span className="teal-badge">2</span>
              </button>

              {/* Mail Icon */}
              <button className="teal-icon-btn" title="Mensajes (1)">
                <Mail size={16} />
                <span className="teal-badge">1</span>
              </button>

              {/* Menu Hamburger */}
              <button className="teal-icon-btn" onClick={onBackToStore} title="Volver a la Tienda">
                <Menu size={16} />
              </button>
            </div>
          </header>

          {/* Status Message */}
          {statusMsg.text && (
            <div className={`dashboard-alert ${statusMsg.type}`}>
              {statusMsg.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              <span>{statusMsg.text}</span>
              <button className="close-alert-btn" onClick={() => setStatusMsg({ type: '', text: '' })}>
                <X size={14} />
              </button>
            </div>
          )}

          {/* TAB 1: OVERVIEW (CORREGIDO PARA MOSTRAR EL AVISO MANUAL) */}
          {activeTab === 'overview' && (
            <div className="overview-container">
              <div className="dashboard-content-panel">
                <div className="dash-coming-soon">
                  <span className="dash-coming-soon__icon">
                    <Construction size={28} strokeWidth={1.7} />
                  </span>
                  <span className="dash-coming-soon__section">Panel General</span>
                  <h3>En construcción</h3>
                  <p>Esta sección estará disponible próximamente.</p>
                  <span className="dash-coming-soon__badge">
                    <Construction size={14} /> En construcción
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* AÑADIR: inicio de un envío */}
          {activeTab === 'add' && (
            <div className="dashboard-content-panel sub-panel">
              <Submission />
            </div>
          )}

          {/* TAB 2: BOOKS MANAGEMENT */}
          {activeTab === 'books' && (
            <div className="dashboard-content-panel">
              <div className="panel-header-row">
                <div>
                  <h3 className="panel-title">Catálogo de Libros Registrados</h3>
                  <p className="panel-sub">Conectado a MySQL Workbench (`db_editorial.books`)</p>
                </div>
                <button className="panel-action-btn" onClick={() => setIsNewBookOpen(true)}>
                  <Plus size={16} />
                  <span>Nuevo Libro</span>
                </button>
              </div>

              <div className="dash-table-wrapper">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>Título</th>
                      <th>ISBN</th>
                      <th>Categoría</th>
                      <th>Editorial</th>
                      <th>Stock</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.length > 0 ? (
                      books.map((b) => (
                        <tr key={b.id}>
                          <td className="bold-cell">{b.title}</td>
                          <td><code>{b.isbn || 'N/A'}</code></td>
                          <td><span className="badge-cat">{b.category?.name || 'General'}</span></td>
                          <td>{b.publisher || 'Editorial FIME'}</td>
                          <td><strong>{b.stock || 0}</strong></td>
                          <td>
                            <button
                              className="table-del-btn"
                              onClick={() => handleDeleteBook(b.id)}
                              title="Eliminar libro"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="text-center py-6">
                          No hay libros registrados aún. ¡Registra uno con el botón superior!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="dashboard-content-panel">
              <div className="panel-header-row">
                <div>
                  <h3 className="panel-title">Categorías Literarias</h3>
                  <p className="panel-sub">Total registradas: {categories.length}</p>
                </div>
              </div>
              <div className="category-cards-grid">
                {categories.map((c) => (
                  <div key={c.id} className="dash-info-card">
                    <div className="info-card-header">
                      <Layers size={18} color="#6A3DF5" />
                      <h4>{c.name}</h4>
                    </div>
                    <p>{c.description || 'Sin descripción detallada'}</p>
                    <span className="cat-active-pill">Activa</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: AUTHORS */}
          {activeTab === 'authors' && (
            <div className="dashboard-content-panel">
              <div className="panel-header-row">
                <div>
                  <h3 className="panel-title">Autores del Sistema</h3>
                  <p className="panel-sub">Total registrados: {authors.length}</p>
                </div>
              </div>
              <div className="category-cards-grid">
                {authors.map((a) => (
                  <div key={a.id} className="dash-info-card">
                    <div className="info-card-header">
                      <Users size={18} color="#2563eb" />
                      <h4>{a.fullName}</h4>
                    </div>
                    <span className="nationality-badge">{a.nationality || 'Internacional'}</span>
                    <p>{a.biography || 'Sin biografía disponible'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: ROLES */}
          {activeTab === 'roles' && (
            <div className="dashboard-content-panel">
              <div className="panel-header-row">
                <div>
                  <h3 className="panel-title">Roles y Permisos de Acceso</h3>
                  <p className="panel-sub">Rol actual configurado para el sistema</p>
                </div>
              </div>
              <div className="dash-info-card role-card">
                <div className="info-card-header">
                  <Shield size={20} color="#6A3DF5" />
                  <h4>ADMIN</h4>
                </div>
                <p>
                  Administrador con privilegios totales de autenticación, control de catálogo, gestión de libros, autores y categorías.
                </p>
                <div className="role-user-badge">
                  <span>Usuario autenticado actualmente: <strong>{user?.username}</strong> ({user?.email})</span>
                </div>
              </div>
            </div>
          )}

          {/* SECCIONES AÚN NO DISPONIBLES (Unificado en un solo bloque) */}
          {(() => {
            const pending = MENU_ITEMS.find((item) => item.key === activeTab && !item.tab && !item.action);
            if (!pending) return null;
            const Icon = pending.icon;
            return (
              <div className="dashboard-content-panel">
                <div className="dash-coming-soon">
                  <span className="dash-coming-soon__icon"><Icon size={28} strokeWidth={1.7} /></span>
                  {pending.section && <span className="dash-coming-soon__section">{pending.section}</span>}
                  <h3>{pending.label}</h3>
                  <p>Esta sección estará disponible próximamente.</p>
                  <span className="dash-coming-soon__badge"><Construction size={14} /> En construcción</span>
                </div>
              </div>
            );
          })()}
        </main>
      </div>

      {/* MODAL PARA AGREGAR LIBRO DESDE EL DASHBOARD */}
      {isNewBookOpen && (
        <div className="modal-backdrop" onClick={() => setIsNewBookOpen(false)}>
          <div className="modal-container dash-quick-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsNewBookOpen(false)}>
              <X size={20} />
            </button>
            <h3 className="quick-modal-title">Registrar Nuevo Libro</h3>
            <form onSubmit={handleCreateQuickBook} className="dash-quick-form">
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

              <div className="form-row-2">
                <div className="form-group">
                  <label>ISBN</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="978-0060883287"
                    value={bookIsbn}
                    onChange={(e) => setBookIsbn(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Editorial</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Editorial FIME"
                    value={bookPublisher}
                    onChange={(e) => setBookPublisher(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Stock / Ejemplares</label>
                  <input
                    type="number"
                    min="1"
                    className="form-input"
                    value={bookStock}
                    onChange={(e) => setBookStock(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Categoría</label>
                  <select
                    className="form-input"
                    value={bookCategoryId}
                    onChange={(e) => setBookCategoryId(e.target.value)}
                  >
                    <option value="">-- Seleccionar --</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>URL de Portada (Imagen)</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://..."
                  value={bookCoverUrl}
                  onChange={(e) => setBookCoverUrl(e.target.value)}
                />
              </div>

              <button type="submit" className="login-submit-btn" disabled={savingBook}>
                {savingBook ? 'Guardando en BD...' : 'Guardar Libro en Catálogo'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}