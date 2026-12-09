import { useEffect, useState } from 'react';
import XienciaLogo from './XienciaLogo';
import { Search, BookMarked, Shield, Menu, X, LogIn, LogOut, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Catálogo', href: '#/catalogo' },
  { label: 'Nosotros', href: '#/nosotros' },
];

export default function Navbar({ cartCount = 0, onOpenAdmin, onOpenLogin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAdmin, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const focusCatalogSearch = () => {
    setMobileMenuOpen(false);
    const search = document.getElementById('catalog-search');
    if (search) {
      search.scrollIntoView({ behavior: 'smooth', block: 'center' });
      search.focus({ preventScroll: true });
    } else {
      window.location.hash = '#/catalogo'; // abre el catálogo y enfoca la búsqueda
      setTimeout(() => document.getElementById('catalog-search')?.focus(), 300);
    }
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`x-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container x-header__inner">
        <a href="#inicio" className="x-header__brand" aria-label="XIENCIA, ir al inicio" onClick={closeMenu}>
          <XienciaLogo size="small" />
        </a>

        <nav
          id="x-main-nav"
          className={`x-nav ${mobileMenuOpen ? 'is-open' : ''}`}
          aria-label="Navegación principal"
        >
          <ul className="x-nav__list">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="x-nav__link" onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Acciones de cuenta dentro del menú móvil */}
          <div className="x-nav__mobile-actions">
            {isAuthenticated && isAdmin ? (
              <>
                <button className="x-btn x-btn--dark x-btn--block" onClick={() => { closeMenu(); onOpenAdmin?.(); }}>
                  <Shield size={16} /> Panel de gestión
                </button>
                <button className="x-btn x-btn--outline x-btn--block" onClick={() => { closeMenu(); logout(); }}>
                  <LogOut size={16} /> Cerrar sesión
                </button>
              </>
            ) : (
              <button className="x-btn x-btn--outline x-btn--block" onClick={() => { closeMenu(); onOpenLogin?.(); }}>
                <LogIn size={16} /> Ingresar
              </button>
            )}
          </div>
        </nav>

        <div className="x-header__actions">
          {isAuthenticated && isAdmin ? (
            <div className="x-header__auth">
              <span className="x-user-pill" title={`Sesión activa: ${user?.fullName || user?.username}`}>
                <span className="x-user-pill__avatar">{(user?.username || 'AD').slice(0, 2).toUpperCase()}</span>
                <span className="x-user-pill__name">{user?.username}</span>
              </span>
              <button className="x-btn x-btn--dark x-btn--sm" onClick={onOpenAdmin} title="Abrir panel de gestión">
                <Shield size={15} /> Gestión
              </button>
              <button className="x-icon-btn" onClick={logout} aria-label="Cerrar sesión" title="Cerrar sesión">
                <LogOut size={17} />
              </button>
            </div>
          ) : (
            <button className="x-link-btn x-header__login" onClick={onOpenLogin} title="Acceso de administración">
              <BookMarked size={18} strokeWidth={2} />
              Ingresar
            </button>
          )}

          

          <button
            className="x-icon-btn x-header__toggle"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            aria-controls="x-main-nav"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
