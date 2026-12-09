import { ArrowRight, BookOpen, Lightbulb, Rocket } from 'lucide-react';

const PILLARS = [
  { icon: BookOpen, label: 'Conocimiento' },
  { icon: Lightbulb, label: 'Investigación' },
  { icon: Rocket, label: 'Multidisciplina' },
];

/* Red de nodos tipo "molécula" para el fondo */
const NODES = [
  [612, 92], [680, 150], [742, 110], [710, 228], [640, 262], [790, 206], [830, 300],
  [760, 340], [690, 380], [600, 350], [870, 160], [905, 250],
];
const EDGES = [
  [0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [4, 9], [2, 10], [10, 11], [5, 11], [6, 11],
];

export default function Hero() {
  return (
    <section id="inicio" className="x-hero" aria-labelledby="x-hero-title">
      {/* Capa de fondo cósmico */}
      <div className="x-hero__bg" aria-hidden="true">
        <div className="x-hero__stars" />
        <div className="x-hero__planet" />
        <svg className="x-hero__geo" viewBox="0 0 1000 480" preserveAspectRatio="xMaxYMid slice">
          <defs>
            <linearGradient id="hero-x-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3B1FA8" stopOpacity="0.15" />
              <stop offset="0.6" stopColor="#6A3DF5" stopOpacity="0.85" />
              <stop offset="1" stopColor="#9B7BFF" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="hero-x-b" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#B9A3FF" stopOpacity="0.9" />
              <stop offset="1" stopColor="#6A3DF5" stopOpacity="0.1" />
            </linearGradient>
            <filter id="hero-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>
          {/* Resplandor */}
          <polygon points="560,-40 690,-40 1060,520 930,520" fill="#6A3DF5" opacity="0.35" filter="url(#hero-glow)" />
          {/* Gran X geométrica */}
          <polygon points="560,-40 690,-40 1060,520 930,520" fill="url(#hero-x-a)" />
          <polygon points="930,-40 1060,-40 690,520 560,520" fill="url(#hero-x-b)" opacity="0.75" />
          {/* Red molecular */}
          <g className="x-hero__network">
            {EDGES.map(([a, b], i) => (
              <line key={i} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />
            ))}
            {NODES.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 5 : 3.2} />
            ))}
          </g>
        </svg>
        <div className="x-hero__fade" />
      </div>

      <div className="container x-hero__content">
        <span className="x-eyebrow x-eyebrow--dark">Editorial científica · Acceso abierto</span>
        <h1 id="x-hero-title" className="x-hero__title">
          Descubre la <span className="x-accent">X.</span>
        </h1>
        <p className="x-hero__lead">
          Conocimiento que impulsa el futuro. Publicaciones científicas para un mundo en constante evolución.
        </p>

        <div className="x-hero__ctas">
          <a href="#/catalogo" className="x-btn x-btn--primary x-btn--lg">
            Explorar catálogo <ArrowRight size={18} />
          </a>
          <a href="#/nosotros" className="x-btn x-btn--ghost-dark x-btn--lg">
            Conocer más
          </a>
        </div>

        <ul className="x-hero__pillars" aria-label="Nuestros ejes">
          {PILLARS.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon size={18} strokeWidth={1.75} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
