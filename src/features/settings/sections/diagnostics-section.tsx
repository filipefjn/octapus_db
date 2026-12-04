import { t, useLocale } from '@/i18n';
import { Button } from '@/components/ui/button';
import { SettingRow } from '../setting-row';
import { useDiagnosticsSection } from './use-diagnostics-section';

export function DiagnosticsSection() {
  useLocale();
  const { openLogs, isOpening, reloadInterface } = useDiagnosticsSection();

  return (
    <>
      <SettingRow
        label={t('settings.app_log')}
        description={t(
          'settings.connections_catalog_synchronization_backups_and_errors_for_attaching_to',
        )}
      >
        <Button variant="outline" disabled={isOpening} onClick={openLogs}>
          {t('settings.open_folder')}
        </Button>
      </SettingRow>
      <SettingRow
        label={t('settings.reload_interface')}
        description={t(
          'settings.if_the_interface_stops_responding_reload_the_window_without',
        )}
      >
        <Button variant="outline" onClick={reloadInterface}>
          {t('settings.reload')}
        </Button>
      </SettingRow>
    </>
  );
}
