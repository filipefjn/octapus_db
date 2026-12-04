import { localizedNotice } from '@/i18n/notification';
import { getLocale as currentLocale } from '@/i18n/locale';
import { t, useLocale } from '@/i18n';
import { useCallback } from 'react';
import toast from 'react-hot-toast';
import { useSettings, useUpdateSettings } from '@/queries/use-settings';
import { isPrerelease } from '@/lib/update-schedule';
import { useAssistantStore } from '@/stores/assistant-store';
import { useUpdateStore } from '@/stores/update-store';

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : String(error);

/** "hoje às 14:32" ou "12/10 às 09:05" */
const formatCheckedAt = (timestamp: number) => {
  const date = new Date(timestamp);
  const time = date.toLocaleTimeString(currentLocale(), {
    hour: '2-digit',
    minute: '2-digit',
  });
  const isToday = date.toDateString() === new Date().toDateString();
  if (isToday) return t('settings.today_at', { arg0: time });
  const day = date.toLocaleDateString(currentLocale(), {
    day: '2-digit',
    month: '2-digit',
  });
  return t('settings.at', { arg0: day, arg1: time });
};

export const useUpdatesSection = () => {
  useLocale();
  const { data: settings, isPending } = useSettings();
  const { mutate } = useUpdateSettings();

  const status = useUpdateStore(state => state.status);
  const version = useUpdateStore(state => state.version);
  const progress = useUpdateStore(state => state.progress);
  const lastCheckedAt = useUpdateStore(state => state.lastCheckedAt);
  const checking = useUpdateStore(state => state.checking);
  const check = useUpdateStore(state => state.check);
  const install = useUpdateStore(state => state.install);
  const restart = useUpdateStore(state => state.restart);

  const betaUpdates = settings?.betaUpdates ?? false;

  // Entrar no beta só a partir de um build pre-release (ou em dev): a versão
  // estável não oferece o canal enquanto o assistente depende de convite.
  // Quem já está nele continua vendo a opção, para poder sair.
  const canChooseBeta =
    betaUpdates || isPrerelease(__APP_VERSION__) || import.meta.env.DEV;

  const setBetaUpdates = useCallback(
    (betaUpdates: boolean) => {
      // O assistente sai junto com o canal beta
      if (!betaUpdates) useAssistantStore.getState().closePanel();
      mutate(
        { betaUpdates },
        {
          onError: error =>
            toast.error(localizedNotice(() => errorMessage(error))),
        },
      );
    },
    [mutate],
  );

  // Pedida pela pessoa: o resultado aparece, inclusive a falha.
  const checkNow = useCallback(async () => {
    try {
      const found = await check(betaUpdates);
      if (!found)
        toast.success(
          localizedNotice(() => t('settings.octapus_is_up_to_date')),
        );
    } catch (error) {
      toast.error(
        localizedNotice(() =>
          t('settings.could_not_check_for_updates', {
            arg0: errorMessage(error),
          }),
        ),
      );
    }
  }, [check, betaUpdates]);

  const statusText =
    status === 'available'
      ? t('settings.version_is_available', { arg0: version })
      : status === 'downloading'
        ? t('settings.downloading_version', { arg0: version, arg1: progress })
        : status === 'ready'
          ? t('settings.version_is_installed_restart_to_use_it', {
              arg0: version,
            })
          : lastCheckedAt !== null
            ? t(
                'settings.last_checked_the_app_checks_automatically_every_few_hours',
                { arg0: formatCheckedAt(lastCheckedAt) },
              )
            : t(
                'settings.the_app_checks_automatically_on_startup_and_every_few',
              );

  return {
    betaUpdates,
    canChooseBeta,
    isLoading: isPending,
    setBetaUpdates,
    status,
    statusText,
    checking,
    checkNow,
    install,
    restart,
  };
};
