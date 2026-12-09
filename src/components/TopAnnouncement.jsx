
export default function TopAnnouncement() {
  return (
    <aside aria-label="Anuncio" className="x-topbar">
      <div className="container">
        <p>
          <span className="x-topbar__dot" aria-hidden="true" />
          <strong>Acceso abierto:</strong>
          <span className="x-topbar__long">lee y descarga publicaciones científicas completas, sin costo.</span>
          <span className="x-topbar__short">publicaciones científicas sin costo.</span>
          <a href="#/catalogo">Ver catálogo →</a>
        </p>
      </div>
    </aside>
  );
}
