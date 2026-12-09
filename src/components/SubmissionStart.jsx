import { useState } from 'react';
import { AlertCircle, ArrowRight } from 'lucide-react';

const BOOK_TYPES = [
  {
    value: 'monograph',
    label: 'Monografía: los autores/as se asocian con el libro completo.',
  },
  {
    value: 'edited',
    label: 'Obra colectiva: los autores/as se asocian con sus propios capítulos.',
  },
];

const REQUIREMENTS = [
  'Este envío cumple con los requisitos descritos en las Directrices para autores/as.',
  'Este envío no ha sido publicado previamente, ni se ha presentado ante otra editorial para su consideración.',
  'Todas las referencias han sido verificadas para ver si son precisas y completas.',
  'Todas las tablas y figuras han sido numeradas y etiquetadas.',
  'Se ha obtenido permiso para publicar todas las imágenes, conjuntos de datos y cualquier otro material proporcionado con este envío.',
];

const SUBMIT_ROLES = [
  { value: 'press-manager', label: 'Jefe/a editorial' },
  { value: 'editor', label: 'Coordinador/a editorial' },
  { value: 'production', label: 'Coordinador/a de producción' },
  { value: 'author', label: 'Autor/a' },
  { value: 'volume-editor', label: 'Coordinador/a de obra' },
];

/**
 * Paso inicial de un envío (inspirado en "Hacer un envío" de OMP).
 * Al iniciar se pasa al asistente de envío (paso "Detalles").
 */
export default function SubmissionStart({ onStart, initial }) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [bookType, setBookType] = useState(initial?.bookType ?? BOOK_TYPES[0].value);
  const [meetsRequirements, setMeetsRequirements] = useState(false);
  const [role, setRole] = useState(initial?.role ?? SUBMIT_ROLES[0].value);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const errors = {
    title: !title.trim() && 'Ingrese el título del libro.',
    requirements: !meetsRequirements && 'Debe confirmar que el envío cumple los requisitos.',
    privacy: !privacyConsent && 'Debe aceptar la declaración de privacidad.',
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (hasErrors) {
      setShowErrors(true);
      return;
    }
    onStart({ title: title.trim(), bookType, role });
  };

  const fieldError = (key) =>
    showErrors && errors[key] ? (
      <p className="sub-error" role="alert">
        <AlertCircle size={14} /> {errors[key]}
      </p>
    ) : null;

  return (
    <div className="sub-start">
      <div className="panel-header-row">
        <div>
          <h3 className="panel-title">Hacer un envío</h3>
          <p className="panel-sub">Publicaciones · Añadir</p>
        </div>
      </div>

      <div className="sub-scroll">
      <form className="sub-card" onSubmit={handleSubmit} noValidate>
        <section className="sub-intro">
          <h3>Antes de empezar</h3>
          <p>
            Gracias por su envío a XIENCIA. Se le pedirá que cargue archivos, identifique coautores y
            proporcione información como el título y el resumen.
          </p>
          <p>
            Lea nuestras{' '}
            <a href="#/nosotros" target="_blank" rel="noreferrer">directrices de envío</a> si aún no lo
            ha hecho. Cuando rellene los formularios, proporcione todos los detalles posibles para ayudar a
            nuestros editores/as a evaluar su trabajo.
          </p>
          <p>
            Una vez iniciado, podrá guardar el envío y recuperarlo más tarde, así como revisar y corregir
            cualquier información antes de remitirlo.
          </p>
        </section>

        <div className="sub-field">
          <label htmlFor="sub-title" className="sub-label">
            Título <span className="sub-required">*</span>
          </label>
          <input
            id="sub-title"
            type="text"
            className={`sub-input ${showErrors && errors.title ? 'is-invalid' : ''}`}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-required="true"
          />
          {fieldError('title')}
        </div>

        <fieldset className="sub-fieldset">
          <legend>Tipo de libro <span className="sub-required">*</span></legend>
          <p className="sub-help">
            Una monografía es una obra escrita totalmente por uno o más autores/as. Un volumen editado
            tiene diferentes autores/as para cada capítulo (los detalles de capítulo se introducirán
            posteriormente durante el proceso).
          </p>
          {BOOK_TYPES.map((option) => (
            <label key={option.value} className="sub-choice">
              <input
                type="radio"
                name="sub-book-type"
                value={option.value}
                checked={bookType === option.value}
                onChange={() => setBookType(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>

        <fieldset className={`sub-fieldset ${showErrors && errors.requirements ? 'is-invalid' : ''}`}>
          <legend>Requisitos del envío <span className="sub-required">*</span></legend>
          <p className="sub-help">Todos los envíos deben cumplir con los siguientes requisitos.</p>
          <ul className="sub-requirements">
            {REQUIREMENTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <label className="sub-choice">
            <input
              type="checkbox"
              checked={meetsRequirements}
              onChange={(e) => setMeetsRequirements(e.target.checked)}
            />
            <span>Sí, mi envío cumple todos estos requisitos.</span>
          </label>
          {fieldError('requirements')}
        </fieldset>

        <fieldset className="sub-fieldset">
          <legend>Enviar como <span className="sub-required">*</span></legend>
          <p className="sub-help">
            Seleccione el rol que describa mejor su contribución a este envío. Seleccione un rol editorial
            si desea editar y publicar este envío usted mismo.
          </p>
          {SUBMIT_ROLES.map((option) => (
            <label key={option.value} className="sub-choice">
              <input
                type="radio"
                name="sub-role"
                value={option.value}
                checked={role === option.value}
                onChange={() => setRole(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>

        <fieldset className={`sub-fieldset ${showErrors && errors.privacy ? 'is-invalid' : ''}`}>
          <legend>Consentimiento de privacidad <span className="sub-required">*</span></legend>
          <label className="sub-choice">
            <input
              type="checkbox"
              checked={privacyConsent}
              onChange={(e) => setPrivacyConsent(e.target.checked)}
            />
            <span>
              Sí, consiento que mis datos se recopilen y se almacenen de acuerdo con la{' '}
              <span className="sub-link-pending" title="Documento pendiente de publicar">
                declaración de privacidad
              </span>
              .
            </span>
          </label>
          {fieldError('privacy')}
        </fieldset>

        <button type="submit" className="sub-submit">
          Iniciar un envío <ArrowRight size={16} />
        </button>
      </form>
      </div>
    </div>
  );
}
