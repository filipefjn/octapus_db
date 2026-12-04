import { t, useLocale } from '@/i18n';
import { Tick02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { ErrorDetails } from '@/components/error-details/error-details';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SimpleAlertDialog } from '@/components/ui/simple-alert-dialog';
import { SimpleDialog } from '@/components/ui/simple-dialog';
import { Switch } from '@/components/ui/switch';
import { Spinner } from '@/components/ui/spinner';
import {
  DB_TYPE_ICONS,
  DB_TYPE_LABELS,
  SUPPORTED_DB_TYPES,
} from '@/lib/db-defaults';
import type { SslMode } from '@/api/types/server.types';
import type { ServerFormProps } from './server-form.types';
import { useServerForm } from './use-server-form';
import { NO_GROUP } from '@/features/server-groups/server-groups.types';
import { cn } from '@/lib/utils';

export function ServerForm(props: ServerFormProps) {
  useLocale();
  const SAMPLE_VALUES_HELP = t(
    'server-form.the_assistant_sees_recurring_values_in_text_fields_such',
  );

  const TIMEZONE_HELP = t(
    'server-form.octapus_connections_to_this_server_use_the_selected_session',
  );

  const SCOPE_HELP = t(
    'server-form.comma_separated_patterns_matches_any_text_matches_one_character',
  );

  const { open, onClose } = props;
  const {
    form,
    groups,
    isEditMode,
    disableSave,
    canTest,
    isTesting,
    connectionTest,
    handleTest,
    openRemoveDialog,
    sslOptions,
    sslVerifies,
    canShareSampleValues,
    passwordRemoved,
    setPassword,
    removePassword,
    canSetTimezone,
    timezoneOptions,
    setTimezoneEnabled,
    setField,
    setDbType,
    chooseRootCert,
    setOpenRemoveDialog,
    handleSave,
    handleRemove,
  } = useServerForm(props);

  const isFileBased = form.dbType === 'sqlite';

  return (
    <>
      <SimpleDialog
        open={open}
        onOpenChange={onClose}
        title={
          isEditMode
            ? t('server-form.edit_server')
            : t('server-form.add_server')
        }
        footer={
          <>
            {isEditMode ? (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setOpenRemoveDialog(true)}
              >
                {t('server-form.remove')}
              </Button>
            ) : (
              <Button variant="ghost" size="sm" onClick={onClose}>
                {t('server-form.close')}
              </Button>
            )}
            <Button
              size="sm"
              variant="outline"
              className="ml-auto"
              onClick={() => void handleTest()}
              disabled={!canTest}
            >
              {isTesting && <Spinner className="size-3.5" />}
              {t('server-form.test_connection')}
            </Button>
            <Button
              size="sm"
              variant="default"
              onClick={handleSave}
              disabled={disableSave}
            >
              {t('server-form.save')}
            </Button>
          </>
        }
      >
        {/* O corpo rola: com TLS, escopo e o interruptor do assistente, o
            formulário passa da altura de uma janela pequena, e o resultado do
            teste fica sempre à vista abaixo */}
        <div className="-mx-6 flex max-h-[60vh] flex-col gap-6 overflow-y-auto px-6 py-1 scrollbar-thin">
          {/* Escolha do banco: selecionado em `--active` + anel `--ring`; na
              edição o tipo não muda e os demais ficam apagados. */}
          <div
            role="radiogroup"
            aria-label={t('server-form.database')}
            className="flex gap-2"
          >
            {SUPPORTED_DB_TYPES.map(type => {
              const isSelected = form.dbType === type;

              return (
                <button
                  key={type}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isEditMode && !isSelected}
                  className={cn(
                    'flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-[10px] py-2.5 text-small font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring',
                    isSelected
                      ? 'bg-active text-fg ring-[1.5px] ring-inset ring-ring'
                      : 'text-fg-muted ring-1 ring-inset ring-line hover:bg-hover hover:text-fg',
                    'disabled:cursor-default disabled:opacity-45 disabled:hover:bg-transparent',
                  )}
                  onClick={() => !isEditMode && setDbType(type)}
                >
                  <img src={DB_TYPE_ICONS[type]} alt="" className="size-8" />
                  {DB_TYPE_LABELS[type]}
                </button>
              );
            })}
          </div>

          {/* Foco inicial no nome, como antes de os cartões de banco virarem
              botões: sem isso o diálogo focaria o primeiro cartão. */}
          <Input
            type="text"
            label={t('server-form.server_name')}
            placeholder={t('server-form.type_here')}
            autoFocus
            value={form.name}
            onChange={e => setField('name', e.target.value)}
          />

          {groups.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="server-group">{t('server-form.group')}</Label>
              <Select
                value={form.groupId == null ? NO_GROUP : String(form.groupId)}
                onValueChange={value =>
                  setField('groupId', value === NO_GROUP ? null : Number(value))
                }
              >
                <SelectTrigger id="server-group" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NO_GROUP}>
                    {t('server-form.no_group')}
                  </SelectItem>
                  <SelectSeparator />
                  {groups.map(group => (
                    <SelectItem key={group.id} value={String(group.id)}>
                      {group.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {isFileBased ? (
            /* Banco de arquivo: não há host, porta nem credencial — o caminho
               do .db ocupa o lugar da URI de conexão. */
            <Input
              type="text"
              label={t('server-form.database_file')}
              placeholder={t('server-form.users_you_data_app_db')}
              value={form.connectionUri ?? ''}
              onChange={e => setField('connectionUri', e.target.value || null)}
            />
          ) : (
            <>
              <div className="flex gap-2">
                <Input
                  type="text"
                  label="Host"
                  placeholder={t('server-form.type_here')}
                  className="flex-1"
                  value={form.host}
                  onChange={e => setField('host', e.target.value)}
                />
                <Input
                  type="number"
                  label={t('server-form.port')}
                  placeholder={t('server-form.type_here')}
                  className="w-24"
                  value={form.port || ''}
                  onChange={e => setField('port', Number(e.target.value))}
                />
              </div>

              <div className="flex gap-2">
                <Input
                  type="text"
                  label={t('server-form.user')}
                  placeholder={t('server-form.type_here')}
                  value={form.username}
                  onChange={e => setField('username', e.target.value)}
                />

                <Input
                  type="password"
                  label={t('server-form.password')}
                  placeholder={
                    !isEditMode
                      ? t('server-form.type_here')
                      : passwordRemoved
                        ? t('server-form.no_password')
                        : t('server-form.keep_stored_password')
                  }
                  value={form.password ?? ''}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>

              {isEditMode && (
                <p className="-mt-2 text-small text-fg-muted">
                  {passwordRemoved
                    ? t(
                        'server-form.the_stored_password_will_be_removed_when_you_save',
                      )
                    : t('server-form.leave_empty_to_keep_the_stored_password')}
                  {!passwordRemoved && (
                    <button
                      type="button"
                      className="cursor-pointer rounded-xs underline underline-offset-2 transition-colors outline-none hover:text-fg focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring"
                      onClick={removePassword}
                    >
                      {t('server-form.remove_stored_password')}
                    </button>
                  )}
                </p>
              )}

              <Input
                type="text"
                label={t('server-form.default_database')}
                placeholder={t('server-form.type_here')}
                value={form.defaultDatabase ?? ''}
                onChange={e =>
                  setField('defaultDatabase', e.target.value || null)
                }
              />

              {form.dbType !== 'postgres' && (
                <>
                  <Input
                    type="text"
                    label={t(
                      'server-form.connection_uri_optional_atlas_redis_cloud',
                    )}
                    placeholder={t('server-form.type_here')}
                    value={form.connectionUri ?? ''}
                    onChange={e =>
                      setField('connectionUri', e.target.value || null)
                    }
                  />
                </>
              )}

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="server-ssl-mode">
                  {t('server-form.encryption_ssl_tls')}
                </Label>
                <Select
                  value={form.sslMode ?? 'disable'}
                  onValueChange={value => setField('sslMode', value as SslMode)}
                >
                  <SelectTrigger id="server-ssl-mode" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sslOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-small text-fg-muted">
                  {
                    sslOptions.find(option => option.value === form.sslMode)
                      ?.description
                  }
                </p>
              </div>

              {sslVerifies && (
                <div className="flex items-end gap-2">
                  <Input
                    type="text"
                    label={t('server-form.custom_ca_optional')}
                    placeholder={t('server-form.trusted_system_cas')}
                    className="flex-1"
                    value={form.sslRootCert ?? ''}
                    onChange={e =>
                      setField('sslRootCert', e.target.value || null)
                    }
                  />
                  <Button variant="outline" onClick={chooseRootCert}>
                    {t('server-form.choose')}
                  </Button>
                </div>
              )}

              {/* Escopo: quem tem milhares de tenants e só cuida de alguns */}
              <Input
                type="text"
                label={t('server-form.visible_databases_optional')}
                placeholder="tenant_*, !tenant_teste*"
                helperText={SCOPE_HELP}
                value={form.scopeDatabases ?? ''}
                onChange={e =>
                  setField('scopeDatabases', e.target.value || null)
                }
              />
              {form.dbType === 'postgres' && (
                <Input
                  type="text"
                  label={t('server-form.visible_schemas_optional')}
                  placeholder="public, tenant_00*"
                  helperText={SCOPE_HELP}
                  value={form.scopeSchemas ?? ''}
                  onChange={e =>
                    setField('scopeSchemas', e.target.value || null)
                  }
                />
              )}

              {canSetTimezone && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-0.5">
                      <Label htmlFor="server-timezone-enabled">
                        {t('server-form.display_times_in_another_time_zone')}
                      </Label>
                      <span className="text-small text-fg-muted">
                        {TIMEZONE_HELP}
                      </span>
                    </div>
                    <Switch
                      id="server-timezone-enabled"
                      checked={form.displayTimezone != null}
                      onCheckedChange={setTimezoneEnabled}
                    />
                  </div>
                  {form.displayTimezone != null && (
                    <Select
                      value={form.displayTimezone}
                      onValueChange={value =>
                        setField('displayTimezone', value)
                      }
                    >
                      <SelectTrigger
                        aria-label={t('server-form.time_zone')}
                        className="w-full"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {timezoneOptions.map(option => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              )}

              {canShareSampleValues && (
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <Label htmlFor="server-sample-values">
                      {t('server-form.show_common_values_to_the_assistant')}
                    </Label>
                    <span className="text-small text-fg-muted">
                      {SAMPLE_VALUES_HELP}
                    </span>
                  </div>
                  <Switch
                    id="server-sample-values"
                    checked={form.assistantSampleValues ?? false}
                    onCheckedChange={checked =>
                      setField('assistantSampleValues', checked)
                    }
                  />
                </div>
              )}
            </>
          )}
        </div>

        {connectionTest?.status === 'ok' && (
          <p
            role="status"
            className="mt-4 flex items-center gap-1.5 text-body text-success"
          >
            <HugeiconsIcon icon={Tick02Icon} className="size-4" />
            {t('server-form.connection_successful')}
          </p>
        )}
        {connectionTest?.status === 'failed' && (
          <ErrorDetails details={connectionTest.details} className="mt-4" />
        )}
      </SimpleDialog>

      <SimpleAlertDialog
        open={openRemoveDialog}
        onOpenChange={setOpenRemoveDialog}
        title={t('server-form.confirm_removal')}
        description={t(
          'server-form.are_you_sure_you_want_to_remove_this_server',
        )}
        onAccept={handleRemove}
      />
    </>
  );
}
