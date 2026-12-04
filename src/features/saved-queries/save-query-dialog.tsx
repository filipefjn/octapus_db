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
import { useSaveQueryDialog } from './use-save-query-dialog';

/** Nome da consulta ao salvar pela primeira vez */
export function SaveQueryDialog({ tabId }: { tabId: string }) {
  useLocale();
  const { name, setName, canSave, isSaving, submit, close } =
    useSaveQueryDialog(tabId);

  return (
    <Dialog open onOpenChange={next => !next && close()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('saved-queries.save_query')}</DialogTitle>
          <DialogDescription>
            {t('saved-queries.saved_on_this_computer_so_you_can_reopen_it')}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={event => {
            event.preventDefault();
            void submit();
          }}
        >
          <Input
            label={t('saved-queries.name')}
            placeholder={t('saved-queries.today_s_orders_inactive_customers')}
            autoFocus
            value={name}
            onChange={event => setName(event.target.value)}
          />
        </form>

        <DialogFooter>
          <Button variant="ghost" size="sm" onClick={close}>
            {t('saved-queries.cancel')}
          </Button>
          <Button size="sm" disabled={!canSave} onClick={() => void submit()}>
            {isSaving ? t('saved-queries.saving') : t('saved-queries.save')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
