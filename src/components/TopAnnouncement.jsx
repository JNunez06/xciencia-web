import React from 'react';

export default function TopAnnouncement() {
  return (
    <aside aria-label="Anuncio" className="top-announcement-bar">
      <div className="container" style={{ textAlign: 'center' }}>
        <p className="announcement-text">
          <a href="#bookmail" className="announcement-link">
            <span>Mantente al día</span> con los nuevos lanzamientos, noticias de autores y lecturas recomendadas—¡y obtén un <strong>20% de descuento</strong> en tu primera compra!
          </a>
        </p>
      </div>
    </aside>
  );
}
