import { t, useLocale } from '@/i18n';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { SettingRow } from '../setting-row';
import { useAssistantSection } from './use-assistant-section';

export function AssistantSection() {
  useLocale();
  const {
    autoExecute,
    isLoading,
    setAutoExecute,
    configured,
    loggedIn,
    participantLabel,
    signOut,
    isSigningOut,
  } = useAssistantSection();

  return (
    <>
      <SettingRow
        htmlFor="settings-assistant-auto-execute"
        label={t('settings.run_queries_automatically')}
        description={t(
          'settings.the_assistant_automatically_runs_its_generated_read_only_query',
        )}
      >
        <Switch
          id="settings-assistant-auto-execute"
          checked={autoExecute}
          disabled={isLoading}
          onCheckedChange={setAutoExecute}
        />
      </SettingRow>
      <SettingRow
        label={t('settings.participant')}
        description={
          !configured
            ? t(
                'settings.this_version_of_octapus_does_not_include_the_assistant',
              )
            : loggedIn
              ? t(
                  'settings.signing_out_removes_the_credentials_stored_on_this_machine',
                )
              : t('settings.sign_in_with_your_invitation_code_in_the_assistant')
        }
      >
        {loggedIn ? (
          <div className="flex items-center gap-3">
            {participantLabel && (
              <span className="font-mono text-small text-fg-muted">
                {participantLabel}
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={signOut}
              disabled={isSigningOut}
            >
              {t('settings.sign_out')}
            </Button>
          </div>
        ) : (
          <span className="text-small text-fg-subtle">
            {t('settings.not_signed_in')}
          </span>
        )}
      </SettingRow>
    </>
  );
}
