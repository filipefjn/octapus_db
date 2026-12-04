import { countText } from '@/i18n/counts';
import { t, useLocale } from '@/i18n';
import { HugeiconsIcon } from '@hugeicons/react';
import { Undo02Icon } from '@hugeicons/core-free-icons';
import { memo } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Kbd } from '@/components/ui/kbd';
import { Spinner } from '@/components/ui/spinner';
import { useShortcutLabel } from '@/lib/keybindings/use-shortcuts';
import type { ResultsTablePendingBarProps } from './results-table-pending-bar.types';

const Dot = ({ className }: { className: string }) => (
  <span aria-hidden className={`size-1.5 rounded-full ${className}`} />
);

/**
 * Barra flutuante de alterações pendentes (DESIGN.md §8): vidro sobre a grade,
 * centralizada acima da status bar. Sobe 12 px ao aparecer; só existe enquanto
 * há algo a salvar.
 */
export const ResultsTablePendingBar = memo(
  ({
    changesCount,
    addedCount,
    removedCount,
    isSaving = false,
    onDiscard,
    onSave,
  }: ResultsTablePendingBarProps) => {
    useLocale();
    const total = changesCount + addedCount + removedCount;
    const saveKey = useShortcutLabel('grid.save');

    return (
      <div
        role="status"
        aria-busy={isSaving}
        className="glass pointer-events-auto flex h-11 items-center gap-2.5 rounded-lg pr-1.5 pl-3.5 animate-in fade-in-0 slide-in-from-bottom-3 duration-240 ease-out"
      >
        <span className="text-body font-medium whitespace-nowrap text-fg">
          {countText('changes', total)}
        </span>
        {changesCount > 0 && (
          <Badge variant="warning">
            <Dot className="bg-warning" />
            {countText('edited', changesCount)}
          </Badge>
        )}
        {addedCount > 0 && (
          <Badge variant="success">
            <Dot className="bg-success" />
            {countText('added', addedCount)}
          </Badge>
        )}
        {removedCount > 0 && (
          <Badge variant="danger">
            <Dot className="bg-danger" />
            {countText('removed', removedCount)}
          </Badge>
        )}
        <span aria-hidden className="mx-0.5 h-4 w-px bg-line" />
        <Button
          variant="ghost"
          size="sm"
          disabled={isSaving}
          onClick={onDiscard}
        >
          <HugeiconsIcon icon={Undo02Icon} />
          {t('results-table.discard')}
        </Button>
        <Button size="sm" disabled={isSaving} onClick={onSave}>
          {isSaving ? (
            <>
              <Spinner className="size-3.5" />
              {t('results-table.saving')}
            </>
          ) : (
            <>
              {t('results-table.save')}
              {saveKey && <Kbd variant="inverse">{saveKey}</Kbd>}
            </>
          )}
        </Button>
      </div>
    );
  },
);

ResultsTablePendingBar.displayName = 'ResultsTablePendingBar';
