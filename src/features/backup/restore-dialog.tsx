import { nativeMessage } from '@/i18n/native-messages';
import { t, useLocale } from '@/i18n';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import type { ArchiveSummary } from '@/api/types/backup.types';
import { formatBytes } from '@/lib/format-bytes';
import type { BackupDialog } from '@/stores/backup-dialog-store';
import { CommandPreview } from './command-preview';
import { OptionRow } from './option-row';
import { useRestoreDialog } from './use-restore-dialog';

interface RestoreDialogProps {
  open: boolean;
  dialog: Extract<BackupDialog, { kind: 'restore' }>;
}

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

export function RestoreDialog({ open, dialog }: RestoreDialogProps) {
  useLocale();
  const {
    database,
    path,
    fileName,
    chooseFile,
    file,
    isInspecting,
    inspectError,
    options,
    setOptions,
    isCheckingTools,
    toolsProblem,
    preview,
    confirming,
    cancelConfirm,
    canStart,
    isStarting,
    submit,
    close,
  } = useRestoreDialog(dialog);
  const custom = file?.format === 'custom';

  return (
    <Dialog open={open} onOpenChange={next => !next && close()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {t('backup.restore_to')}{' '}
            <span className="font-mono">{database}</span>
          </DialogTitle>
          <DialogDescription>
            {t('backup.the_file_contents_will_be_created_in_this_database')}
          </DialogDescription>
        </DialogHeader>

        <form
          className="flex flex-col gap-4"
          onSubmit={event => {
            event.preventDefault();
            void submit();
          }}
        >
          <div className="flex items-center justify-between gap-3 rounded-sm border border-line bg-field px-3 py-2.5">
            <div className="flex min-w-0 flex-col gap-0.5">
              {fileName ? (
                <span
                  className="truncate font-mono text-body text-fg"
                  title={path ?? undefined}
                >
                  {fileName}
                </span>
              ) : (
                <span className="text-body text-fg-muted">
                  {t('backup.no_file_selected')}
                </span>
              )}
              {file && (
                <span className="text-small text-fg-muted">
                  {custom ? t('backup.postgresql_backup_dump') : 'Script SQL'} ·{' '}
                  {formatBytes(file.sizeBytes)}
                </span>
              )}
              {isInspecting && (
                <span className="inline-flex items-center gap-1.5 text-small text-fg-muted">
                  <Spinner className="size-3" /> {t('backup.reading_file')}
                </span>
              )}
            </div>
            <Button
              variant={path ? 'ghost' : 'outline'}
              size="sm"
              onClick={() => void chooseFile()}
            >
              {path ? t('backup.change') : t('backup.choose_file')}
            </Button>
          </div>

          {inspectError && <Problem>{inspectError}</Problem>}
          {toolsProblem && <Problem>{toolsProblem}</Problem>}
          {isCheckingTools && !toolsProblem && (
            <p className="inline-flex items-center gap-1.5 text-small text-fg-muted">
              <Spinner className="size-3" /> {t('backup.checking_pg_restore')}
            </p>
          )}

          {file?.summary && <SummaryView summary={file.summary} />}
          {custom && file?.summaryError && (
            <Problem>
              {t('backup.pg_restore_could_not_read_the_file')}{' '}
              {nativeMessage(file.summaryError)}
            </Problem>
          )}
          {file?.format === 'plain' && (
            <p className="text-small text-fg-muted">
              {t(
                'backup.runs_through_psql_ownership_permissions_and_drop_statements_are',
              )}
            </p>
          )}

          {file && (
            <div className="flex flex-col gap-3">
              {custom && (
                <>
                  <OptionRow
                    id="restore-no-owner"
                    label={t('backup.ignore_ownership_and_permissions')}
                    hint={t(
                      'backup.your_user_will_own_the_objects_grant_statements_from',
                    )}
                    checked={options.noOwner}
                    onChange={noOwner => setOptions({ noOwner })}
                  />
                  <OptionRow
                    id="restore-clean"
                    label={t('backup.drop_existing_objects_first')}
                    hint={t(
                      'backup.drops_each_object_in_the_file_that_already_exists',
                    )}
                    danger
                    checked={options.clean}
                    onChange={clean => setOptions({ clean })}
                  />
                </>
              )}
              <OptionRow
                id="restore-single-transaction"
                label={t('backup.all_or_nothing')}
                hint={t(
                  'backup.uses_a_single_transaction_any_error_rolls_back_the',
                )}
                checked={options.singleTransaction}
                onChange={singleTransaction =>
                  setOptions({ singleTransaction })
                }
              />
            </div>
          )}

          {file && (
            <CommandPreview
              command={preview.command}
              error={preview.error}
              isLoading={preview.isLoading}
            />
          )}

          {confirming && (
            <Problem>
              {t('backup.objects_in_the_file_that_already_exist_in')}{' '}
              <span className="font-mono">{database}</span>{' '}
              {t(
                'backup.will_be_dropped_before_being_recreated_this_cannot_be',
              )}
            </Problem>
          )}
        </form>

        <DialogFooter>
          <Button
            variant="ghost"
            size="sm"
            onClick={confirming ? cancelConfirm : close}
          >
            {confirming ? t('backup.back') : t('backup.cancel')}
          </Button>
          <Button
            size="sm"
            variant={confirming ? 'destructive' : 'default'}
            disabled={!canStart}
            onClick={() => void submit()}
          >
            {isStarting && <Spinner className="size-3" />}
            {confirming ? t('backup.drop_and_restore') : t('backup.restore')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Problem({ children }: { children: ReactNode }) {
  useLocale();
  return (
    <p
      role="alert"
      className="rounded-sm bg-danger-soft px-2.5 py-2 text-small break-words text-danger"
    >
      {children}
    </p>
  );
}

/** O que há no `.dump`: origem e contagens */
function SummaryView({ summary }: { summary: ArchiveSummary }) {
  useLocale();
  const origin = [
    summary.database && t('backup.from', { arg0: summary.database }),
    summary.serverVersion &&
      t('backup.server', { arg0: summary.serverVersion.split(' ')[0] }),
    summary.pgDumpVersion && `pg_dump ${summary.pgDumpVersion}`,
  ].filter(Boolean);
  const counts = [
    plural(summary.schemaCount, 'schema', 'schemas'),
    plural(summary.tableCount, t('backup.table'), t('backup.tables')),
    summary.viewCount > 0 && plural(summary.viewCount, 'view', 'views'),
    summary.hasData ? t('backup.with_data') : t('backup.structure_only_2'),
  ].filter(Boolean);
  const more = summary.schemaCount - summary.schemas.length;

  return (
    <div className="flex flex-col gap-1 text-small text-fg-muted">
      <p>
        <span className="text-fg">{counts.join(' · ')}</span>
        {origin.length > 0 && ` — ${origin.join(', ')}`}
      </p>
      {summary.schemas.length > 0 && (
        <p className="truncate font-mono" title={summary.schemas.join(', ')}>
          {summary.schemas.join(', ')}
          {more > 0 && t('backup.and_more', { arg0: more })}
        </p>
      )}
    </div>
  );
}
