import { t, useLocale } from '@/i18n';
import {
  ThumbsDownIcon,
  ThumbsUpIcon,
  Tick01Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useId } from 'react';
import type { AssistantFeedback } from '@/api/types/assistant.types';
import { Button } from '@/components/ui/button';
import { Tooltip } from '@/components/ui/tooltip/tooltip';
import { cn } from '@/lib/utils';
import { useTurnFeedback } from './use-turn-feedback';

interface TurnFeedbackProps {
  conversationId: string;
  turnId: string;
  attemptId: string | null;
  feedback: AssistantFeedback | null;
}

/** 👍/👎 abaixo da resposta; no 👎, motivos e comentário (B11) */
export function TurnFeedback(props: TurnFeedbackProps) {
  useLocale();
  const fb = useTurnFeedback(props);
  const commentId = useId();
  const hintId = useId();
  const countId = useId();

  return (
    <div
      role="group"
      aria-label={t('assistant.response_feedback')}
      className="flex flex-col gap-2 border-t border-line-subtle pt-2"
    >
      <div className="flex items-center gap-1">
        <span className="mr-1 text-small text-fg-subtle">
          {fb.rating
            ? t('assistant.thanks_for_your_feedback')
            : t('assistant.was_this_response_helpful')}
        </span>
        <Tooltip
          content={
            fb.rating === 'up'
              ? t('assistant.remove_feedback')
              : t('assistant.helpful')
          }
        >
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={t('assistant.helpful')}
            aria-pressed={fb.rating === 'up'}
            onClick={() => fb.rate('up')}
          >
            <HugeiconsIcon icon={ThumbsUpIcon} strokeWidth={1.5} />
          </Button>
        </Tooltip>
        <Tooltip
          content={
            fb.rating === 'down'
              ? t('assistant.remove_feedback')
              : t('assistant.not_helpful')
          }
        >
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={t('assistant.not_helpful')}
            aria-pressed={fb.rating === 'down'}
            onClick={() => fb.rate('down')}
          >
            <HugeiconsIcon icon={ThumbsDownIcon} strokeWidth={1.5} />
          </Button>
        </Tooltip>
        {fb.canRequestComment && (
          <Button variant="link" size="xs" onClick={fb.requestComment}>
            {fb.hasSavedComment
              ? t('assistant.view_comment')
              : t('assistant.comment')}
          </Button>
        )}
      </div>

      {fb.rating === 'down' && (
        <div
          role="group"
          aria-label={t('assistant.what_went_wrong')}
          className="flex flex-wrap gap-1.5"
        >
          {fb.reasons.map(({ reason, label, selected }) => (
            <Button
              key={reason}
              variant="outline"
              size="xs"
              aria-pressed={selected}
              onClick={() => fb.toggleReason(reason)}
              className="rounded-full aria-pressed:border-tinta-text aria-pressed:bg-tinta-soft"
            >
              {selected && (
                <HugeiconsIcon icon={Tick01Icon} strokeWidth={1.5} />
              )}
              {label}
            </Button>
          ))}
        </div>
      )}

      {fb.showComment && (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <label htmlFor={commentId} className="text-small text-fg-muted">
              {t('assistant.comment_optional')}
            </label>
            <span className="flex-1" />
            <span
              id={countId}
              className={cn(
                'text-small tabular-nums',
                fb.commentTooLong ? 'text-danger' : 'text-fg-subtle',
              )}
            >
              {fb.commentLength}/{fb.commentMax}
            </span>
          </div>
          <textarea
            id={commentId}
            rows={2}
            value={fb.comment}
            onChange={event => fb.setComment(event.target.value)}
            aria-describedby={`${hintId} ${countId}`}
            aria-invalid={fb.commentTooLong || undefined}
            className={cn(
              'w-full resize-y rounded-sm border border-line bg-field p-2 text-small text-fg outline-none placeholder:text-fg-subtle focus:border-tinta-text focus:ring-3 focus:ring-tinta-soft',
              fb.commentTooLong &&
                'border-danger focus:border-danger focus:ring-danger-soft',
            )}
          />
          <div className="flex items-center gap-3">
            <span
              id={hintId}
              className="min-w-0 flex-1 text-small text-fg-subtle"
            >
              {t('assistant.do_not_paste_database_contents_here')}
            </span>
            <Button
              variant="outline"
              size="xs"
              onClick={fb.saveComment}
              disabled={!fb.canSaveComment}
            >
              {t('assistant.save_comment')}
            </Button>
          </div>
          {fb.commentTooLong && (
            <span role="alert" className="text-small text-danger">
              {t('assistant.the_comment_exceeds')} {fb.commentMax}{' '}
              {t('assistant.characters')}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
