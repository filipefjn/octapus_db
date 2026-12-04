import { t, useLocale } from '@/i18n';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { useUpdateNotifier } from './use-update-notifier';

/** Id fixo: o mesmo toast é reaproveitado ao longo de todo o fluxo. */
const TOAST_ID = 'app-update';

export function UpdateNotifier() {
  useLocale();
  const { visible, status, version, progress, install, restart, dismiss } =
    useUpdateNotifier();

  useEffect(() => {
    if (!visible) {
      toast.dismiss(TOAST_ID);
      return;
    }

    toast.custom(
      () => (
        <div className="glass flex min-w-72 flex-col gap-3 rounded-lg p-4 text-fg">
          {status === 'available' && (
            <>
              <div>
                <p className="text-body font-medium">
                  {t('update-notifier.update_available')}
                </p>
                <p className="text-small text-fg-muted">
                  {t('update-notifier.version')} {version}
                </p>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={dismiss}>
                  {t('update-notifier.later')}
                </Button>
                <Button onClick={install}>
                  {t('update-notifier.update_now')}
                </Button>
              </div>
            </>
          )}

          {status === 'downloading' && (
            <>
              <p className="text-body font-medium">
                {t('update-notifier.downloading_update')}
              </p>
              <div className="h-1 overflow-hidden rounded-full bg-hover">
                <div
                  className="h-full rounded-full bg-info transition-[width] duration-180"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-small text-fg-muted">{progress}%</p>
            </>
          )}

          {status === 'ready' && (
            <>
              <div>
                <p className="text-body font-medium">
                  {t('update-notifier.update_installed')}
                </p>
                <p className="text-small text-fg-muted">
                  {t('update-notifier.restart_to_use_version')} {version}.
                </p>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={dismiss}>
                  {t('update-notifier.later')}
                </Button>
                <Button onClick={restart}>
                  {t('update-notifier.restart')}
                </Button>
              </div>
            </>
          )}
        </div>
      ),
      { id: TOAST_ID, duration: Infinity, position: 'bottom-right' },
    );
  }, [visible, status, version, progress, install, restart, dismiss]);

  return null;
}
