import { beforeEach } from 'vitest';
import { setLocale } from './i18n/locale';

// Existing workflow assertions describe the original Portuguese UI.
beforeEach(() => setLocale('pt-BR'));
