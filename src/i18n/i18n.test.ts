import { localizedNotice, notificationText } from './notification';
import { renderToStaticMarkup } from 'react-dom/server';
import { pluralMessages } from './plural-messages';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { catalogs } from './catalogs';
import { countText } from './counts';
import {
  detectLocale,
  getLocale,
  LANGUAGE_STORAGE_KEY,
  setLocale,
} from './locale';
import { formatDate, formatDuration, formatNumber, t } from './index';
import { nativeMessage, guardMessage } from './native-messages';
import { ApiError } from '@/api/client';
import { RustCommand } from '@/api/commands';

const parameters = (text: string) =>
  Array.from(new Set(text.match(/\{(?:arg\d+|count)\}/g) ?? [])).sort();

afterEach(() => {
  vi.unstubAllGlobals();
  setLocale('pt-BR');
});

describe('localization contract', () => {
  it('provides both locales and identical interpolation parameters for every catalog entry', () => {
    for (const [domain, entries] of Object.entries(catalogs)) {
      for (const [key, entry] of Object.entries(entries)) {
        expect(Object.keys(entry).sort(), `${domain}.${key}`).toEqual([
          'en',
          'pt-BR',
        ]);
        expect(entry.en.trim(), `${domain}.${key}`).not.toBe('');
        expect(entry['pt-BR'].trim(), `${domain}.${key}`).not.toBe('');
        expect(parameters(entry.en), `${domain}.${key}`).toEqual(
          parameters(entry['pt-BR']),
        );
      }
    }
  });

  it('keeps plural overrides consistent with their catalog entries', () => {
    for (const [key, forms] of Object.entries(pluralMessages)) {
      const [domain, name] = key.split('.');
      const entries = catalogs[domain as keyof typeof catalogs] as Record<
        string,
        { en: string; 'pt-BR': string }
      >;
      expect(parameters(forms.en)).toEqual(parameters(entries[name].en));
      expect(parameters(forms['pt-BR'])).toEqual(parameters(forms.en));
    }
    setLocale('en');
    expect(t('export-dialog.rows_exported', { arg0: 1 })).toBe(
      '1 row exported',
    );
    expect(t('export-dialog.rows_exported', { arg0: 1200 })).toBe(
      '1,200 rows exported',
    );
    setLocale('pt-BR');
    expect(t('export-dialog.rows_exported', { arg0: 1 })).toBe(
      '1 linha exportada',
    );
  });

  it('keeps open notification content and copied text in the current language', () => {
    const notice = localizedNotice(() => t('settings.language'));
    setLocale('en');
    expect(renderToStaticMarkup(notice)).toBe('Language');
    expect(notificationText(notice)).toBe('Language');
    setLocale('pt-BR');
    expect(renderToStaticMarkup(notice)).toBe('Idioma');
    expect(notificationText(notice)).toBe('Idioma');
    expect(notificationText('FATAL: banco produção')).toBe(
      'FATAL: banco produção',
    );
  });

  it('translates historical guard codes and controlled validation details', () => {
    setLocale('en');
    expect(guardMessage('write_stage')).toBe(
      'The pipeline contains a write stage.',
    );
    setLocale('pt-BR');
    expect(guardMessage('write_stage')).toBe(
      'O pipeline contém uma etapa de escrita.',
    );
    expect(
      guardMessage(
        'the operation is not a valid mongo-operation JSON: limit must be at least 1',
      ),
    ).toBe(
      'A operação não é um JSON mongo-operation válido: limit deve ser pelo menos 1',
    );
    expect(
      guardMessage('step "customer_data" uses $item without foreach'),
    ).toBe('A etapa "customer_data" usa $item sem foreach');
  });

  it('detects supported browser languages in preference order, with an English fallback', () => {
    expect(detectLocale(['fr-FR', 'pt-PT', 'en'])).toBe('pt-BR');
    expect(detectLocale(['en-US', 'pt-BR'])).toBe('en');
    expect(detectLocale(['ja-JP'])).toBe('en');
    expect(detectLocale([])).toBe('en');
  });

  it('persists only the language key and updates document language immediately', () => {
    const setItem = vi.fn();
    const document = { documentElement: { lang: '' } };
    vi.stubGlobal('localStorage', { setItem });
    vi.stubGlobal('document', document);
    setLocale('en');
    expect(getLocale()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(setItem).toHaveBeenCalledWith(LANGUAGE_STORAGE_KEY, 'en');
    expect(t('settings.language')).toBe('Language');
    setLocale('pt-BR');
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(t('settings.language')).toBe('Idioma');
  });

  it('uses locale-specific numbers, dates, durations and plural rules', () => {
    setLocale('en');
    expect(formatNumber(1234.5)).toBe('1,234.5');
    expect(formatDuration(1250)).toBe('1.3 s');
    expect(nativeMessage('1200 linha(s) retornada(s) · 1250 ms')).toBe(
      'Rows returned: 1,200 · 1.3 s',
    );
    expect(countText('changes', 0)).toBe('0 changes');
    expect(countText('changes', 1)).toBe('1 change');
    expect(countText('changes', 2)).toBe('2 changes');
    expect(
      formatDate(new Date('2026-12-03T00:00:00Z'), { timeZone: 'UTC' }),
    ).toBe('12/3/2026');
    setLocale('pt-BR');
    expect(formatNumber(1234.5)).toBe('1.234,5');
    expect(formatDuration(1250)).toBe('1,3 s');
    expect(nativeMessage('1200 linha(s) retornada(s) · 1250 ms')).toBe(
      'Linhas retornadas: 1.200 · 1,3 s',
    );
    expect(countText('changes', 1)).toBe('1 alteração');
    expect(countText('changes', 2)).toBe('2 alterações');
    expect(
      formatDate(new Date('2026-12-03T00:00:00Z'), { timeZone: 'UTC' }),
    ).toBe('03/12/2026');
  });

  it('keeps interpolated identifiers and diagnostics unchanged, including replacement syntax', () => {
    setLocale('en');
    const detail = 'FATAL: banco "produção" $& {arg1}';
    expect(
      nativeMessage(`Não foi possível executar o pg_dump: ${detail}`),
    ).toBe(`Could not run pg_dump: ${detail}`);
    expect(nativeMessage(detail)).toBe(detail);
    const error = new ApiError(
      'original',
      RustCommand.ExecuteQuery,
      'INVALID_QUERY',
      { en: 'Invalid filter', 'pt-BR': 'Filtro inválido' },
    );
    expect(error.message).toBe('Invalid filter');
    setLocale('pt-BR');
    expect(error.message).toBe('Filtro inválido');
    expect(
      new ApiError(detail, RustCommand.ExecuteQuery, 'QUERY_ERROR').message,
    ).toBe(detail);
  });
});
