import { t } from '@/i18n';
import type { DatabaseType, SslMode } from '@/api/types/server.types';

export interface SslModeOption {
  value: SslMode;
  label: string;
  description: string;
}

const OPTIONS: Record<SslMode, SslModeOption> = {
  disable: {
    value: 'disable',
    get label() {
      return t('shared.disabled');
    },
    get description() {
      return t('shared.unencrypted_connection');
    },
  },
  prefer: {
    value: 'prefer',
    get label() {
      return t('shared.prefer');
    },
    get description() {
      return t('shared.uses_tls_if_the_server_supports_it_otherwise_connects');
    },
  },
  require: {
    value: 'require',
    get label() {
      return t('shared.require_without_verification');
    },
    get description() {
      return t(
        'shared.always_encrypted_but_accepts_any_certificate_including_self_signed',
      );
    },
  },
  'verify-ca': {
    value: 'verify-ca',
    get label() {
      return t('shared.verify_ca');
    },
    get description() {
      return t('shared.the_certificate_must_be_issued_by_a_trusted_ca');
    },
  },
  'verify-full': {
    value: 'verify-full',
    get label() {
      return t('shared.verify_full');
    },
    get description() {
      return t('shared.requires_a_trusted_ca_and_a_matching_hostname_in');
    },
  },
};

/**
 * Os modos que cada banco aceita (mesma regra de `SslMode::for_db_type` no
 * backend): Mongo e Redis não checam só a CA nem caem para texto puro;
 * SQLite é arquivo local.
 */
export function sslModesFor(dbType: DatabaseType): SslModeOption[] {
  switch (dbType) {
    case 'postgres':
      return Object.values(OPTIONS);
    case 'mongodb':
    case 'redis':
      return [OPTIONS.disable, OPTIONS.require, OPTIONS['verify-full']];
    case 'sqlite':
      return [];
  }
}

/** O modo mais próximo que o banco aceita (espelha o backend) */
export function sslModeFor(mode: SslMode, dbType: DatabaseType): SslMode {
  if (dbType === 'sqlite') return 'disable';
  if (dbType === 'postgres') return mode;
  if (mode === 'prefer') return 'disable';
  if (mode === 'verify-ca') return 'verify-full';
  return mode;
}

/** Modo que confere o certificado (e aceita uma CA própria) */
export const sslModeVerifies = (mode: SslMode | null | undefined) =>
  mode === 'verify-ca' || mode === 'verify-full';

export const sslModeLabel = (mode: SslMode) => OPTIONS[mode].label;
