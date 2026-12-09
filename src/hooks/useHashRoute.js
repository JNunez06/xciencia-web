import { useEffect, useRef, useState } from 'react';

/**
 * Enrutado mínimo por hash, compatible con hosting estático (base /web-editorial/).
 *  - "#/catalogo"            → catálogo completo
 *  - "#/nosotros"            → página Nosotros
 *  - "#inicio", "#contacto"… → portada (y se desplaza a esa sección)
 */
export const ROUTES = {
  home: 'home',
  catalog: 'catalogo',
  about: 'nosotros',
};

const PAGES = [ROUTES.catalog, ROUTES.about];

function parseHash(hash) {
  if (hash.startsWith('#/')) {
    const page = hash.slice(2).split(/[?#]/)[0];
    if (PAGES.includes(page)) return { route: page, anchor: null };
  }
  if (hash === '#catalogo') return { route: ROUTES.catalog, anchor: null }; // enlaces antiguos
  const anchor = hash.startsWith('#') && !hash.startsWith('#/') ? hash.slice(1) : null;
  return { route: ROUTES.home, anchor: anchor || null };
}

export function useHashRoute() {
  const [location, setLocation] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => setLocation(parseHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  // Al cambiar de página: arriba del todo, o directo a la sección pedida (ya renderizada).
  // Dentro de la misma página, el navegador hace el desplazamiento suave por sí solo.
  const previousRoute = useRef(null);
  useEffect(() => {
    const changedPage = previousRoute.current !== null && previousRoute.current !== location.route;
    previousRoute.current = location.route;
    if (!changedPage) return;

    const target = location.anchor && document.getElementById(location.anchor);
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  return location;
}
