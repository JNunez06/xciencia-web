import { FlaskConical, HeartPulse, Users } from 'lucide-react';

/** Colecciones institucionales de XIENCIA y palabras clave para emparejarlas con categorías de la API. */
export const COLLECTIONS = [
  {
    key: 'ciencia',
    title: 'Ciencias e Ingeniería',
    text: 'Investigación e innovación para un mundo mejor.',
    icon: FlaskConical,
    accent: 'var(--x-accent-ciencia)',
    keywords: ['ciencia', 'ingenier', 'tecnolog', 'matemat', 'fisic', 'quimic', 'computa'],
  },
  {
    key: 'salud',
    title: 'Salud',
    text: 'Conocimiento para una vida más saludable.',
    icon: HeartPulse,
    accent: 'var(--x-accent-salud)',
    keywords: ['salud', 'medic', 'biolog', 'enfermer', 'nutric'],
  },
  {
    key: 'negocios',
    title: 'Negocios y Humanidades',
    text: 'Ideas que construyen sociedad.',
    icon: Users,
    accent: 'var(--x-accent-negocios)',
    keywords: ['negocio', 'human', 'econom', 'admin', 'social', 'educa', 'derecho', 'histor'],
  },
];
