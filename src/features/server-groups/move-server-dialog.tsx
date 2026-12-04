import { t, useLocale } from '@/i18n';
import { FolderAddIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { NO_GROUP, type GroupDialogProps } from './server-groups.types';
import { useMoveServerDialog } from './use-move-server-dialog';

/** Escolhe o grupo de um servidor (ou nenhum) */
export function MoveServerDialog({ open, dialog }: GroupDialogProps<'move'>) {
  useLocale();
  const {
    groups,
    value,
    setValue,
    canMove,
    isMoving,
    submit,
    createGroup,
    close,
  } = useMoveServerDialog(dialog);

  return (
    <Dialog open={open} onOpenChange={next => !next && close()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {t('server-groups.move')} {dialog.server.name}
          </DialogTitle>
          <DialogDescription>
            {t(
              'server-groups.only_changes_where_the_server_appears_in_the_sidebar',
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="move-server-group">{t('server-groups.group')}</Label>
          <Select value={value} onValueChange={setValue}>
            <SelectTrigger id="move-server-group" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NO_GROUP}>
                {t('server-groups.no_group')}
              </SelectItem>
              {groups.length > 0 && <SelectSeparator />}
              {groups.map(group => (
                <SelectItem key={group.id} value={String(group.id)}>
                  {group.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            size="sm"
            className="mr-auto"
            onClick={createGroup}
          >
            <HugeiconsIcon icon={FolderAddIcon} />
            {t('server-groups.new_group')}
          </Button>
          <Button variant="ghost" size="sm" onClick={close}>
            {t('server-groups.cancel')}
          </Button>
          <Button size="sm" disabled={!canMove} onClick={() => void submit()}>
            {isMoving ? t('server-groups.moving') : t('server-groups.move')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
