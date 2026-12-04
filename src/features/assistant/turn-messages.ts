import { t, getLocale } from '@/i18n';
import type { TurnPhase } from '@/lib/assistant/turn-reducer';
import type { FailureStage, StructureLookupView } from './turn-view';

/** Rótulo ao lado do polvo, por fase do turno */
export const PHASE_LABELS: Record<TurnPhase, string> = {
  get opening() {
    return t('assistant.reading_database_structure');
  },
  get generating() {
    return t('assistant.thinking');
  },
  get structure() {
    return t('assistant.looking_up_database_structure');
  },
  get checking() {
    return t('assistant.validating_query');
  },
  get executing() {
    return t('assistant.running_query');
  },
  get waiting() {
    return t('assistant.waiting_in_queue');
  },
  get asking() {
    return t('assistant.waiting_for_your_reply');
  },
  finished: '',
};

/** Durante o stream, "pensando" vira "escrevendo"; numa correção, "corrigindo" */
export function phaseLabel(
  phase: TurnPhase,
  streaming: boolean,
  correcting: boolean,
): string {
  if (phase === 'generating') {
    if (correcting) return t('assistant.fixing_query');
    if (streaming) return t('assistant.writing');
  }
  return PHASE_LABELS[phase];
}

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

/**
 * O que o assistente consultou da estrutura no turno, numa frase. Ao vivo, com
 * as contagens; no histórico só se sabe quantos nomes foram pedidos.
 */
export function structureSummary(lookups: StructureLookupView[]): string {
  const requested = lookups.reduce((sum, lookup) => sum + lookup.requested, 0);
  const limit = lookups.some(lookup => lookup.limitReached)
    ? t('assistant.reached_the_structure_lookup_limit_for_this_question')
    : '';
  const searched = lookups.filter(lookup => !lookup.limitReached);
  if (searched.some(lookup => lookup.found === null)) {
    return t('assistant.the_assistant_looked_up_the_database_structure', {
      arg0: plural(
        requested,
        t('assistant.requested_name'),
        t('assistant.requested_names'),
      ),
      arg1: limit,
    });
  }
  const asked = searched.reduce((sum, lookup) => sum + lookup.requested, 0);
  const found = searched.reduce((sum, lookup) => sum + (lookup.found ?? 0), 0);
  const missing = Array.from(
    new Set(searched.flatMap(lookup => lookup.missing ?? [])),
  );
  const head =
    searched.length > 0
      ? t('assistant.the_assistant_looked_up_the_structure_for', {
          arg0: plural(
            asked,
            getLocale() === 'en' ? 'name' : 'nome',
            t('assistant.names'),
          ),
          arg1: plural(found, t('assistant.found'), t('assistant.found_2')),
        })
      : '';
  const absent =
    missing.length > 0
      ? t('assistant.not_found_in_the_database_2', { arg0: missing.join(', ') })
      : '';
  return `${head}${absent}${limit}`.trim();
}

export const STAGE_LABELS: Record<FailureStage, string> = {
  get guard() {
    return t('assistant.rejected_by_the_read_only_check');
  },
  // EXPLAIN no SQL e no Mongo; no Redis, o COMMAND INFO dos comandos do plano
  get preflight() {
    return t('assistant.pre_execution_validation_failed');
  },
  get execution() {
    return t('assistant.execution_failed');
  },
  get output() {
    return t('assistant.no_valid_response');
  },
};

/**
 * Por que o turno parou sem resposta, pelo `errorCode` do fim do turno ou da
 * rejeição do comando. Explícito sempre (RN-21): nunca uma tela vazia.
 */
export function turnErrorMessage(
  code: string | null,
  message: string | null,
): string {
  switch (code) {
    case 'ASSISTANT_QUOTA_EXCEEDED':
      return t('assistant.your_assistant_usage_quota_is_exhausted_the_rest_of');
    case 'ASSISTANT_RATE_LIMITED':
      return t('assistant.too_many_questions_in_a_short_time_wait_a');
    case 'ASSISTANT_MODEL_UNAVAILABLE':
      return t(
        'assistant.the_model_for_this_conversation_is_currently_unavailable_try',
      );
    case 'ASSISTANT_PROVIDER_ERROR':
      return t('assistant.the_model_provider_failed_to_respond_try_again');
    case 'ASSISTANT_MODEL_REFUSED':
      return t('assistant.the_model_declined_to_answer_this_question');
    case 'ASSISTANT_TURN_LIMIT_EXCEEDED':
      return t('assistant.the_question_exceeded_the_time_or_usage_limit_for');
    case 'ASSISTANT_UNAVAILABLE':
      return t('assistant.cannot_connect_to_the_assistant_the_rest_of_octapus');
    case 'ASSISTANT_CONSENT_REQUIRED':
      return t('assistant.the_consent_form_has_changed_accept_the_new_version');
    case 'ASSISTANT_PROMPT_NOT_REGISTERED':
      return t('assistant.this_app_version_uses_a_prompt_the_server_does');
    case 'ASSISTANT_UNAUTHORIZED':
      return t(
        'assistant.your_assistant_access_has_expired_sign_in_again_with',
      );
    case 'CONNECTION_ERROR':
    case 'CONNECTION_TIMEOUT':
    case 'POOL_EXHAUSTED':
      return t('assistant.could_not_connect_to_the_database_to_validate_the');
    case 'ASSISTANT_INVALID_OUTPUT':
      return t(
        'assistant.the_model_response_did_not_match_the_expected_format',
      );
    case 'CANCELLED':
      return t('assistant.canceled');
    default:
      return message ?? t('assistant.the_assistant_could_not_respond');
  }
}

/** Por que a avaliação não foi gravada (a tela já voltou ao estado anterior) */
export function feedbackErrorMessage(code: string | null): string {
  switch (code) {
    case 'ASSISTANT_UNAVAILABLE':
    case 'ASSISTANT_CONSENT_REQUIRED':
    case 'ASSISTANT_UNAUTHORIZED':
      return t('assistant.feedback_was_not_saved', {
        arg0: turnErrorMessage(code, null),
      });
    case 'ASSISTANT_CONFLICT':
      return t('assistant.feedback_was_not_saved_this_response_is_not_ready');
    default:
      return t('assistant.feedback_was_not_saved_the_server_rejected_it_try');
  }
}
