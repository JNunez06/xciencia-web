import { useState } from 'react';
import SubmissionStart from './SubmissionStart';
import SubmissionDetails from './SubmissionDetails';

const DRAFT_KEY = 'xiencia.submissionDraft';

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Flujo "Añadir": formulario inicial → asistente de envío.
 * Mientras la API no tenga envíos, el borrador se guarda en este navegador.
 */
export default function Submission() {
  const [submission, setSubmission] = useState(loadDraft);
  const [editingStart, setEditingStart] = useState(false);

  const handleStart = ({ title, bookType, role }) => {
    setSubmission((prev) => ({
      keywords: [],
      abstract: '',
      chapters: [],
      savedAt: null,
      ...prev,
      title,
      bookType,
      role,
    }));
    setEditingStart(false);
  };

  const handleSave = () => {
    const saved = { ...submission, savedAt: new Date().toISOString() };
    setSubmission(saved);
    localStorage.setItem(DRAFT_KEY, JSON.stringify(saved));
  };

  if (!submission || editingStart) {
    return <SubmissionStart onStart={handleStart} initial={submission} />;
  }

  return (
    <SubmissionDetails
      submission={submission}
      onChange={setSubmission}
      onSave={handleSave}
      onChangeType={() => setEditingStart(true)}
    />
  );
}
