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
import type { GroupDialogProps } from './server-groups.types';
import { useGroupNameDialog } from './use-group-name-dialog';

/** Nome do grupo, ao criar ou renomear */
export function GroupNameDialog({
  open,
  dialog,
}: GroupDialogProps<'create' | 'rename'>) {
  useLocale();
  const { isRename, name, setName, canSave, isSaving, submit, close } =
    useGroupNameDialog(dialog);

  return (
    <Dialog open={open} onOpenChange={next => !next && close()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isRename
              ? t('server-groups.rename_group')
              : t('server-groups.new_group')}
          </DialogTitle>
          <DialogDescription>
            {isRename
              ? t('server-groups.servers_remain_in_the_group')
              : dialog.kind === 'create' && dialog.moveServerId != null
                ? t('server-groups.the_server_will_move_to_the_new_group')
                : t('server-groups.groups_organize_servers_in_the_sidebar')}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={event => {
            event.preventDefault();
            void submit();
          }}
        >
          <Input
            label={t('server-groups.name')}
            placeholder={t('server-groups.production_customers_local')}
            autoFocus
            value={name}
            onChange={event => setName(event.target.value)}
            onFocus={event => event.target.select()}
          />
        </form>

        <DialogFooter>
          <Button variant="ghost" size="sm" onClick={close}>
            {t('server-groups.cancel')}
          </Button>
          <Button size="sm" disabled={!canSave} onClick={() => void submit()}>
            {isRename
              ? isSaving
                ? t('server-groups.renaming')
                : t('server-groups.rename')
              : isSaving
                ? t('server-groups.creating')
                : t('server-groups.create')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
