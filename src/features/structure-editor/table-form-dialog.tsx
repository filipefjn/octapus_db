import { t, useLocale } from '@/i18n';
import { Add01Icon, Delete02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input/input';
import { SqlPreview } from './sql-preview';
import type { DialogOf } from './structure-editor.types';
import { TypeDatalist } from './type-datalist';
import { typeListId } from './type-suggestions';
import { useTableFormDialog } from './use-table-form-dialog';

const GRID =
  'grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_2.5rem_2.5rem_1.75rem] items-center gap-2';

interface TableFormDialogProps {
  open: boolean;
  dialog: DialogOf<'createTable'>;
}

/** Criar tabela: nome, colunas (tipo, default, nulo, chave) e o SQL */
export function TableFormDialog({ open, dialog }: TableFormDialogProps) {
  useLocale();
  const {
    name,
    setName,
    columns,
    updateColumn,
    addColumn,
    removeColumn,
    preview,
    canApply,
    isApplying,
    submit,
    close,
  } = useTableFormDialog(dialog);
  const { target } = dialog;

  return (
    <Dialog open={open} onOpenChange={next => !next && close()}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t('structure-editor.new_table')}</DialogTitle>
          <DialogDescription>
            {t('structure-editor.in')}{' '}
            <span className="font-mono text-fg">
              {target.schema ?? target.database}
            </span>
            {target.schema && (
              <>
                {' '}
                · <span className="font-mono">{target.database}</span>
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <form
          className="flex min-w-0 flex-col gap-5"
          onSubmit={event => {
            event.preventDefault();
            void submit();
          }}
        >
          <Input
            label={t('structure-editor.table_name')}
            placeholder={t('structure-editor.orders')}
            autoFocus
            value={name}
            onChange={event => setName(event.target.value)}
          />

          <div className="flex min-w-0 flex-col gap-2">
            <div
              className={`${GRID} font-display text-section font-semibold text-fg-subtle`}
            >
              <span>{t('structure-editor.column')}</span>
              <span>{t('structure-editor.type')}</span>
              <span>{t('structure-editor.default')}</span>
              <span className="text-center">
                {t('structure-editor.nullable_2')}
              </span>
              <span className="text-center">PK</span>
              <span />
            </div>

            <div className="flex max-h-64 flex-col gap-2 overflow-y-auto scrollbar-thin">
              {columns.map((column, index) => (
                <div key={column.key} className={GRID}>
                  <Input
                    size="sm"
                    aria-label={t('structure-editor.column_name', {
                      arg0: index + 1,
                    })}
                    placeholder={t('structure-editor.name_2')}
                    inputClassName="font-mono"
                    value={column.name}
                    onChange={event =>
                      updateColumn(column.key, { name: event.target.value })
                    }
                  />
                  <Input
                    size="sm"
                    aria-label={t('structure-editor.column_type', {
                      arg0: index + 1,
                    })}
                    placeholder={t('structure-editor.type_2')}
                    list={typeListId(target.dbType)}
                    inputClassName="font-mono"
                    value={column.dataType}
                    onChange={event =>
                      updateColumn(column.key, { dataType: event.target.value })
                    }
                  />
                  <Input
                    size="sm"
                    aria-label={t('structure-editor.column_default', {
                      arg0: index + 1,
                    })}
                    placeholder={t('structure-editor.no_default')}
                    inputClassName="font-mono"
                    value={column.defaultValue ?? ''}
                    onChange={event =>
                      updateColumn(column.key, {
                        defaultValue: event.target.value || null,
                      })
                    }
                  />
                  <span className="flex justify-center">
                    <Checkbox
                      aria-label={t(
                        'structure-editor.column_allows_null_values',
                        { arg0: index + 1 },
                      )}
                      checked={column.nullable}
                      // Chave primária nunca é nula
                      disabled={column.primaryKey}
                      onCheckedChange={checked =>
                        updateColumn(column.key, { nullable: checked === true })
                      }
                    />
                  </span>
                  <span className="flex justify-center">
                    <Checkbox
                      aria-label={t(
                        'structure-editor.column_is_part_of_the_primary_key',
                        { arg0: index + 1 },
                      )}
                      checked={column.primaryKey}
                      onCheckedChange={checked =>
                        updateColumn(column.key, {
                          primaryKey: checked === true,
                          ...(checked === true && { nullable: false }),
                        })
                      }
                    />
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={t('structure-editor.remove_column', {
                      arg0: index + 1,
                    })}
                    disabled={columns.length === 1}
                    onClick={() => removeColumn(column.key)}
                  >
                    <HugeiconsIcon icon={Delete02Icon} />
                  </Button>
                </div>
              ))}
            </div>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="self-start"
              onClick={addColumn}
            >
              <HugeiconsIcon icon={Add01Icon} />
              {t('structure-editor.add_column')}
            </Button>
          </div>

          <SqlPreview {...preview} />
          <TypeDatalist dbType={target.dbType} />

          {/* Enter em qualquer campo cria a tabela */}
          <button type="submit" hidden />
        </form>

        <DialogFooter>
          <Button variant="ghost" size="sm" onClick={close}>
            {t('structure-editor.cancel')}
          </Button>
          <Button size="sm" disabled={!canApply} onClick={() => void submit()}>
            {isApplying
              ? t('structure-editor.creating')
              : t('structure-editor.create_table')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
