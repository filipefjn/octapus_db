import { t, useLocale } from '@/i18n';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Switch } from '@/components/ui/switch';
import { SettingRow } from '../setting-row';
import { useUpdatesSection } from './use-updates-section';

export function UpdatesSection() {
  useLocale();
  const {
    betaUpdates,
    canChooseBeta,
    isLoading,
    setBetaUpdates,
    status,
    statusText,
    checking,
    checkNow,
    install,
    restart,
  } = useUpdatesSection();

  return (
    <>
      {canChooseBeta && (
        <SettingRow
          htmlFor="settings-beta-updates"
          label={t('settings.receive_beta_versions')}
          description={t(
            'settings.also_receive_prereleases_with_new_features_before_the_stable',
          )}
        >
          <Switch
            id="settings-beta-updates"
            checked={betaUpdates}
            disabled={isLoading}
            onCheckedChange={setBetaUpdates}
          />
        </SettingRow>
      )}
      <SettingRow label={t('settings.new_version')} description={statusText}>
        {status === 'available' ? (
          <Button onClick={install}>{t('settings.update_now')}</Button>
        ) : status === 'ready' ? (
          <Button onClick={restart}>{t('settings.restart')}</Button>
        ) : (
          <Button
            variant="outline"
            disabled={checking || isLoading || status === 'downloading'}
            onClick={checkNow}
          >
            {checking && <Spinner className="size-3.5" />}
            {t('settings.check_now')}
          </Button>
        )}
      </SettingRow>
      <SettingRow label={t('settings.installed_version')}>
        <span className="font-mono text-small text-fg-muted">
          v{__APP_VERSION__}
        </span>
      </SettingRow>
    </>
  );
}
