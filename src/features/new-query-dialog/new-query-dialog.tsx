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
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useNewQueryDialog } from './use-new-query-dialog';

/**
 * "Nova consulta" sem aba de onde herdar o banco: escolhe servidor e
 * database. Com aba aberta o Cmd/Ctrl+T nem passa por aqui.
 */
export function NewQueryDialog() {
  useLocale();
  const {
    open,
    servers,
    serverId,
    setServerId,
    databases,
    database,
    setDatabase,
    isLoadingDatabases,
    databasesError,
    canSubmit,
    submit,
    close,
  } = useNewQueryDialog();

  return (
    <Dialog open={open} onOpenChange={next => !next && close()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('new-query-dialog.new_query')}</DialogTitle>
          <DialogDescription>
            {servers.length === 0
              ? t('new-query-dialog.add_a_server_in_the_sidebar_to_open_a')
              : t('new-query-dialog.choose_where_to_run_the_query')}
          </DialogDescription>
        </DialogHeader>

        {servers.length > 0 && (
          <form
            id="new-query-form"
            className="flex flex-col gap-3"
            onSubmit={event => {
              event.preventDefault();
              submit();
            }}
          >
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="new-query-server">
                {t('new-query-dialog.server')}
              </Label>
              <Select
                value={serverId == null ? '' : String(serverId)}
                onValueChange={value => setServerId(Number(value))}
              >
                <SelectTrigger id="new-query-server" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {servers.map(server => (
                    <SelectItem key={server.id} value={String(server.id)}>
                      {server.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="new-query-database">
                {t('new-query-dialog.database')}
              </Label>
              <Select
                value={database}
                onValueChange={setDatabase}
                disabled={databases.length === 0}
              >
                <SelectTrigger id="new-query-database" className="w-full">
                  <SelectValue
                    placeholder={
                      isLoadingDatabases
                        ? t('new-query-dialog.connecting')
                        : t('new-query-dialog.no_databases')
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {databases.map(item => (
                    <SelectItem key={item.name} value={item.name}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {databasesError && (
                <p className="text-small break-words text-danger">
                  {databasesError}
                </p>
              )}
            </div>
          </form>
        )}

        <DialogFooter>
          <Button variant="ghost" size="sm" onClick={close}>
            {t('new-query-dialog.cancel')}
          </Button>
          <Button
            size="sm"
            type="submit"
            form="new-query-form"
            disabled={!canSubmit}
            // Cmd/Ctrl+T e Enter já abre no servidor sugerido; Shift+Tab troca
            autoFocus
          >
            {t('new-query-dialog.open_query')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
