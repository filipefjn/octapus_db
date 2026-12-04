import { useSyncExternalStore } from 'react';

export type Locale = 'en' | 'pt-BR';
export const LANGUAGE_STORAGE_KEY = 'octapus.ui-language';
const listeners = new Set<() => void>();

export function detectLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const normalized = language.toLowerCase();
    if (normalized === 'pt' || normalized.startsWith('pt-')) return 'pt-BR';
    if (normalized === 'en' || normalized.startsWith('en-')) return 'en';
  }
  return 'en';
}

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'pt-BR') return saved;
  } catch {
    // Restricted storage must not prevent the application from starting.
  }
  if (typeof navigator === 'undefined') return 'en';
  return detectLocale(navigator.languages);
}

let locale = initialLocale();
export const getLocale = (): Locale => locale;

function updateDocumentLanguage() {
  if (typeof document !== 'undefined') document.documentElement.lang = locale;
}
updateDocumentLanguage();

export function setLocale(next: Locale): void {
  if (next !== 'en' && next !== 'pt-BR') return;
  try {
    if (typeof localStorage !== 'undefined')
      localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
  } catch (error) {
    console.warn('Could not persist UI language', error);
  }
  if (next === locale) return;
  locale = next;
  updateDocumentLanguage();
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getLocale, getLocale);
}
