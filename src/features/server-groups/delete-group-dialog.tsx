import { t, useLocale } from '@/i18n';
import { Cancel as AlertDialogCancelPrimitive } from '@radix-ui/react-alert-dialog';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import type { GroupDialogProps } from './server-groups.types';
import { useDeleteGroupDialog } from './use-delete-group-dialog';

/** Confirma a exclusão de um grupo — os servidores não são excluídos */
export function DeleteGroupDialog({
  open,
  dialog,
}: GroupDialogProps<'delete'>) {
  useLocale();
  const { isDeleting, submit, close } = useDeleteGroupDialog(dialog);
  const { group, serverCount } = dialog;

  return (
    <AlertDialog open={open} onOpenChange={next => !next && close()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t('server-groups.delete_group')} {group.name}?
          </AlertDialogTitle>
          <AlertDialogDescription>
            {serverCount === 0
              ? t('server-groups.the_group_is_empty')
              : serverCount === 1
                ? t('server-groups.its_server_will_not_be_deleted_it_will_be')
                : t(
                    'server-groups.its_servers_will_not_be_deleted_they_will_be',
                    { arg0: serverCount },
                  )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          {/* O Cancel do Radix recebe o foco ao abrir: Enter não exclui por engano */}
          <AlertDialogCancelPrimitive asChild>
            <Button variant="ghost" size="sm">
              {t('server-groups.cancel')}
            </Button>
          </AlertDialogCancelPrimitive>
          <Button
            variant="destructive"
            size="sm"
            disabled={isDeleting}
            onClick={() => void submit()}
          >
            {isDeleting
              ? t('server-groups.deleting')
              : t('server-groups.delete_group_2')}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
