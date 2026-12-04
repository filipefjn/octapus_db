import { t, useLocale } from '@/i18n';
import { PendingChangesDialog } from '@/components/results-table/pending-changes-dialog';
import { pendingCountLabel } from '@/components/results-table/pending-changes';
import type { ClosingTab } from './query-tabs.types';

interface CloseTabDialogProps {
  closing: ClosingTab | null;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Confirma fechar uma aba cuja grade tem alterações pendentes (não salvas) */
export function CloseTabDialog({
  closing,
  onConfirm,
  onCancel,
}: CloseTabDialogProps) {
  useLocale();
  const count = closing?.pendingCount ?? 0;

  return (
    <PendingChangesDialog
      open={closing?.open ?? false}
      title={t('query-tabs.discard_pending_changes')}
      description={t('query-tabs.the_tab_has_not_yet_saved_to_the_database', {
        arg0: closing?.title ?? '',
        arg1: pendingCountLabel(count),
      })}
      discardLabel={t('query-tabs.discard_and_close')}
      onDiscard={onConfirm}
      onCancel={onCancel}
    />
  );
}
