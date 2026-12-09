import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Bold,
  Construction,
  Italic,
  Link2,
  Plus,
  Subscript,
  Superscript,
  Trash2,
  X,
} from 'lucide-react';

const SUBMISSION_STEPS = [
  'Detalles',
  'Cargar archivos',
  'Colaboradores/as',
  'Para los editores/as',
  'Revisión',
];

const TYPE_LABELS = { monograph: 'monografía', edited: 'obra colectiva' };

function formatSavedAt(savedAt) {
  if (!savedAt) return null;
  const time = new Date(savedAt).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  return `Último guardado a las ${time}`;
}

/* ------------------------------------------------------------------ */
/* Palabras clave: se agregan con Enter o coma                         */
/* ------------------------------------------------------------------ */
function KeywordInput({ value, onChange }) {
  const [draft, setDraft] = useState('');

  const add = (raw) => {
    const word = raw.trim().replace(/,$/, '').trim();
    if (word && !value.some((k) => k.toLowerCase() === word.toLowerCase())) {
      onChange([...value, word]);
    }
    setDraft('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      add(draft);
    } else if (e.key === 'Backspace' && !draft && value.length) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div className="sub-tags" onClick={(e) => e.currentTarget.querySelector('input')?.focus()}>
      {value.map((word) => (
        <span key={word} className="sub-tag">
          {word}
          <button
            type="button"
            aria-label={`Quitar ${word}`}
            onClick={() => onChange(value.filter((k) => k !== word))}
          >
            <X size={12} />
          </button>
        </span>
      ))}
      <input
        id="sub-keywords"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => draft.trim() && add(draft)}
        placeholder={value.length ? '' : 'Escriba una palabra clave y pulse Enter'}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Resumen: editor de texto enriquecido básico                         */
/* ------------------------------------------------------------------ */
const TOOLBAR = [
  { command: 'bold', icon: Bold, label: 'Negrita' },
  { command: 'italic', icon: Italic, label: 'Cursiva' },
  { command: 'superscript', icon: Superscript, label: 'Superíndice' },
  { command: 'subscript', icon: Subscript, label: 'Subíndice' },
];

function RichTextEditor({ initialHtml, onChange }) {
  const editorRef = useRef(null);

  // El contenido inicial se carga una sola vez; luego el editor es no controlado.
  useEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = initialHtml || '';
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const run = (command, arg) => {
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    onChange(editorRef.current?.innerHTML ?? '');
  };

  const addLink = () => {
    const url = window.prompt('Dirección del enlace (https://…)');
    if (url) run('createLink', url);
  };

  return (
    <div className="sub-editor">
      <div className="sub-editor__toolbar" role="toolbar" aria-label="Formato del resumen">
        {TOOLBAR.map(({ command, icon: Icon, label }) => (
          <button
            key={command}
            type="button"
            title={label}
            aria-label={label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => run(command)}
          >
            <Icon size={17} />
          </button>
        ))}
        <span className="sub-editor__divider" aria-hidden="true" />
        <button
          type="button"
          title="Enlace"
          aria-label="Enlace"
          onMouseDown={(e) => e.preventDefault()}
          onClick={addLink}
        >
          <Link2 size={17} />
        </button>
      </div>
      <div
        ref={editorRef}
        id="sub-abstract"
        className="sub-editor__area"
        contentEditable
        role="textbox"
        aria-multiline="true"
        aria-labelledby="sub-abstract-label"
        onInput={(e) => onChange(e.currentTarget.innerHTML)}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Capítulos                                                           */
/* ------------------------------------------------------------------ */
function ChaptersTable({ chapters, onChange }) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [authors, setAuthors] = useState('');

  const save = () => {
    if (!title.trim()) return;
    onChange([...chapters, { id: Date.now(), title: title.trim(), authors: authors.trim() }]);
    setTitle('');
    setAuthors('');
    setAdding(false);
  };

  return (
    <div className="sub-chapters">
      <div className="sub-chapters__head">
        <h4>Capítulos</h4>
        {!adding && (
          <button type="button" className="sub-btn sub-btn--ghost" onClick={() => setAdding(true)}>
            <Plus size={15} /> Añadir capítulo
          </button>
        )}
      </div>

      {adding && (
        <div className="sub-chapters__form">
          <input
            className="sub-input"
            placeholder="Título del capítulo *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <input
            className="sub-input"
            placeholder="Autores/as del capítulo"
            value={authors}
            onChange={(e) => setAuthors(e.target.value)}
          />
          <div className="sub-chapters__form-actions">
            <button type="button" className="sub-btn sub-btn--ghost" onClick={() => setAdding(false)}>
              Cancelar
            </button>
            <button type="button" className="sub-btn sub-btn--primary" onClick={save} disabled={!title.trim()}>
              Guardar capítulo
            </button>
          </div>
        </div>
      )}

      <table className="sub-chapters__table">
        <thead>
          <tr>
            <th style={{ width: 48 }}>N.º</th>
            <th>Título</th>
            <th>Autores/as</th>
            <th style={{ width: 56 }} aria-label="Acciones" />
          </tr>
        </thead>
        <tbody>
          {chapters.length ? (
            chapters.map((chapter, index) => (
              <tr key={chapter.id}>
                <td>{index + 1}</td>
                <td className="bold-cell">{chapter.title}</td>
                <td>{chapter.authors || '—'}</td>
                <td>
                  <button
                    type="button"
                    className="table-del-btn"
                    title="Quitar capítulo"
                    onClick={() => onChange(chapters.filter((c) => c.id !== chapter.id))}
                  >
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="sub-chapters__empty">No hay ningún elemento</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Asistente de envío                                                  */
/* ------------------------------------------------------------------ */
export default function SubmissionDetails({ submission, onChange, onSave, onChangeType }) {
  const [step, setStep] = useState(0);
  const [showErrors, setShowErrors] = useState(false);
  const titleMissing = !submission.title.trim();

  const update = (patch) => onChange({ ...submission, ...patch });

  const handleContinue = () => {
    if (step === 0 && titleMissing) {
      setShowErrors(true);
      return;
    }
    onSave();
    setStep((s) => Math.min(s + 1, SUBMISSION_STEPS.length - 1));
  };

  const savedLabel = formatSavedAt(submission.savedAt);

  return (
    <div className="sub-start">
      <div className="panel-header-row">
        <div>
          <h3 className="panel-title">Hacer un envío: {SUBMISSION_STEPS[step]}</h3>
          <p className="panel-sub sub-type-line">
            Enviando una <strong>{TYPE_LABELS[submission.bookType]}</strong>.{' '}
            <button type="button" className="sub-text-link" onClick={onChangeType}>Cambiar</button>
          </p>
        </div>
        <button type="button" className="sub-btn sub-btn--ghost" onClick={onSave}>
          Guardar para más tarde
        </button>
      </div>

      <ol className="sub-steps" aria-label="Pasos del envío">
        {SUBMISSION_STEPS.map((label, index) => (
          <li
            key={label}
            className={`${index === step ? 'is-current' : ''} ${index < step ? 'is-done' : ''}`}
            aria-current={index === step ? 'step' : undefined}
          >
            <button type="button" onClick={() => index < step && setStep(index)} disabled={index > step}>
              <span className="sub-steps__num">{index + 1}</span>
              <span className="sub-steps__label">{label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="sub-scroll">
        {step === 0 ? (
          <div className="sub-wizard">
            <section className="sub-row">
              <div className="sub-row__intro">
                <h4>Detalles del envío</h4>
                <p>Proporcione los detalles siguientes para ayudarnos a gestionar su envío en nuestro sistema.</p>
              </div>
              <div className="sub-row__fields">
                <div className="sub-field">
                  <label htmlFor="sub-detail-title" className="sub-label">
                    Título <span className="sub-required">*</span>
                  </label>
                  <input
                    id="sub-detail-title"
                    className={`sub-input ${showErrors && titleMissing ? 'is-invalid' : ''}`}
                    value={submission.title}
                    onChange={(e) => update({ title: e.target.value })}
                  />
                  {showErrors && titleMissing && (
                    <p className="sub-error" role="alert"><AlertCircle size={14} /> Ingrese el título del libro.</p>
                  )}
                </div>

                <div className="sub-field">
                  <label htmlFor="sub-keywords" className="sub-label">Palabras clave</label>
                  <p className="sub-help">
                    Las palabras clave normalmente son expresiones de una a tres palabras que se usan para indicar
                    los temas principales del envío.
                  </p>
                  <KeywordInput value={submission.keywords} onChange={(keywords) => update({ keywords })} />
                </div>

                <div className="sub-field">
                  <span id="sub-abstract-label" className="sub-label">Resumen</span>
                  <RichTextEditor initialHtml={submission.abstract} onChange={(abstract) => update({ abstract })} />
                </div>
              </div>
            </section>

            <section className="sub-row">
              <div className="sub-row__intro">
                <h4>Capítulos</h4>
                <p>
                  Proporcione todos los capítulos de este envío. Si está enviando un volumen editado, asegúrese de
                  que en cada capítulo se indican sus colaboradores/as.
                </p>
              </div>
              <div className="sub-row__fields">
                <ChaptersTable chapters={submission.chapters} onChange={(chapters) => update({ chapters })} />
              </div>
            </section>
          </div>
        ) : (
          <div className="dash-coming-soon sub-step-soon">
            <span className="dash-coming-soon__icon"><Construction size={28} strokeWidth={1.7} /></span>
            <span className="dash-coming-soon__section">Paso {step + 1} de {SUBMISSION_STEPS.length}</span>
            <h3>{SUBMISSION_STEPS[step]}</h3>
            <p>Este paso del envío estará disponible próximamente.</p>
            <button type="button" className="sub-btn sub-btn--ghost" onClick={() => setStep(step - 1)}>
              Volver al paso anterior
            </button>
          </div>
        )}

        <footer className="sub-footer">
          {savedLabel && <span className="sub-footer__saved">{savedLabel}</span>}
          <button type="button" className="sub-btn sub-btn--ghost" onClick={onSave}>
            Guardar para más tarde
          </button>
          {step < SUBMISSION_STEPS.length - 1 && (
            <button type="button" className="sub-btn sub-btn--primary" onClick={handleContinue}>
              Continuar
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}
