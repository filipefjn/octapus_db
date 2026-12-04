import { t } from '@/i18n';
import {
  AiChat02Icon,
  Bug01Icon,
  DatabaseIcon,
  Download04Icon,
  KeyboardIcon,
  PaintBoardIcon,
} from '@hugeicons/core-free-icons';
import { AppearanceSection } from './sections/appearance-section';
import { AssistantSection } from './sections/assistant-section';
import { DiagnosticsSection } from './sections/diagnostics-section';
import { PgToolsSection } from './sections/pg-tools-section';
import { ShortcutsSection } from './sections/shortcuts-section';
import { UpdatesSection } from './sections/updates-section';
import type { SettingsSection } from './settings-dialog.types';

/**
 * Seções do diálogo, na ordem do menu. Uma configuração nova entra numa
 * seção existente (uma `SettingRow` a mais) ou ganha a sua aqui. O valor mora
 * nas preferências do SQLite (`useSettings`); o tema é a exceção — fica no
 * `ui-store` (localStorage), lido antes da primeira pintura para não piscar.
 */
export const SETTINGS_SECTIONS: SettingsSection[] = [
  {
    id: 'appearance',
    get label() {
      return t('settings.appearance');
    },
    get description() {
      return t('settings.theme_and_appearance');
    },
    icon: PaintBoardIcon,
    Component: AppearanceSection,
  },
  {
    id: 'shortcuts',
    get label() {
      return t('settings.keyboard_shortcuts');
    },
    get description() {
      return t(
        'settings.keyboard_shortcuts_for_each_action_an_action_can_have',
      );
    },
    icon: KeyboardIcon,
    Component: ShortcutsSection,
  },
  {
    id: 'pg-tools',
    label: 'PostgreSQL',
    get description() {
      return t('settings.postgresql_programs_used_for_backup_and_restore');
    },
    icon: DatabaseIcon,
    Component: PgToolsSection,
  },
  {
    id: 'assistant',
    get label() {
      return t('settings.assistant');
    },
    get description() {
      return t(
        'settings.ask_questions_about_your_database_in_natural_language',
      );
    },
    icon: AiChat02Icon,
    Component: AssistantSection,
  },
  {
    id: 'updates',
    get label() {
      return t('settings.updates');
    },
    get description() {
      return t('settings.how_octapus_checks_for_new_versions');
    },
    icon: Download04Icon,
    Component: UpdatesSection,
  },
  {
    id: 'diagnostics',
    get label() {
      return t('settings.diagnostics');
    },
    get description() {
      return t('settings.app_activity_logs_for_troubleshooting');
    },
    icon: Bug01Icon,
    Component: DiagnosticsSection,
  },
];
