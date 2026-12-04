import { t, useLocale } from '@/i18n';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input/input';
import { SqlPreview } from './sql-preview';
import type { DialogOf } from './structure-editor.types';
import { useRenameTableDialog } from './use-rename-table-dialog';

interface RenameTableDialogProps {
  open: boolean;
  dialog: DialogOf<'renameTable'>;
}

export function RenameTableDialog({ open, dialog }: RenameTableDialogProps) {
  useLocale();
  const { name, setName, preview, canApply, isApplying, submit, close } =
    useRenameTableDialog(dialog);
  const { target, table } = dialog;

  return (
    <Dialog open={open} onOpenChange={next => !next && close()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {t('structure-editor.rename')}{' '}
            <span className="font-mono">{table}</span>
          </DialogTitle>
          <DialogDescription>
            {t('structure-editor.in')}{' '}
            <span className="font-mono text-fg">
              {target.schema ?? target.database}
            </span>
            {t(
              'structure-editor.queries_and_views_referencing_the_old_name_will_not',
            )}
          </DialogDescription>
        </DialogHeader>

        <form
          className="flex flex-col gap-5"
          onSubmit={event => {
            event.preventDefault();
            void submit();
          }}
        >
          <Input
            label={t('structure-editor.new_name')}
            autoFocus
            inputClassName="font-mono"
            value={name}
            onChange={event => setName(event.target.value)}
            onFocus={event => event.target.select()}
          />
          <SqlPreview
            {...preview}
            emptyLabel={t('structure-editor.enter_the_new_name')}
          />
        </form>

        <DialogFooter>
          <Button variant="ghost" size="sm" onClick={close}>
            {t('structure-editor.cancel')}
          </Button>
          <Button size="sm" disabled={!canApply} onClick={() => void submit()}>
            {isApplying
              ? t('structure-editor.renaming')
              : t('structure-editor.rename')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
