import { t, useLocale } from '@/i18n';
import { memo, useEffect, useState } from 'react';
import { EditorFooter } from './editor-footer';

interface DateEditorProps {
  value: string;
  type: 'date' | 'datetime' | 'time';
  onSave: (value: string) => void;
  onCancel: () => void;
  onSetNull?: () => void;
}

export const DateEditor = memo(function DateEditor({
  value,
  type,
  onSave,
  onCancel,
  onSetNull,
}: DateEditorProps) {
  useLocale();
  const [editValue, setEditValue] = useState(value);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setEditValue(value);
  }, [value]);

  const inputType =
    type === 'date' ? 'date' : type === 'time' ? 'time' : 'datetime-local';

  const validate = (v: string): boolean => {
    if (!v.trim()) {
      setError(t('results-table.value_cannot_be_empty'));
      return false;
    }
    const d = new Date(v);
    if (type !== 'time' && isNaN(d.getTime())) {
      setError(t('results-table.invalid_date_or_time'));
      return false;
    }
    setError(null);
    return true;
  };

  const handleSave = () => {
    if (validate(editValue)) onSave(editValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') onCancel();
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="font-display text-section font-semibold text-fg-subtle">
        {t(`results-table.edit_${type}`)}
      </label>
      <input
        type={inputType}
        step={type === 'time' || type === 'datetime' ? '1' : undefined}
        className={
          'w-full p-2 text-small font-mono text-fg bg-field border rounded-sm ' +
          'outline-none transition-[border-color,box-shadow] focus:border-tinta-text focus:ring-3 focus:ring-tinta-soft ' +
          (error ? 'border-danger' : 'border-line')
        }
        value={editValue}
        onChange={e => {
          setEditValue(e.target.value);
          if (error) validate(e.target.value);
        }}
        onKeyDown={handleKeyDown}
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
