import {
  ArrowRight, BookOpen, ChevronRight, Compass, FileCheck2, Lightbulb, Mail, PenLine,
  Rocket, Search, ShieldCheck, Target, Users, Globe2,
} from 'lucide-react';
import { XienciaMark } from './XienciaLogo';
import { COLLECTIONS } from '../data/collections';

/* TODO: validar los textos institucionales (misión y visión) con XIENCIA */
const PURPOSE = [
  {
    icon: Target,
    title: 'Misión',
    text: 'Publicar y difundir investigación rigurosa en acceso abierto, acompañando a autores e instituciones para que su conocimiento llegue a quienes lo necesitan.',
  },
  {
    icon: Compass,
    title: 'Visión',
    text: 'Ser un referente editorial científico en Iberoamérica, reconocido por la calidad de sus obras, su ética editorial y su compromiso con la ciencia abierta.',
  },
];

const VALUES = [
  { icon: BookOpen, title: 'Conocimiento', text: 'Obras rigurosas que conectan la investigación con quienes la necesitan.' },
  { icon: Lightbulb, title: 'Investigación', text: 'Acompañamos a autores y grupos de investigación en cada etapa editorial.' },
  { icon: Rocket, title: 'Multidisciplina', text: 'Ciencias, salud, negocios y humanidades bajo un mismo sello.' },
  { icon: ShieldCheck, title: 'Acceso abierto', text: 'Publicaciones con ISBN y DOI, disponibles para leer y descargar.' },
];

const PROCESS = [
  { icon: PenLine, title: 'Envío', text: 'El autor presenta su manuscrito y la información de la obra.' },
  { icon: Search, title: 'Revisión editorial', text: 'El comité evalúa pertinencia, originalidad y alcance.' },
  { icon: Users, title: 'Revisión por pares', text: 'Especialistas externos revisan la obra y emiten recomendaciones.' },
  { icon: FileCheck2, title: 'Edición y producción', text: 'Corrección de estilo, diagramación, ISBN y DOI.' },
  { icon: Globe2, title: 'Publicación', text: 'La obra se publica en acceso abierto en formatos digitales.' },
];

export default function About({ onSelectCollection }) {
  return (
    <article className="x-about-page" aria-labelledby="x-about-title">
      {/* La X + misión y visión */}
      <section className="x-section" aria-labelledby="x-about-story">
        <div className="container x-about-story">
          <div className="x-about-story__intro">
            <span className="x-eyebrow">Nuestra identidad</span>
            <h2 id="x-about-story" className="x-section__title">Descubre la X.</h2>
            <p className="x-serif x-about-story__text">
              La <strong>X</strong> representa la incógnita que impulsa a la ciencia: cada pregunta abierta es una
              invitación a descubrir. Nuestro sello reúne a investigadores de distintas disciplinas con un mismo
              propósito: que el conocimiento circule sin barreras.
            </p>
          </div>
          <div className="x-about-purpose">
            {PURPOSE.map(({ icon: Icon, title, text }) => (
              <div key={title} className="x-purpose-card">
                <span className="x-purpose-card__icon"><Icon size={22} strokeWidth={1.75} /></span>
                <div>
                  <h3>{title}</h3>
                  <p className="x-serif">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="x-section x-section--tint" aria-labelledby="x-about-values">
        <div className="container">
          <div className="x-section__head x-section__head--center">
            <span className="x-eyebrow">Lo que nos define</span>
            <h2 id="x-about-values" className="x-section__title">Nuestros valores</h2>
          </div>
          <ul className="x-values-grid">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="x-value-card">
                <span className="x-value-card__icon"><Icon size={22} strokeWidth={1.75} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proceso editorial */}
      <section className="x-section" aria-labelledby="x-about-process">
        <div className="container">
          <div className="x-section__head x-section__head--center">
            <span className="x-eyebrow">Cómo trabajamos</span>
            <h2 id="x-about-process" className="x-section__title">Nuestro proceso editorial</h2>
            <p className="x-section__lead x-serif">Cada obra recorre un flujo transparente, desde el envío hasta su publicación.</p>
          </div>
          <ol className="x-process">
            {PROCESS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="x-process__step">
                <span className="x-process__icon"><Icon size={22} strokeWidth={1.75} /></span>
                <span className="x-process__num">Paso {i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Áreas */}
      <section className="x-section x-section--tint" aria-labelledby="x-about-areas">
        <div className="container">
          <div className="x-section__head x-section__head--center">
            <span className="x-eyebrow">Colecciones</span>
            <h2 id="x-about-areas" className="x-section__title">Áreas que publicamos</h2>
          </div>
          <ul className="x-about-areas">
            {COLLECTIONS.map(({ key, title, text, icon: Icon, accent }) => (
              <li key={key} style={{ '--tone': accent }}>
                <a href="#/catalogo" className="x-area-card" onClick={() => onSelectCollection?.(key)}>
                  <span className="x-area-card__icon"><Icon size={24} strokeWidth={1.75} /></span>
                  <span className="x-area-card__body">
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </span>
                  <ArrowRight size={18} className="x-area-card__arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
