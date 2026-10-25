import React, { useState } from 'react';
import HarperLogo from './HarperLogo';
import { Search, ShoppingBag, User, ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar({ cartCount = 0 }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navLinks = [
    { label: 'Libros', hasDropdown: true },
    { label: 'Autores y Eventos', hasDropdown: true },
    { label: 'Infantil y Juvenil', hasDropdown: true },
    { label: 'Religión y Fe', hasDropdown: true },
    { label: 'Romance', hasDropdown: true },
    { label: 'Nosotros', hasDropdown: true },
    { label: 'Blog', hasDropdown: false, href: '#blog' }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Buscando: "${searchQuery}"`);
    }
  };

  return (
    <header className="main-header">
      {/* Top Header Row: Logo, Search, User/Cart Actions */}
      <div className="header-top container">
        <div className="logo-wrapper">
          <a href="/" aria-label="Página principal">
            <HarperLogo size="medium" />
          </a>
        </div>

        {/* Search Bar */}
        <form className="header-search-form" onSubmit={handleSearchSubmit}>
          <div className="search-input-wrapper">
            <input
              type="text"
              id="header-search-input"
              className="search-input"
              placeholder="Buscar libros, autores..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Buscar libros, autores, géneros"
            />
            <button type="submit" className="search-submit-btn" aria-label="Enviar búsqueda">
              <Search size={18} color="#6b7280" />
            </button>
          </div>
        </form>

        {/* Right utility actions */}
        <div className="header-actions">
          {/* Shopping Cart with badge */}
          <button className="icon-action-btn cart-btn" aria-label="Carrito de compras">
            <ShoppingBag size={22} color="#1f2937" strokeWidth={1.75} />
            <span className="cart-badge">{cartCount}</span>
          </button>

          {/* User Account */}
          <button className="icon-action-btn user-btn" aria-label="Iniciar sesión">
            <User size={22} color="#1f2937" strokeWidth={1.75} />
          </button>

          {/* Mobile hamburger button */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Alternar menú de navegación"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Main Navigation Links Row */}
      <nav className={`header-nav ${mobileMenuOpen ? 'mobile-open' : ''}`} aria-label="Navegación principal">
        <div className="container">
          <ul className="nav-list">
            {navLinks.map((item, index) => (
              <li
                key={index}
                className="nav-item"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a href={item.href || '#'} className="nav-link">
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown size={14} className="dropdown-arrow" />}
                </a>

                {/* Dropdown Menu Mockup */}
                {item.hasDropdown && activeDropdown === item.label && (
                  <div className="nav-dropdown-menu">
                    <div className="dropdown-column">
                      <span className="dropdown-heading">Destacados</span>
                      <a href="#books">Nuevos Lanzamientos</a>
                      <a href="#books">Más Vendidos</a>
                      <a href="#books">Próximamente</a>
                      <a href="#books">Premiados</a>
                    </div>
                    <div className="dropdown-column">
                      <span className="dropdown-heading">Géneros</span>
                      <a href="#browse">Ficción y Literatura</a>
                      <a href="#browse">Misterio y Suspense</a>
                      <a href="#browse">Biografía y Memorias</a>
                      <a href="#browse">Cocina y Recetas</a>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
