import { t } from '@/i18n';
import type {
  ImportCandidate,
  ImportSource,
  ImportSourceInfo,
  ImportWarning,
  PasswordStorage,
} from '@/api/types/import.types';

export const SOURCE_LABELS: Record<ImportSource, string> = {
  dbeaver: 'DBeaver',
  tableplus: 'TablePlus',
  pgadmin: 'pgAdmin 4',
  beekeeper: 'Beekeeper Studio',
  datagrip: 'DataGrip',
  urls: 'URLs',
};

/** Ordem das origens na tela: as mais comuns primeiro */
export const SOURCE_ORDER: ImportSourceInfo['source'][] = [
  'dbeaver',
  'tableplus',
  'pgadmin',
  'datagrip',
  'beekeeper',
];

const PASSWORD_LABELS: Record<PasswordStorage, string> = {
  get file() {
    return t('connection-import.with_passwords');
  },
  get keychain() {
    return t('connection-import.passwords_in_keychain');
  },
  get none() {
    return t('connection-import.without_passwords');
  },
};

/** "5 conexões · com senhas" ou por que a origem não está disponível */
export function sourceSummary(info: ImportSourceInfo): string {
  if (!info.path) return t('connection-import.not_found_on_this_machine');
  if (info.count === 0) return t('connection-import.no_saved_connections');
  const count =
    info.count === 1
      ? t('connection-import.1_connection')
      : t('connection-import.connections', { arg0: info.count });
  return `${count} · ${PASSWORD_LABELS[info.passwords]}`;
}

/**
 * Dica de onde achar o arquivo quando o app não está no lugar padrão. As
 * URLs coladas não têm arquivo (e nunca aparecem como origem detectada).
 */
export const SOURCE_FILE_HINTS: Partial<Record<ImportSource, string>> = {
  get dbeaver() {
    return t(
      'connection-import.data_sources_json_from_the_project_s_dbeaver_folder',
    );
  },
  get tableplus() {
    return t(
      'connection-import.connections_plist_from_the_tableplus_data_folder',
    );
  },
  get pgadmin() {
    return t(
      'connection-import.json_from_tools_import_export_servers_or_pgadmin4_db',
    );
  },
  get beekeeper() {
    return t('connection-import.app_db_from_the_beekeeper_studio_folder');
  },
  get datagrip() {
    return t(
      'connection-import.datasources_xml_from_the_project_s_idea_folder',
    );
  },
};

export interface WarningLabel {
  label: string;
  /** Explicação (tooltip) */
  title: string;
  tone: 'warning' | 'danger' | 'neutral';
}

export function warningLabel(warning: ImportWarning): WarningLabel {
  switch (warning.kind) {
    case 'sshTunnel':
      return {
        label: 'SSH',
        title: t(
          'connection-import.uses_an_ssh_tunnel_which_octapus_does_not_support',
          { arg0: warning.host ? ` (${warning.host})` : '' },
        ),
        tone: 'warning',
      };
    case 'unsupportedType':
      return {
        label: warning.driver,
        title: t('connection-import.octapus_does_not_support_yet', {
          arg0: warning.driver,
        }),
        tone: 'danger',
      };
    case 'noPassword':
      return {
        label: t('connection-import.no_password'),
        title: t(
          'connection-import.the_password_was_not_provided_by_the_source_app',
        ),
        tone: 'neutral',
      };
    case 'sslSystemCa':
      return {
        label: 'SSL',
        title: t(
          'connection-import.used_the_certificate_is_checked_against_system_cas_if',
          { arg0: warning.mode },
        ),
        tone: 'neutral',
      };
    case 'clientCertificate':
      return {
        label: t('connection-import.certificate'),
        title: t(
          'connection-import.used_a_client_certificate_which_octapus_does_not_support',
        ),
        tone: 'warning',
      };
    case 'fileMissing':
      return {
        label: t('connection-import.missing_file'),
        title: t('connection-import.does_not_exist_on_this_machine', {
          arg0: warning.path,
        }),
        tone: 'warning',
      };
  }
}

/** Onde a conexão aponta, numa linha: `app@db.exemplo.com:5432/loja` */
export function candidateTarget(candidate: ImportCandidate): string {
  if (candidate.dbType === 'sqlite') return candidate.connectionUri ?? '';
  if (candidate.connectionUri) return redactUri(candidate.connectionUri);
  const user = candidate.username ? `${candidate.username}@` : '';
  const db = candidate.defaultDatabase ? `/${candidate.defaultDatabase}` : '';
  return `${user}${candidate.host}:${candidate.port}${db}`;
}

/** A URI pode trazer a senha: nunca na tela */
export function redactUri(uri: string): string {
  return uri.replace(/(\/\/[^:/@]*:)[^@/]*@/, '$1•••@');
}

/** Entra marcada: banco suportado e ainda não cadastrado */
export const selectedByDefault = (candidate: ImportCandidate) =>
  candidate.dbType !== null && candidate.duplicateOf === null;
