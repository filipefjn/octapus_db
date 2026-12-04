import { nativeMessage } from '@/i18n/native-messages';
import { t, useLocale, formatDuration } from '@/i18n';
import {
  Alert02Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { formatBytes } from '@/lib/format-bytes';
import { cn } from '@/lib/utils';
import type {
  BackupJobKind,
  BackupJobStatus,
} from '@/stores/backup-jobs-store';
import { useBackupJobCard } from './use-backup-job-card';

/** `4 s`, `1 min 12 s` */
const formatElapsed = formatDuration;

const TITLES: Record<BackupJobKind, Record<BackupJobStatus, string>> = {
  backup: {
    get running() {
      return t('backup.backing_up');
    },
    get done() {
      return t('backup.backup_complete');
    },
    get error() {
      return t('backup.backup_failed');
    },
    get cancelled() {
      return t('backup.backup_canceled');
    },
  },
  restore: {
    get running() {
      return t('backup.restoring');
    },
    get done() {
      return t('backup.restore_complete');
    },
    get error() {
      return t('backup.restore_failed');
    },
    get cancelled() {
      return t('backup.restore_canceled');
    },
  },
};

/** O card de um backup ou restauração no canto da tela (um toast em vidro) */
export function BackupJobCard({ jobId }: { jobId: string }) {
  useLocale();
  const {
    job,
    elapsedMs,
    lastLine,
    showLog,
    toggleLog,
    isCancelling,
    cancelJob,
    reveal,
    close,
  } = useBackupJobCard(jobId);
  const logRef = useRef<HTMLPreElement>(null);

  // O log aberto acompanha o fim, como um terminal
  const logLength = job?.log.length ?? 0;
  useEffect(() => {
    const pre = logRef.current;
    if (pre) pre.scrollTop = pre.scrollHeight;
  }, [logLength, showLog]);

  if (!job) return null;

  const fileName = job.path.split(/[\\/]/).at(-1) ?? job.path;
  const restore = job.kind === 'restore';
  const warned = job.status === 'done' && job.warnings.length > 0;
  const title =
    TITLES[job.kind][job.status] + (warned ? t('backup.with_warnings') : '');

  return (
    <div className="glass flex w-80 flex-col gap-2.5 rounded-lg p-4 text-fg">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 shrink-0">
          {job.status === 'running' && (
            <Spinner className="size-4 text-fg-muted" />
          )}
          {job.status === 'done' && (
            <HugeiconsIcon
              icon={warned ? Alert02Icon : CheckmarkCircle02Icon}
              className={cn('size-4', warned ? 'text-warning' : 'text-success')}
            />
          )}
          {job.status === 'error' && (
            <HugeiconsIcon icon={Alert02Icon} className="size-4 text-danger" />
          )}
          {job.status === 'cancelled' && (
            <HugeiconsIcon
              icon={Cancel01Icon}
              className="size-4 text-fg-muted"
            />
          )}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="text-body font-medium">{title}</p>
          <p
            className="truncate font-mono text-small text-fg-muted"
            title={job.label}
          >
            {job.label}
          </p>
          <p className="text-small text-fg-muted">
            {job.status === 'done' && restore
              ? t('backup.in', { arg0: formatElapsed(elapsedMs) })
              : job.status === 'done' && job.sizeBytes !== null
                ? t('backup.in_2', {
                    arg0: fileName,
                    arg1: formatBytes(job.sizeBytes),
                    arg2: formatElapsed(elapsedMs),
                  })
                : job.status === 'running'
                  ? formatElapsed(elapsedMs)
                  : null}
          </p>
        </div>
      </div>

      {job.status === 'running' && lastLine && !showLog && (
        <p
          className="truncate font-mono text-small text-fg-muted"
          title={lastLine}
        >
          {lastLine}
        </p>
      )}
      {job.status === 'error' && job.error && (
        <p className="max-h-24 overflow-auto text-small break-words whitespace-pre-wrap text-danger scrollbar-thin">
          {nativeMessage(job.error)}
        </p>
      )}

      {warned && (
        <div className="flex flex-col gap-1">
          <p className="text-small text-fg-muted">
            {job.warnings.length === 1
              ? t('backup.1_error_was_skipped')
              : t('backup.errors_were_skipped', { arg0: job.warnings.length })}
          </p>
          <pre className="max-h-24 overflow-auto rounded-sm border border-line bg-field px-2 py-1.5 font-mono text-small whitespace-pre-wrap break-words text-fg-muted scrollbar-thin">
            {job.warnings.join('\n')}
          </pre>
        </div>
      )}

      {showLog && (
        <pre
          ref={logRef}
          className={cn(
            'max-h-40 overflow-auto rounded-sm border border-line bg-field px-2 py-1.5 font-mono text-small whitespace-pre-wrap break-all text-fg-muted scrollbar-thin',
          )}
        >
          {job.log.length ? job.log.join('\n') : t('backup.no_messages_yet')}
        </pre>
      )}

      <div className="flex justify-end gap-1.5">
        <Button variant="ghost" size="xs" onClick={toggleLog}>
          {showLog ? t('backup.hide_log') : t('backup.view_log')}
        </Button>
        {job.status === 'running' ? (
          <Button
            variant="outline"
            size="xs"
            disabled={isCancelling}
            onClick={cancelJob}
          >
            {t('backup.cancel')}
          </Button>
        ) : (
          <>
            {job.status === 'done' && !restore && (
              <Button variant="outline" size="xs" onClick={reveal}>
                {t('backup.show_in_folder')}
              </Button>
            )}
            <Button variant="ghost" size="xs" onClick={close}>
              {t('backup.close')}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
