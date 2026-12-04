import { getLocale as currentLocale } from '@/i18n/locale';
import { t } from '@/i18n';
import type { CatalogDiagnostics } from '@/api/types/catalog.types';
import type { DatabaseType } from '@/api/types/server.types';
import { DB_TYPE_LABELS } from '@/lib/db-defaults';
import { formatBytes } from '@/lib/format-bytes';
import { formatCount } from '@/lib/format-count';

const ms = (value: number) =>
  value >= 1000
    ? `${(value / 1000).toLocaleString(currentLocale(), { maximumFractionDigits: 2 })} s`
    : `${Math.round(value)} ms`;

const when = (epochMs: number) => new Date(epochMs).toISOString();

const plural = (count: number, one: string, many: string) =>
  `${formatCount(count)} ${count === 1 ? one : many}`;

/**
 * Texto do "Copiar diagnóstico": o que ajuda a entender um catálogo lento ou
 * estranho, pronto para colar numa issue. Só contagens, tempos e a versão do
 * banco — o backend já não manda nomes de schema, tabela, host nem usuário, e
 * o nome do database fica de fora aqui.
 */
export function formatCatalogDiagnostics(
  diagnostics: CatalogDiagnostics,
  dbType: DatabaseType,
): string {
  const { status, lastSync, drift } = diagnostics;
  const { stats } = status;

  const state = status.error
    ? t('shared.error', {
        arg0: status.errorLocalizedMessages?.[currentLocale()] ?? status.error,
      })
    : status.syncing
      ? t('shared.syncing')
      : t('shared.ready');

  const lines = [
    t('shared.octapus_catalog_diagnostics', { arg0: diagnostics.appVersion }),
    t('shared.database', {
      arg0: DB_TYPE_LABELS[dbType],
      arg1: status.serverVersion ? ` (${status.serverVersion})` : '',
    }),
    t('shared.state', {
      arg0: state,
      arg1: status.fromDisk
        ? t('shared.loaded_from_disk_not_yet_revalidated')
        : '',
    }),
    t('shared.last_revalidation', {
      arg0: status.fetchedAt ? when(status.fetchedAt) : t('shared.never'),
    }),
    t('shared.schemas_loaded_stale_pending', {
      arg0: formatCount(stats.schemas),
      arg1: formatCount(stats.loaded),
      arg2: formatCount(stats.stale),
      arg3: formatCount(stats.unloaded),
    }),
    t('shared.structures_distinct_names_relations_memory', {
      arg0: formatCount(stats.shapes),
      arg1: formatCount(stats.distinctNames),
      arg2: formatCount(stats.relations),
      arg3: formatBytes(stats.approxHeapBytes),
    }),
  ];

  if (lastSync) {
    const strategy =
      lastSync.strategy === 'shapeFirst'
        ? t('shared.by_structure_on_server', {
            arg0: formatCount(lastSync.shapes ?? 0),
          })
        : t('shared.bulk');
    lines.push(
      t('shared.last_sync_schemas_read_copied_from_shared_structure_layer', {
        arg0: when(lastSync.at),
        arg1: strategy,
        arg2: formatCount(lastSync.fetched),
        arg3: formatCount(lastSync.shared),
        arg4: ms(lastSync.layer0Ms),
        arg5: ms(lastSync.totalMs),
        arg6: formatCount(lastSync.added),
        arg7: formatCount(lastSync.removed),
        arg8: formatCount(lastSync.changed),
      }),
    );
  } else {
    lines.push(t('shared.last_sync_none_this_session'));
  }

  lines.push(
    drift.dominantTables === null
      ? t('shared.drift_no_repeated_structure')
      : t(
          'shared.drift_main_structure_with_relations_across_schemas_across_schemas',
          {
            arg0: formatCount(drift.dominantTables),
            arg1: formatCount(drift.dominantSchemas),
            arg2: plural(
              drift.divergentGroups,
              t('shared.variant'),
              t('shared.variants'),
            ),
            arg3: formatCount(drift.divergentSchemas),
          },
        ),
  );

  return lines.join('\n');
}
