import { t, useLocale } from '@/i18n';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { SqlPreview } from './sql-preview';
import type { DialogOf } from './structure-editor.types';
import { useDropDialog } from './use-drop-dialog';

interface DropDialogProps {
  open: boolean;
  dialog: DialogOf<'dropTable'> | DialogOf<'dropColumn'>;
}

/** Confirma a exclusão de uma tabela, view ou coluna, mostrando o SQL */
export function DropDialog({ open, dialog }: DropDialogProps) {
  useLocale();
  const {
    name,
    subject,
    isColumn,
    supportsCascade,
    cascade,
    setCascade,
    preview,
    canApply,
    isApplying,
    submit,
    close,
  } = useDropDialog(dialog);
  const { target } = dialog;
  const where = isColumn
    ? `${target.schema ? `${target.schema}.` : ''}${dialog.table}`
    : (target.schema ?? target.database);

  return (
    <AlertDialog open={open} onOpenChange={next => !next && close()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t('structure-editor.delete')} {subject}{' '}
            <span className="font-mono">{name}</span>?
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t('structure-editor.in')}{' '}
            <span className="font-mono text-fg">{where}</span>.{' '}
            {isColumn
              ? t('structure-editor.this_column_s_values_will_be_lost_in_every')
              : t('structure-editor.the_data_will_be_lost')}{' '}
            {t('structure-editor.this_cannot_be_undone')}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {supportsCascade && (
          <div className="flex items-center gap-2">
            <Checkbox
              id="drop-cascade"
              checked={cascade}
              onCheckedChange={checked => setCascade(checked === true)}
            />
            <Label htmlFor="drop-cascade">
              {t('structure-editor.also_drop_dependent_objects_cascade')}
            </Label>
          </div>
        )}

        <SqlPreview {...preview} />

        <AlertDialogFooter>
          <Button variant="ghost" size="sm" onClick={close}>
            {t('structure-editor.cancel')}
          </Button>
          <Button
            variant="destructive"
            size="sm"
            disabled={!canApply}
            onClick={() => void submit()}
          >
            {isApplying
              ? t('structure-editor.deleting')
              : t('structure-editor.delete')}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
