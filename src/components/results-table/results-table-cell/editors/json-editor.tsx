import { t, useLocale } from '@/i18n';
import { memo, useEffect, useId, useState } from 'react';
import { EditorFooter } from './editor-footer';

interface JsonEditorProps {
  value: string;
  onSave: (value: string) => void;
  onCancel: () => void;
  onSetNull?: () => void;
}

export const JsonEditor = memo(function JsonEditor({
  value,
  onSave,
  onCancel,
  onSetNull,
}: JsonEditorProps) {
  useLocale();
  const [editValue, setEditValue] = useState(value);
  const fieldId = useId();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setEditValue(value);
  }, [value]);

  const validate = (v: string): boolean => {
    try {
      JSON.parse(v);
      setError(null);
      return true;
    } catch {
      setError(t('results-table.invalid_json'));
      return false;
    }
  };

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(editValue);
      setEditValue(JSON.stringify(parsed, null, 2));
      setError(null);
    } catch {
      setError(t('results-table.invalid_json_could_not_format'));
    }
  };

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(editValue);
      setEditValue(JSON.stringify(parsed));
      setError(null);
    } catch {
      setError(t('results-table.invalid_json_could_not_minify'));
    }
  };

  const handleSave = () => {
    if (validate(editValue)) onSave(editValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape') onCancel();
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const newValue =
        editValue.substring(0, start) + '  ' + editValue.substring(end);
      setEditValue(newValue);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor={fieldId}
          className="font-display text-section font-semibold text-fg-subtle"
        >
          {t('results-table.edit_json')}
        </label>
        <div className="flex gap-1">
          <button
            type="button"
            className="inline-flex h-6 items-center rounded-sm border border-control-border bg-control px-2 text-small text-fg shadow-control transition-colors hover:bg-active"
            onClick={handleFormat}
          >
            {t('results-table.format')}
          </button>
          <button
            type="button"
            className="inline-flex h-6 items-center rounded-sm border border-control-border bg-control px-2 text-small text-fg shadow-control transition-colors hover:bg-active"
            onClick={handleMinify}
          >
            {t('results-table.minify')}
          </button>
        </div>
      </div>
      <textarea
        id={fieldId}
        className={
          'w-full min-h-[120px] max-h-[240px] p-2 text-small font-mono ' +
          'bg-field text-fg border rounded-sm resize-y ' +
          'outline-none transition-[border-color,box-shadow] focus:border-tinta-text focus:ring-3 focus:ring-tinta-soft ' +
          (error ? 'border-danger' : 'border-line')
        }
        value={editValue}
        onChange={e => {
          setEditValue(e.target.value);
          if (error) validate(e.target.value);
        }}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        autoFocus
      />
      {error && <span className="text-small text-danger">{error}</span>}
      <EditorFooter
        onSave={handleSave}
        onCancel={onCancel}
        onSetNull={onSetNull}
      />
    </div>
  );
});
