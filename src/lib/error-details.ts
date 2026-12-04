import { t } from '@/i18n';
import { ApiError, type ApiErrorCode } from '@/api/client';

/** O que a tela mostra de uma falha: um título curto e a mensagem inteira */
export interface ErrorDetails {
  code: ApiErrorCode;
  title: string;
  message: string;
}

/**
 * Título pelo código do erro (nunca pelo texto, que vem do driver e muda de
 * banco para banco). O motivo concreto — recusado, senha, TLS — está na
 * mensagem, mostrada inteira logo abaixo.
 */
const TITLES: Partial<Record<ApiErrorCode, string>> = {
  get CONNECTION_ERROR() {
    return t('shared.could_not_connect');
  },
  get CONNECTION_TIMEOUT() {
    return t('shared.the_server_did_not_respond_in_time');
  },
  get POOL_EXHAUSTED() {
    return t('shared.no_connections_available_right_now');
  },
  get QUERY_ERROR() {
    return t('shared.the_database_rejected_the_operation');
  },
  get INVALID_QUERY() {
    return t('shared.invalid_command');
  },
  get NOT_FOUND() {
    return t('shared.not_found');
  },
  get STORAGE_ERROR() {
    return t('shared.local_app_storage_error');
  },
  get UNSUPPORTED_DATABASE() {
    return t('shared.unsupported_database');
  },
  get UNSUPPORTED_TYPE() {
    return t('shared.operation_not_supported_by_this_database');
  },
};

/** O código de qualquer coisa que veio de um `catch` */
export const errorCode = (error: unknown): ApiErrorCode =>
  error instanceof ApiError ? error.code : 'UNKNOWN';

export function errorDetails(error: unknown): ErrorDetails {
  const code = errorCode(error);
  const message =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : String(error);
  return {
    code,
    title: TITLES[code] ?? t('shared.something_went_wrong'),
    message,
  };
}
