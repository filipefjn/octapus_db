import { getLocale as currentLocale } from '@/i18n/locale';
import { t, useLocale } from '@/i18n';
import {
  Copy01Icon,
  PlayIcon,
  SourceCodeIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { QueryEditor } from '@/components/query-editor/query-editor/query-editor';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tooltip } from '@/components/ui/tooltip/tooltip';
import type { ReadOnlyPlan } from '@/api/types/assistant.types';
import type { QueryLanguage } from '@/api/types/capabilities.types';
import type { QueryState } from './use-turn-card';

const STATE_BADGE: Record<
  QueryState,
  { label: string; variant: 'success' | 'neutral' | 'danger' | 'warning' }
> = {
  executed: {
    get label() {
      return t('assistant.executed');
    },
    variant: 'success',
  },
  'executed-earlier': {
    get label() {
      return t('assistant.executed_during_this_turn');
    },
    variant: 'success',
  },
  executing: {
    get label() {
      return t('assistant.running');
    },
    variant: 'neutral',
  },
  review: {
    get label() {
      return t('assistant.not_executed');
    },
    variant: 'neutral',
  },
  failed: {
    get label() {
      return t('assistant.not_executed');
    },
    variant: 'danger',
  },
  'not-executed': {
    get label() {
      return t('assistant.not_executed');
    },
    variant: 'neutral',
  },
};

const numberFormat = {
  format: (value: number | Date) =>
    new Intl.NumberFormat(currentLocale(), {
      maximumFractionDigits: 1,
    }).format(value as number),
};

interface QueryBlockProps {
  /** `code` = código que nunca é executado (RN-14) */
  kind: 'query' | 'code';
  /** Linguagem do banco: decide o destaque de sintaxe */
  language: QueryLanguage | null;
  text: string;
  onChange?: (text: string) => void;
  /** Editável só na revisão (RN-13) */
  editable: boolean;
  streaming: boolean;
  state: QueryState | null;
  plan: ReadOnlyPlan | null;
  edited: boolean;
  onExecute?: () => void;
  canExecute: boolean;
  onOpenInEditor: () => void;
  canOpenInEditor: boolean;
  onCopy: () => void;
}

/**
 * A consulta (ou o código) da resposta, sempre visível (RN-18), com destaque
 * de sintaxe. O selo diz se ela rodou — nunca "executada" sem ter rodado.
 */
export function QueryBlock({
  kind,
  language,
  text,
  onChange,
  editable,
  streaming,
  state,
  plan,
  edited,
  onExecute,
  canExecute,
  onOpenInEditor,
  canOpenInEditor,
  onCopy,
}: QueryBlockProps) {
  useLocale();
  const badge = kind === 'code' ? null : state ? STATE_BADGE[state] : null;

  return (
    <div className="overflow-hidden rounded-md border border-line">
      <div className="flex h-8 items-center gap-2 border-b border-line-subtle bg-surface-2 pr-1 pl-3">
        <span className="text-small font-medium text-fg-muted">
          {kind === 'code' ? t('assistant.code_2') : t('assistant.query')}
        </span>
        {badge && <Badge variant={badge.variant}>{badge.label}</Badge>}
        {edited && <Badge>{t('assistant.edited')}</Badge>}
        <span className="flex-1" />
        <Tooltip content={t('assistant.copy')} position="top">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={t('assistant.copy')}
            onClick={onCopy}
            disabled={!text || streaming}
          >
            <HugeiconsIcon icon={Copy01Icon} />
          </Button>
        </Tooltip>
        <Tooltip content={t('assistant.open_in_editor')} position="top">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={t('assistant.open_in_editor')}
            onClick={onOpenInEditor}
            disabled={!canOpenInEditor || !text || streaming}
          >
            <HugeiconsIcon icon={SourceCodeIcon} />
          </Button>
        </Tooltip>
      </div>

      <QueryEditor
        value={text}
        onChange={onChange ?? (() => {})}
        // A operação do Mongo e o plano do Redis são JSON: destaque de JavaScript
        dialect={
          language === 'mongo' || language === 'redis_plan'
            ? 'mongo'
            : 'postgres'
        }
        readOnly={!editable}
        height="auto"
        maxHeight="240px"
        placeholderText=""
        fontSize={12}
      />

      {state === 'review' && onExecute && (
        <div className="flex items-center gap-3 border-t border-line-subtle bg-surface-2 px-3 py-1.5">
          <span className="min-w-0 flex-1 truncate text-small text-fg-muted">
            {plan?.estimatedRows != null
              ? t('assistant.estimated_rows', {
                  arg0: numberFormat.format(plan.estimatedRows),
                }) +
                (plan.estimatedCost != null
                  ? t('assistant.cost', {
                      arg0: numberFormat.format(plan.estimatedCost),
                    })
                  : '')
              : language !== 'sql' && plan?.plan
                ? // Mongo e Redis não estimam linhas: o caminho do plano
                  // (índice ou varredura; os comandos do plano do Redis)
                  t('assistant.plan', { arg0: plan.plan })
                : t('assistant.review_the_query_before_running_it')}
          </span>
          <Button size="xs" onClick={onExecute} disabled={!canExecute}>
            <HugeiconsIcon icon={PlayIcon} />
            {t('assistant.run')}
          </Button>
        </div>
      )}
    </div>
  );
}
