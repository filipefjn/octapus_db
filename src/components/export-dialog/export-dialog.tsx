import { t, useLocale } from '@/i18n';
import { memo } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SimpleDialog } from '@/components/ui/simple-dialog';
import { Spinner } from '@/components/ui/spinner';
import { Switch } from '@/components/ui/switch';
import type { ExportDialogProps, ExportFormat } from './export-dialog.types';
import { DELIMITERS, useExportDialog } from './use-export-dialog';

/**
 * Exportação do resultado da grade. Quando a grade já tem todas as linhas, a
 * serialização é feita direto no front; quando só tem uma página, o resultado
 * inteiro é buscado no banco antes de gravar o arquivo.
 */
export const ExportDialog = memo((props: ExportDialogProps) => {
  useLocale();
  const { open, onOpenChange } = props;
  const {
    format,
    setFormat,
    formats,
    delimiter,
    setDelimiter,
    includeHeader,
    setIncludeHeader,
    defaultColumnNames,
    useDefaults,
    setUseDefaults,
    hasSelection,
    selectedCount,
    onlySelected,
    setOnlySelected,
    summary,
    copyBlockedReason,
    isExporting,
    isCopying,
    isBusy,
    exportNow,
    copyNow,
  } = useExportDialog(props);

  return (
    <SimpleDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t('export-dialog.export_results')}
      description={summary}
      footer={
        <>
          <Button
            variant="outline"
            size="sm"
            disabled={isBusy}
            onClick={() => onOpenChange(false)}
          >
            {t('export-dialog.cancel')}
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={isBusy || copyBlockedReason != null}
            title={copyBlockedReason ?? undefined}
            onClick={copyNow}
          >
            {isCopying && <Spinner className="h-3 w-3" />}
            {isCopying ? t('export-dialog.copying') : t('export-dialog.copy')}
          </Button>
          <Button size="sm" disabled={isBusy} onClick={exportNow}>
            {isExporting && <Spinner className="h-3 w-3" />}
            {isExporting
              ? t('export-dialog.exporting')
              : t('export-dialog.export')}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        {hasSelection && (
          <div className="flex items-center justify-between">
            <Label htmlFor="export-only-selected">
              {t('export-dialog.only_selected_rows', { arg0: selectedCount })}
            </Label>
            <Switch
              id="export-only-selected"
              checked={onlySelected}
              onCheckedChange={setOnlySelected}
            />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <Label htmlFor="export-format">{t('export-dialog.format')}</Label>
          <Select
            value={format}
            onValueChange={value => setFormat(value as ExportFormat)}
          >
            <SelectTrigger id="export-format" size="sm" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {formats.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {format === 'sql' && defaultColumnNames.length > 0 && (
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <Label htmlFor="export-sql-defaults">
                {t('export-dialog.use_default_for_database_generated_columns')}
              </Label>
              <span className="text-small text-fg-muted">
                {defaultColumnNames.join(', ')}{' '}
                {t(
                  'export-dialog.are_omitted_from_insert_statements_so_the_database_generates',
                )}
              </span>
            </div>
            <Switch
              id="export-sql-defaults"
              checked={useDefaults}
              onCheckedChange={setUseDefaults}
            />
          </div>
        )}

        {format === 'csv' && (
          <>
            <div className="flex flex-col gap-2">
              <Label htmlFor="export-delimiter">
                {t('export-dialog.delimiter')}
              </Label>
              <Select value={delimiter} onValueChange={setDelimiter}>
                <SelectTrigger
                  id="export-delimiter"
                  size="sm"
                  className="w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DELIMITERS.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="export-header">
                {t('export-dialog.include_header')}
              </Label>
              <Switch
                id="export-header"
                checked={includeHeader}
                onCheckedChange={setIncludeHeader}
              />
            </div>
          </>
        )}
      </div>
    </SimpleDialog>
  );
});

ExportDialog.displayName = 'ExportDialog';
