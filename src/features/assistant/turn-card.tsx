import { countText } from '@/i18n/counts';
import { t, useLocale } from '@/i18n';
import { Alert02Icon, InformationCircleIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import type { ReactNode } from 'react';
import type { QueryLanguage } from '@/api/types/capabilities.types';
import { OctapusAnimated } from '@/components/octapus-animated/octapus-animated';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { AssistantTarget } from '@/stores/assistant-store';
import { AnswerText } from './answer-text';
import { QuestionText } from './question-text';
import { QueryBlock } from './query-block';
import { ResultBlock } from './result-block';
import { TurnFeedback } from './turn-feedback';
import { TurnQuestion } from './turn-question';
import {
  STAGE_LABELS,
  phaseLabel,
  structureSummary,
  turnErrorMessage,
} from './turn-messages';
import { useCountdown } from './use-countdown';
import type { ConversationTurn } from './use-conversation-view';
import { useTurnCard } from './use-turn-card';
import { useTurnMascot } from './use-turn-mascot';

interface TurnCardProps {
  turn: ConversationTurn;
  conversationId: string | null;
  target: AssistantTarget | null;
  flat: boolean;
  /** Dá para citar com @ (banco com catálogo) */
  mentions: boolean;
  queryLanguage: QueryLanguage | null;
  onCancel: () => void;
  isCancelling: boolean;
}

/** Uma pergunta e a resposta: explicação, premissas, consulta e resultado */
export function TurnCard({
  turn,
  conversationId,
  target,
  flat,
  mentions,
  queryLanguage,
  onCancel,
  isCancelling,
}: TurnCardProps) {
  useLocale();
  const card = useTurnCard({
    turn,
    conversationId,
    target,
    flat,
    queryLanguage,
  });

  const { view, run } = card;
  const output = view.output;
  const running = view.outcome === 'running';
  const seconds = useCountdown(view.waitUntil);
  const correcting = running && view.failedAttempts.length > 0;
  const mascot = useTurnMascot(view);

  return (
    <article className="flex flex-col gap-3">
      <div className="self-end max-w-[88%] rounded-lg bg-active px-3 py-2 text-body whitespace-pre-wrap break-words text-fg">
        <QuestionText text={view.question} flat={flat} />
      </div>

      {card.missingMentions.length > 0 && (
        <Notice tone="warning">
          {t('assistant.not_found_in_the_database')}{' '}
          {card.missingMentions.join(', ')}
          {t('assistant.the_assistant_answered_without')}{' '}
          {card.missingMentions.length > 1
            ? t('assistant.them')
            : t('assistant.it')}
          .
        </Notice>
      )}

      {view.truncated &&
        (mentions ? (
          <Notice tone="info">
            {t(
              'assistant.the_database_structure_is_large_the_assistant_saw_only',
            )}{' '}
            {card.nouns.many}.{' '}
            {card.shortenedMentions.length > 0
              ? t(
                  'assistant.included_in_abbreviated_form_some_columns_or_names_omitted',
                  { arg0: card.shortenedMentions.join(', ') },
                )
              : t('assistant.mention_with_to_ensure_they_are_included', {
                  arg0: card.nouns.many,
                })}
          </Notice>
        ) : (
          <Notice tone="info">
            {t('assistant.the_database_has_many_keys_the_assistant_saw_the')}{' '}
            {card.nouns.many} {t('assistant.from_a_sample_not_all_keys')}
          </Notice>
        ))}

      {mascot && (
        <div className="flex items-center gap-2.5">
          <OctapusAnimated
            scene={mascot}
            className={output ? 'size-8' : 'size-12'}
          />
          {running && (
            <>
              <span className="text-small text-fg-muted" role="status">
                {view.phase === 'waiting' && seconds !== null
                  ? t('assistant.waiting_in_queue_s', { arg0: seconds })
                  : phaseLabel(view.phase, view.streaming, correcting)}
              </span>
              <span className="flex-1" />
              <Button
                variant="ghost"
                size="xs"
                onClick={onCancel}
                disabled={isCancelling}
              >
                {t('assistant.cancel')}
              </Button>
            </>
          )}
        </div>
      )}

      {view.structureLookups.length > 0 && (
        <p className="text-small text-fg-muted">
          {structureSummary(view.structureLookups)}
        </p>
      )}

      {view.questions.map((question, index) => (
        <TurnQuestion
          key={question.attemptId}
          question={question}
          waiting={
            view.phase === 'asking' && index === view.questions.length - 1
          }
          finished={!running}
          clientTurnId={view.clientTurnId}
        />
      ))}

      {output?.clarificationQuestion && (
        <p className="text-body whitespace-pre-wrap text-fg">
          {output.clarificationQuestion}
        </p>
      )}

      {output?.explanation &&
        (output.kind === 'answer' ? (
          // Resposta só em texto: sem consulta, sem "Abrir no editor"
          <AnswerText text={output.explanation} />
        ) : (
          <p className="text-body whitespace-pre-wrap text-fg">
            {output.explanation}
          </p>
        ))}

      {output && output.assumptions.length > 0 && (
        <div className="flex flex-col gap-1">
          <span className="font-display text-section font-semibold text-fg-subtle">
            {t('assistant.assumptions')}
          </span>
          <ul className="flex list-disc flex-col gap-0.5 pl-5 text-small text-fg-muted">
            {output.assumptions.map((assumption, index) => (
              <li key={index}>{assumption}</li>
            ))}
          </ul>
        </div>
      )}

      {output?.kind === 'code' && (
        <Notice tone="warning">
          {t(
            'assistant.code_not_executed_the_assistant_only_executes_read_only',
          )}
        </Notice>
      )}

      {output?.query != null && output.kind !== 'clarification' && (
        <QueryBlock
          kind={output.kind === 'code' ? 'code' : 'query'}
          language={queryLanguage}
          text={card.isQuery ? card.draft : output.query}
          onChange={card.setDraft}
          editable={card.queryState === 'review'}
          streaming={view.streaming}
          state={card.isQuery ? card.queryState : null}
          plan={run?.plan ?? null}
          edited={card.isQuery && card.edited}
          onExecute={() => void card.runQuery(card.draft)}
          canExecute={card.canExecute}
          onOpenInEditor={() =>
            card.openInEditor(card.isQuery ? card.draft : (output.query ?? ''))
          }
          canOpenInEditor={card.canOpenInEditor}
          onCopy={() =>
            void card.copy(card.isQuery ? card.draft : (output.query ?? ''))
          }
        />
      )}

      {view.failure && (
        <Notice tone="danger">
          {STAGE_LABELS[view.failure.stage]}
          {view.failure.message ? `: ${view.failure.message}` : '.'}
        </Notice>
      )}

      {view.outcome === 'exhausted' && (
        <Notice tone="warning">
          {t('assistant.exhausted_attempts', {
            arg0: countText('attempts', view.failedAttempts.length + 1),
          })}
        </Notice>
      )}

      {view.outcome === 'failed' && (
        <Notice tone="danger">
          {turnErrorMessage(view.errorCode, view.errorMessage)}
        </Notice>
      )}

      {view.outcome === 'cancelled' && (
        <p className="text-small text-fg-subtle">{t('assistant.canceled')}</p>
      )}

      {run?.error && <Notice tone="danger">{run.error}</Notice>}

      {run?.result && view.attemptId && (
        <ResultBlock
          attemptId={view.attemptId}
          result={run.result}
          loadingMore={run.loadingMore}
          onLoadMore={() => void card.loadMore()}
        />
      )}

      {!run?.result && card.queryState === 'executed-earlier' && (
        <div className="flex items-center gap-3 text-small text-fg-muted">
          <span>
            {t('assistant.executed_during_this_turn')}
            {view.recordedRowCount !== null
              ? t('assistant.rows', { arg0: view.recordedRowCount })
              : ''}
            {t('assistant.results_are_not_stored')}
          </span>
          <Button
            variant="outline"
            size="xs"
            onClick={() => void card.runQuery(card.draft)}
            disabled={!card.canExecute}
          >
            {t('assistant.run_again')}
          </Button>
        </div>
      )}

      {view.failedAttempts.length > 0 && !running && (
        <details className="text-small text-fg-muted">
          <summary className="cursor-pointer select-none">
            {t(
              view.failedAttempts.length === 1
                ? 'assistant.attempt_count_failed_one'
                : 'assistant.attempt_count_failed',
              { arg0: countText('attempts', view.failedAttempts.length) },
            )}
          </summary>
          <ol className="mt-2 flex flex-col gap-2">
            {view.failedAttempts.map(attempt => (
              <li key={attempt.attemptId} className="flex flex-col gap-1">
                {attempt.query && (
                  <code className="block rounded-sm bg-surface-2 px-2 py-1 font-mono text-small whitespace-pre-wrap text-fg-muted">
                    {attempt.query}
                  </code>
                )}
                <span className="text-danger">
                  {attempt.failure
                    ? `${STAGE_LABELS[attempt.failure.stage]}${attempt.failure.message ? `: ${attempt.failure.message}` : ''}`
                    : t('assistant.failed')}
                </span>
              </li>
            ))}
          </ol>
        </details>
      )}

      {card.feedbackTarget && (
        <TurnFeedback
          conversationId={card.feedbackTarget.conversationId}
          turnId={card.feedbackTarget.turnId}
          attemptId={view.attemptId}
          feedback={view.feedback}
        />
      )}
    </article>
  );
}

function Notice({
  tone,
  children,
}: {
  tone: 'info' | 'warning' | 'danger';
  children: ReactNode;
}) {
  useLocale();
  const styles = {
    info: 'bg-info-soft text-fg',
    warning: 'bg-warning-soft text-fg',
    danger: 'bg-danger-soft text-fg',
  }[tone];
  const iconColor = {
    info: 'text-info',
    warning: 'text-warning',
    danger: 'text-danger',
  }[tone];

  return (
    <div className={cn('flex gap-2 rounded-md px-3 py-2 text-small', styles)}>
      <HugeiconsIcon
        icon={tone === 'info' ? InformationCircleIcon : Alert02Icon}
        className={cn('mt-0.5 size-3.5 shrink-0', iconColor)}
      />
      <div className="min-w-0 break-words">{children}</div>
    </div>
  );
}
