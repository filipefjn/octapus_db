import { t, useLocale } from '@/i18n';
import { Key01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input/input';
import { useLoginForm } from './use-login-form';

/** Entrada com o código de convite do participante (C-14) */
export function LoginForm() {
  useLocale();
  const { inviteCode, setInviteCode, canSubmit, submit, isSubmitting, error } =
    useLoginForm();

  return (
    <div className="flex h-full items-center justify-center p-6">
      <form
        onSubmit={submit}
        className="flex w-full max-w-xs flex-col items-center gap-4 text-center"
      >
        <span className="flex size-11 items-center justify-center rounded-lg bg-hover text-fg-muted shadow-[inset_0_0_0_1px_var(--line-subtle)]">
          <HugeiconsIcon icon={Key01Icon} className="size-[22px]" />
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-title font-semibold text-fg">
            {t('assistant.sign_in_to_the_assistant')}
          </p>
          <p className="text-body text-fg-muted">
            {t('assistant.use_the_invitation_code_you_received_it_is_stored')}
          </p>
        </div>
        <Input
          aria-label={t('assistant.invitation_code')}
          placeholder={t('assistant.invitation_code')}
          value={inviteCode}
          onChange={event => setInviteCode(event.target.value)}
          error={!!error}
          helperText={error ?? undefined}
          autoFocus
          autoComplete="off"
          spellCheck={false}
          inputClassName="font-mono"
        />
        <Button type="submit" className="w-full" disabled={!canSubmit}>
          {isSubmitting ? t('assistant.signing_in') : t('assistant.sign_in')}
        </Button>
      </form>
    </div>
  );
}
