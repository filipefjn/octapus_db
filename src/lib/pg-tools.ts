import { nativeMessage } from '@/i18n/native-messages';
import { t } from '@/i18n';
import type { PgToolsInstall, PgToolsProblem } from '@/api/types/backup.types';
import { isLinux, isMac } from './platform';

/** Como instalar as ferramentas do Postgres neste sistema */
export function pgToolsInstallHint(): string {
  if (isMac) {
    return t('shared.install_with_brew_install_libpq_or_through_postgres_app');
  }
  if (isLinux) {
    return t('shared.install_the_client_package_on_ubuntu_debian_sudo_apt');
  }
  return t('shared.use_the_postgresql_installer_and_select_command_line_tools');
}

/** Frase para o usuário sobre o que impede o backup/restore */
export function describePgToolsProblem(problem: PgToolsProblem): string {
  switch (problem.kind) {
    case 'notFound':
      return t('shared.pg_dump_was_not_found', { arg0: pgToolsInstallHint() });
    case 'invalidConfigured':
      return t('shared.choose_another_folder_in_settings_or_switch_back_to', {
        arg0: nativeMessage(problem.message),
      });
    case 'clientTooOld':
      return t('shared.pg_dump_is_older_than_the_server_and_cannot', {
        arg0: problem.client,
        arg1: problem.server,
        arg2: problem.server.split('.')[0],
      });
  }
}

/** De onde veio a instalação, para mostrar ao lado da versão */
export function pgToolsSourceLabel(source: PgToolsInstall['source']): string {
  switch (source) {
    case 'configured':
      return t('shared.selected_folder');
    case 'path':
      return 'PATH';
    case 'knownLocation':
      return t('shared.detected');
  }
}

/** Ferramentas que faltam na pasta (o `pg_dump` sempre existe) */
export function missingPgTools(install: PgToolsInstall): string[] {
  return [
    install.pgRestore ? null : 'pg_restore',
    install.psql ? null : 'psql',
  ].filter((name): name is string => name !== null);
}
