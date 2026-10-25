import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function BrowseDirectory() {
  const columns = [
    [
      { name: 'Recursos para Adultos', href: '#adult' },
      { name: 'Audiolibros', href: '#audiobooks' },
      { name: 'Biografía y Memorias', href: '#biography' },
      { name: 'Historia', href: '#history' },
      { name: 'Ciencia Ficción y Fantasía', href: '#scifi' }
    ],
    [
      { name: "Recursos Infantiles", href: '#children' },
      { name: 'Libros Llevados al Cine', href: '#films' },
      { name: 'Negocios y Empresa', href: '#business' },
      { name: 'Misterio y Suspense', href: '#mystery' },
      { name: 'Superación Personal', href: '#self-improvement' }
    ],
    [
      { name: 'Nuevos Lanzamientos', href: '#new-releases' },
      { name: 'Libros para Jóvenes', href: '#teens' },
      { name: 'Cocina y Recetas', href: '#cookbooks' },
      { name: 'Religión e Inspiración', href: '#religion' },
      { name: 'Letra Grande', href: '#large-print' }
    ],
    [
      { name: 'Próximamente', href: '#coming-soon' },
      { name: 'Ofertas y Promociones', href: '#deals' },
      { name: 'Ficción', href: '#fiction' },
      { name: 'Romance', href: '#romance' },
      { name: 'Clubes de Lectura', href: '#book-clubs' }
    ]
  ];

  return (
    <section id="browse" className="browse-directory-section">
      <div className="container">
        {/* Section Title with horizontal divider lines */}
        <div className="section-divider-heading">
          <div className="divider-line" />
          <h2 className="divider-title">EXPLORAR Y COMPRAR</h2>
          <div className="divider-line" />
        </div>

        {/* 4 Column Grid */}
        <div className="browse-columns-grid">
          {columns.map((col, colIdx) => (
            <ul key={colIdx} className="browse-column-list">
              {col.map((item, itemIdx) => (
                <li key={itemIdx} className="browse-item">
                  <a href={item.href} className="browse-link">
                    <span className="browse-bullet-icon">
                      <ChevronRight size={12} color="#6b7280" />
                    </span>
                    <span className="browse-item-name">{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
