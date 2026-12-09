import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';

export default function Collections({ onSelectCollection }) {
  return (
    <section id="colecciones" className="x-section x-collections" aria-labelledby="x-collections-title">
      <div className="container">
        <header className="x-section__head x-section__head--center">
          <span className="x-eyebrow">Colecciones</span>
          <h2 id="x-collections-title" className="x-section__title">Nuestras colecciones</h2>
          <p className="x-section__lead">Publicaciones en las principales áreas del conocimiento.</p>
        </header>

        <div className="x-collections__grid">
          {COLLECTIONS.map(({ key, title, text, icon: Icon, accent }) => (
            <article key={key} className="x-collection-card" style={{ '--accent': accent }}>
              <div className="x-collection-card__visual" aria-hidden="true">
                <span className="x-collection-card__icon">
                  <Icon size={30} strokeWidth={1.6} />
                </span>
              </div>
              <div className="x-collection-card__body">
                <h3>{title}</h3>
                <p>{text}</p>
                <button className="x-link-btn" onClick={() => onSelectCollection?.(key)}>
                  Ver colección <ArrowRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
