import { t, useLocale } from '@/i18n';
import { useId } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { QuestionView } from './turn-view';
import { useTurnQuestion } from './use-turn-question';

interface TurnQuestionProps {
  question: QuestionView;
  /** O turno está parado esperando esta resposta */
  waiting: boolean;
  /** O turno terminou: pergunta sem resposta fica marcada */
  finished: boolean;
  clientTurnId: string | null;
}

/**
 * Uma pergunta do assistente no meio do turno (`ask_user`) e a resposta do
 * usuário. Enquanto o turno espera, as opções e o campo para responder.
 */
export function TurnQuestion({
  question,
  waiting,
  finished,
  clientTurnId,
}: TurnQuestionProps) {
  useLocale();
  const reply = useTurnQuestion({ clientTurnId });
  const countId = useId();

  return (
    <div className="flex flex-col gap-2">
      <p className="text-body whitespace-pre-wrap break-words text-fg">
        {question.question}
      </p>

      {question.reply !== null && (
        <div className="self-end max-w-[88%] rounded-lg bg-active px-3 py-2 text-body whitespace-pre-wrap break-words text-fg">
          {question.reply}
        </div>
      )}

      {question.reply === null && waiting && (
        <form
          aria-label={t('assistant.reply_to_the_assistant')}
          className="flex flex-col gap-2"
          onSubmit={event => {
            event.preventDefault();
            reply.sendDraft();
          }}
        >
          {question.choices.length > 0 && (
            <div
              role="group"
              aria-label={t('assistant.suggested_replies')}
              className="flex flex-wrap gap-1.5"
            >
              {question.choices.map(choice => (
                <Button
                  key={choice}
                  type="button"
                  variant="outline"
                  size="xs"
                  className="rounded-full"
                  disabled={reply.sending}
                  onClick={() => reply.choose(choice)}
                >
                  {choice}
                </Button>
              ))}
            </div>
          )}
          {/* Sem `<label className="sr-only">`: absoluto e sem ancestral
              posicionado, ele escapava da rolagem da conversa e dava scroll
              ao documento */}
          <textarea
            aria-label={t('assistant.your_reply')}
            rows={2}
            value={reply.draft}
            placeholder={
              question.choices.length > 0
                ? t('assistant.or_write_another_reply')
                : t('assistant.your_reply_2')
            }
            onChange={event => reply.setDraft(event.target.value)}
            onKeyDown={event => {
              // Enter responde; Shift+Enter quebra a linha
              if (
                event.key === 'Enter' &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                reply.sendDraft();
              }
            }}
            aria-describedby={countId}
            aria-invalid={reply.tooLong || undefined}
            className={cn(
              'w-full resize-y rounded-sm border border-line bg-field p-2 text-body text-fg outline-none placeholder:text-fg-subtle focus:border-tinta-text focus:ring-3 focus:ring-tinta-soft',
              reply.tooLong &&
                'border-danger focus:border-danger focus:ring-danger-soft',
            )}
          />
          <div className="flex items-center gap-3">
            <span
              id={countId}
              className={cn(
                'min-w-0 flex-1 text-small',
                reply.tooLong ? 'text-danger' : 'text-fg-subtle',
              )}
            >
              {reply.tooLong
                ? t('assistant.the_reply_exceeds_characters', {
                    arg0: reply.max,
                  })
                : t('assistant.the_assistant_will_continue_using_your_reply')}
            </span>
            <Button type="submit" size="xs" disabled={!reply.canSend}>
              {t('assistant.reply')}
            </Button>
          </div>
        </form>
      )}

      {question.reply === null && !waiting && finished && (
        <p className="text-small text-fg-subtle">
          {t('assistant.no_response')}
        </p>
      )}
    </div>
  );
}
