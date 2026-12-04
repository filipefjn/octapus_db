import { t, useLocale } from '@/i18n';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import {
  missingPgTools,
  pgToolsInstallHint,
  pgToolsSourceLabel,
} from '@/lib/pg-tools';
import { SettingRow } from '../setting-row';
import { usePgToolsSection } from './use-pg-tools-section';

export function PgToolsSection() {
  useLocale();
  const {
    configuredDir,
    selected,
    others,
    configuredError,
    isDetecting,
    detectError,
    isSaving,
    chooseDir,
    resetToAutomatic,
    setDir,
    redetect,
  } = usePgToolsSection();

  const missing = selected ? missingPgTools(selected) : [];

  return (
    <>
      <SettingRow
        label={t('settings.tools_folder')}
        description={
          configuredDir ? (
            <span className="font-mono break-all">{configuredDir}</span>
          ) : (
            t(
              'settings.automatic_detection_path_and_common_installation_locations_homebrew_postgres',
            )
          )
        }
      >
        <div className="flex items-center gap-1.5">
          {configuredDir && (
            <Button
              variant="ghost"
              disabled={isSaving}
              onClick={resetToAutomatic}
            >
              {t('settings.automatic')}
            </Button>
          )}
          <Button variant="outline" disabled={isSaving} onClick={chooseDir}>
            {t('settings.choose')}
          </Button>
        </div>
      </SettingRow>

      <SettingRow
        label={t('settings.in_use')}
        description={
          isDetecting && !selected && !configuredError ? (
            t('settings.looking_for_pg_dump')
          ) : detectError ? (
            <span className="text-danger">{String(detectError)}</span>
          ) : configuredError ? (
            <span className="text-danger">{configuredError}</span>
          ) : selected ? (
            <span className="flex flex-col gap-1">
              <span>
                <span className="text-fg">pg_dump {selected.version}</span> ·{' '}
                {pgToolsSourceLabel(selected.source)}
              </span>
              <span className="font-mono break-all">{selected.dir}</span>
              {missing.length > 0 && (
                <span className="text-warning">
                  {t('settings.missing')} {missing.join(t('settings.and'))}{' '}
                  {t('settings.in_this_folder_restoring')}
                  {missing.includes('pg_restore')
                    ? t('settings.dump_files')
                    : t('settings.sql_scripts')}{' '}
                  {t('settings.will_not_work')}
                </span>
              )}
            </span>
          ) : (
            <span className="text-danger">
              {t('settings.no_pg_dump_found')} {pgToolsInstallHint()}
            </span>
          )
        }
      >
        <Button variant="ghost" disabled={isDetecting} onClick={redetect}>
          {isDetecting && <Spinner className="size-3.5" />}
          {t('settings.detect_again')}
        </Button>
      </SettingRow>

      {others.length > 0 && (
        <SettingRow
          label={t('settings.other_installations')}
          description={t(
            'settings.backups_require_pg_dump_to_be_the_same_version',
          )}
        >
          <ul className="flex flex-col items-end gap-1">
            {others.map(install => (
              <li
                key={install.dir}
                className="flex items-center gap-2 text-small text-fg-muted"
              >
                <span title={install.dir}>pg_dump {install.version}</span>
                <Button
                  size="xs"
                  variant="ghost"
                  disabled={isSaving}
                  onClick={() => setDir(install.dir)}
                >
                  {t('settings.use')}
                </Button>
              </li>
            ))}
          </ul>
        </SettingRow>
      )}
    </>
  );
}
