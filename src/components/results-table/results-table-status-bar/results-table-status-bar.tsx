import { t, useLocale } from '@/i18n';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Add01Icon,
  Clock01Icon,
  Copy01Icon,
  Download04Icon,
} from '@hugeicons/core-free-icons';
import { memo } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SegmentedControl } from '@/components/ui/segmented-control/segmented-control';
import type { SegmentedControlOption } from '@/components/ui/segmented-control/segmented-control.types';
import { Spinner } from '@/components/ui/spinner';
import { Tooltip } from '@/components/ui/tooltip/tooltip';
import {
  useShortcutLabel,
  withShortcut,
} from '@/lib/keybindings/use-shortcuts';

import type { ResultsViewMode } from '../results-table.types';
import type { DataTableStatusBarProps } from './results-table-status-bar.types';

const VIEW_MODE_OPTIONS: SegmentedControlOption<ResultsViewMode>[] = [
  {
    value: 'table',
    get label() {
      return t('results-table.table');
    },
  },
  {
    value: 'vertical',
    get label() {
      return t('results-table.vertical');
    },
  },
];

/**
 * Barra de status da grade (32 px): visualização, contagem e tempo à esquerda;
 * ações à direita. As pendências ficam na barra flutuante (ResultsTablePendingBar).
 * Numa grade estreita (container query) somem o aviso de "mais resultados" e o
 * tempo, e as ações ficam só com o ícone.
 */
export const DataTableStatusBar = memo(
  ({
    executionTimeMs,
    rowCount,
    rowsLength,
    totalCount,
    isEditable,
    isLoadingMore,
    hasMore,
    viewMode,
    onViewModeChange,
    onAddRow,
    onDuplicateRows,
    onExport,
  }: DataTableStatusBarProps) => {
    useLocale();
    const duplicateKey = useShortcutLabel('grid.duplicateRows');
    return (
      <div className="@container flex h-8 shrink-0 items-center gap-3 border-t border-line-subtle bg-surface-1 pr-1.5 pl-2 text-small text-fg-muted">
        <Tooltip content={t('results-table.switch_view_tab_in_results')}>
          <SegmentedControl
            aria-label={t('results-table.view')}
            value={viewMode}
            onValueChange={onViewModeChange}
            options={VIEW_MODE_OPTIONS}
          />
        </Tooltip>

        {rowCount !== undefined && (
          <span className="whitespace-nowrap tabular-nums">
            <span className="text-fg">{rowsLength}</span>
            {totalCount != null
              ? t('results-table.of_2', { arg0: totalCount })
              : ''}{' '}
            {t('results-table.rows')}
          </span>
        )}

        {executionTimeMs !== undefined && (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] whitespace-nowrap text-fg-subtle @max-md:hidden">
            <HugeiconsIcon icon={Clock01Icon} className="size-[13px]" />
            {executionTimeMs} ms
          </span>
        )}

        {!isEditable && rowsLength > 0 && (
          <Badge>{t('results-table.read_only')}</Badge>
        )}

        {isLoadingMore && (
          <span className="inline-flex items-center gap-1.5 text-fg-subtle">
            <Spinner className="size-3" />
            {t('results-table.loading')}
          </span>
        )}
        {hasMore && !isLoadingMore && (
          <span className="whitespace-nowrap text-fg-subtle @max-2xl:hidden">
            {t('results-table.more_results_available')}
          </span>
        )}

        <span className="flex-1" />

        {isEditable && onDuplicateRows && (
          <Tooltip
            content={withShortcut(
              t('results-table.duplicate_selected_rows_or_the_current_row'),
              duplicateKey,
            )}
          >
            <Button variant="ghost" size="xs" onClick={onDuplicateRows}>
              <HugeiconsIcon icon={Copy01Icon} />
              <span className="@max-xl:sr-only">
                {t('results-table.duplicate')}
              </span>
            </Button>
          </Tooltip>
        )}
        {isEditable && (
          <Tooltip content={t('results-table.new_row')}>
            <Button variant="ghost" size="xs" onClick={onAddRow}>
              <HugeiconsIcon icon={Add01Icon} />
              <span className="@max-xl:sr-only">
                {t('results-table.new_row')}
              </span>
            </Button>
          </Tooltip>
        )}
        <Tooltip content={t('results-table.export')}>
          <Button
            variant="ghost"
            size="xs"
            disabled={rowsLength === 0}
            onClick={onExport}
          >
            <HugeiconsIcon icon={Download04Icon} />
            <span className="@max-xl:sr-only">{t('results-table.export')}</span>
          </Button>
        </Tooltip>
      </div>
    );
  },
);
