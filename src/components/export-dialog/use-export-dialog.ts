import { localizedNotice } from '@/i18n/notification';
import { useLocalizedMemo } from '@/i18n/use-localized-memo';
import { t, useLocale } from '@/i18n';
import { writeText } from '@tauri-apps/plugin-clipboard-manager';
import { save } from '@tauri-apps/plugin-dialog';
import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { useWriteExportFile } from '@/queries/use-write-export-file';
import type { ExportDialogProps, ExportFormat } from './export-dialog.types';
import { EXTENSIONS, quoteIdent, serializeRows } from './serialize';

const FORMATS: { value: ExportFormat; label: string }[] = [
  { value: 'csv', label: 'CSV' },
  { value: 'json', label: 'JSON' },
  { value: 'sql', label: 'SQL (INSERT)' },
];

export const DELIMITERS = [
  {
    value: ',',
    get label() {
      return t('export-dialog.comma');
    },
  },
  {
    value: ';',
    get label() {
      return t('export-dialog.semicolon');
    },
  },
  {
    value: '\t',
    get label() {
      return t('export-dialog.tab');
    },
  },
];

/** Acima disso a área de transferência deixa de ser um destino razoável */
const CLIPBOARD_ROW_LIMIT = 5000;

export const useExportDialog = ({
  columns,
  rows,
  selectedRows,
  hasMore,
  totalCount,
  fileName,
  editableInfo,
  defaultColumns,
  onFetchAllRows,
  onOpenChange,
}: ExportDialogProps) => {
  useLocale();
  const [format, setFormat] = useState<ExportFormat>('csv');
  const [delimiter, setDelimiter] = useState(DELIMITERS[0].value);
  const [includeHeader, setIncludeHeader] = useState(true);
  const [onlySelectedPref, setOnlySelectedPref] = useState(true);
  const [useDefaultsPref, setUseDefaults] = useState(false);
  const [busy, setBusy] = useState<'export' | 'copy' | null>(null);
  const writeFile = useWriteExportFile();

  // Sem tabela conhecida não há INSERT que faça sentido (query livre, Redis).
  const sqlTable = useLocalizedMemo(() => {
    if (!editableInfo) return null;
    const { schema, table } = editableInfo;
    return schema
      ? `${quoteIdent(schema)}.${quoteIdent(table)}`
      : quoteIdent(table);
  }, [editableInfo]);

  // Das colunas exportadas, as que têm valor padrão — sem nenhuma, a opção de
  // deixá-las para o banco nem aparece.
  const exportedDefaults = useLocalizedMemo(() => {
    if (!defaultColumns?.size) return null;
    const names = columns
      .map(column => column.name)
      .filter(name => defaultColumns.has(name));
    return names.length > 0 ? new Set(names) : null;
  }, [columns, defaultColumns]);
  const useDefaults = exportedDefaults !== null && useDefaultsPref;

  const formats = useLocalizedMemo(
    () => (sqlTable ? FORMATS : FORMATS.filter(f => f.value !== 'sql')),
    [sqlTable],
  );

  // A preferência do usuário só vale enquanto houver seleção; sem ela o switch
  // some e a exportação volta para o resultado inteiro, sem estado preso.
  const hasSelection = selectedRows.length > 0;
  const onlySelected = hasSelection && onlySelectedPref;

  // Só é possível selecionar o que já está na grade, então exportar a seleção
  // nunca precisa voltar ao banco.
  const willFetchAll = !onlySelected && hasMore && onFetchAllRows != null;

  const sourceRows = onlySelected ? selectedRows : rows;

  // Quantas linhas o arquivo vai ter; null quando o backend não contou o total.
  const rowsToExport = willFetchAll ? totalCount : sourceRows.length;

  const summary = useLocalizedMemo(() => {
    if (onlySelected)
      return t('export-dialog.selected_rows_2', { arg0: selectedRows.length });
    if (!willFetchAll)
      return t('export-dialog.loaded_rows', { arg0: rows.length });
    return totalCount != null
      ? t('export-dialog.rows_fetched_from_the_database_when_exporting', {
          arg0: totalCount,
        })
      : t(
          'export-dialog.entire_result_fetched_from_the_database_when_exporting',
        );
  }, [
    onlySelected,
    selectedRows.length,
    willFetchAll,
    rows.length,
    totalCount,
  ]);

  // Não-nulo = o botão de copiar fica desabilitado, com este texto no title.
  const copyBlockedReason = useLocalizedMemo(() => {
    if (rowsToExport == null) {
      return t('export-dialog.total_row_count_unknown_export_to_a_file');
    }
    if (rowsToExport > CLIPBOARD_ROW_LIMIT) {
      return t(
        'export-dialog.result_is_too_large_for_the_clipboard_maximum_rows',
        { arg0: CLIPBOARD_ROW_LIMIT },
      );
    }
    return null;
  }, [rowsToExport]);

  const buildContents = useCallback(async () => {
    const exportRows = willFetchAll ? await onFetchAllRows!() : sourceRows;
    const contents = serializeRows(columns, exportRows, {
      format,
      delimiter,
      includeHeader,
      sqlTable: sqlTable ?? quoteIdent(fileName),
      sqlDefaultColumns: useDefaults
        ? (exportedDefaults ?? undefined)
        : undefined,
    });

    return { contents, rowCount: exportRows.length };
  }, [
    columns,
    sourceRows,
    format,
    delimiter,
    includeHeader,
    fileName,
    sqlTable,
    useDefaults,
    exportedDefaults,
    willFetchAll,
    onFetchAllRows,
  ]);

  const exportNow = useCallback(async () => {
    const extension = EXTENSIONS[format];
    const path = await save({
      defaultPath: `${fileName}.${extension}`,
      filters: [{ name: format.toUpperCase(), extensions: [extension] }],
    });
    if (!path) return;

    setBusy('export');
    try {
      const { contents, rowCount } = await buildContents();
      await writeFile.mutateAsync({ path, contents });
      toast.success(
        localizedNotice(() =>
          t('export-dialog.rows_exported', { arg0: rowCount }),
        ),
      );
      onOpenChange(false);
    } catch (error) {
      toast.error(
        localizedNotice(() =>
          error instanceof Error ? error.message : String(error),
        ),
      );
    } finally {
      setBusy(null);
    }
  }, [format, fileName, buildContents, writeFile, onOpenChange]);

  const copyNow = useCallback(async () => {
    setBusy('copy');
    try {
      const { contents, rowCount } = await buildContents();
      await writeText(contents);
      toast.success(
        localizedNotice(() =>
          t('export-dialog.rows_copied', { arg0: rowCount }),
        ),
      );
      onOpenChange(false);
    } catch (error) {
      toast.error(
        localizedNotice(() =>
          error instanceof Error ? error.message : String(error),
        ),
      );
    } finally {
      setBusy(null);
    }
  }, [buildContents, onOpenChange]);

  return {
    format,
    setFormat,
    formats,
    delimiter,
    setDelimiter,
    includeHeader,
    setIncludeHeader,
    defaultColumnNames: exportedDefaults ? Array.from(exportedDefaults) : [],
    useDefaults,
    setUseDefaults,
    hasSelection,
    selectedCount: selectedRows.length,
    onlySelected,
    setOnlySelected: setOnlySelectedPref,
    summary,
    copyBlockedReason,
    isExporting: busy === 'export',
    isCopying: busy === 'copy',
    isBusy: busy !== null,
    exportNow,
    copyNow,
  };
};
