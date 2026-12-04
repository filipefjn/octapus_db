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
import { SegmentedControl } from '@/components/ui/segmented-control/segmented-control';
import { Spinner } from '@/components/ui/spinner';
import type { BackupDialog as BackupDialogState } from '@/stores/backup-dialog-store';
import {
  CONTENT_OPTIONS,
  FORMAT_HINTS,
  FORMAT_OPTIONS,
} from './backup-options';
import { CommandPreview } from './command-preview';
import { OptionRow } from './option-row';
import { useBackupDialog } from './use-backup-dialog';

interface BackupDialogProps {
  open: boolean;
  dialog: Extract<BackupDialogState, { kind: 'backup' }>;
}

export function BackupDialog({ open, dialog }: BackupDialogProps) {
  useLocale();
  const {
    options,
    setOptions,
    title,
    isTable,
    tools,
    preview,
    canStart,
    isStarting,
    submit,
    close,
  } = useBackupDialog(dialog);
  const plain = options.format === 'plain';

  return (
    <Dialog open={open} onOpenChange={next => !next && close()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {t('backup.back_up')} <span className="font-mono">{title}</span>
          </DialogTitle>
          <DialogDescription>
            {tools.isLoading ? (
              <span className="inline-flex items-center gap-1.5">
                <Spinner className="size-3" /> {t('backup.checking_pg_dump')}
              </span>
            ) : tools.clientVersion && tools.serverVersion ? (
              t('backup.pg_dump_server', {
                arg0: tools.clientVersion,
                arg1: tools.serverVersion,
              })
            ) : (
              t('backup.generated_by_pg_dump_without_blocking_writes_to_tables')
            )}
          </DialogDescription>
        </DialogHeader>

        <form
          className="flex flex-col gap-4"
          onSubmit={event => {
            event.preventDefault();
            void submit();
          }}
        >
          {(tools.problem || tools.error) && (
            <p
              role="alert"
              className="rounded-sm bg-danger-soft px-2.5 py-2 text-small text-danger"
            >
              {tools.problem ?? tools.error}
            </p>
          )}

          <div className="flex flex-col gap-1.5">
            <span className="text-small font-medium text-fg-muted">
              {t('backup.format')}
            </span>
            <SegmentedControl
              size="sm"
              aria-label={t('backup.format')}
              className="self-start"
              value={options.format}
              onValueChange={format => setOptions({ format })}
              options={FORMAT_OPTIONS}
            />
            <p className="text-small text-fg-muted">
              {FORMAT_HINTS[options.format]}
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-small font-medium text-fg-muted">
              {t('backup.contents')}
            </span>
            <SegmentedControl
              size="sm"
              aria-label={t('backup.contents')}
              className="self-start"
              value={options.content}
              onValueChange={content => setOptions({ content })}
              options={CONTENT_OPTIONS}
            />
          </div>

          <div className="flex flex-col gap-3">
            <OptionRow
              id="backup-no-owner"
              label={t('backup.omit_ownership_and_permissions')}
              hint={t(
                'backup.for_restoring_on_another_server_with_different_users',
              )}
              checked={options.noOwner}
              onChange={noOwner => setOptions({ noOwner })}
            />
            {plain && (
              <>
                <OptionRow
                  id="backup-clean"
                  label={t('backup.drop_before_creating')}
                  hint={t(
                    'backup.adds_drop_if_exists_before_each_object_to_replace',
                  )}
                  checked={options.clean}
                  disabled={options.content === 'dataOnly'}
                  onChange={clean => setOptions({ clean })}
                />
                <OptionRow
                  id="backup-inserts"
                  label={t('backup.insert_instead_of_copy')}
                  hint={t(
                    'backup.slower_but_works_with_tools_that_do_not_support',
                  )}
                  checked={options.columnInserts}
                  disabled={options.content === 'schemaOnly'}
                  onChange={columnInserts => setOptions({ columnInserts })}
                />
              </>
            )}
          </div>

          {isTable && (
            <p className="text-small text-fg-muted">
              {t(
                'backup.the_schema_types_functions_and_extensions_used_by_this',
              )}
            </p>
          )}

          <CommandPreview
            command={preview.command}
            error={preview.error}
            isLoading={preview.isLoading}
          />
        </form>

        <DialogFooter>
          <Button variant="ghost" size="sm" onClick={close}>
            {t('backup.cancel')}
          </Button>
          <Button size="sm" disabled={!canStart} onClick={() => void submit()}>
            {isStarting && <Spinner className="size-3" />}
            {t('backup.save_backup')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
