import type { MessageKey } from './index';
import type { Locale } from './locale';

/** Singular sentences for count-bearing messages. Identifiers are never
 * inferred to be counts; only these explicitly registered messages qualify. */
export const pluralMessages: Partial<
  Record<MessageKey, Record<Locale, string>>
> = {
  'export-dialog.selected_rows_2': {
    en: '{arg0} selected row',
    'pt-BR': '{arg0} linha selecionada',
  },
  'export-dialog.loaded_rows': {
    en: '{arg0} loaded row',
    'pt-BR': '{arg0} linha carregada',
  },
  'export-dialog.rows_fetched_from_the_database_when_exporting': {
    en: '{arg0} row, fetched from the database when exporting',
    'pt-BR': '{arg0} linha — buscada no banco ao exportar',
  },
  'export-dialog.rows_exported': {
    en: '{arg0} row exported',
    'pt-BR': '{arg0} linha exportada',
  },
  'export-dialog.rows_copied': {
    en: '{arg0} row copied',
    'pt-BR': '{arg0} linha copiada',
  },
  'query-editor.rows_affected': {
    en: '{arg0} row affected',
    'pt-BR': '{arg0} linha alterada',
  },
  'table-browser.rows_affected': {
    en: '{arg0} row affected',
    'pt-BR': '{arg0} linha alterada',
  },
  'results-table.values_copied': {
    en: '{arg0} value copied',
    'pt-BR': '{arg0} valor copiado',
  },
};
