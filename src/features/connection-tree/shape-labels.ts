import { t } from '@/i18n';
import type { SchemaDrift, ShapeGroup } from '@/api/types/catalog.types';
import { formatCount } from '@/lib/format-count';

/** Quantos nomes de relação o `title` de uma variação lista */
const NAMES_IN_TITLE = 10;

const plural = (count: number, one: string, many: string) =>
  `${formatCount(count)} ${count === 1 ? one : many}`;

/** `−3`, `+1` ou `−3 +1` (sinal de menos de verdade, não hífen) */
function diffLabel(missing: number, extra: number): string {
  return [missing > 0 && `−${missing}`, extra > 0 && `+${extra}`]
    .filter(Boolean)
    .join(' ');
}

function listNames(names: string[]): string {
  const shown = names.slice(0, NAMES_IN_TITLE).join(', ');
  const rest = names.length - NAMES_IN_TITLE;
  return rest > 0
    ? t('connection-tree.and_more', { arg0: shown, arg1: formatCount(rest) })
    : shown;
}

/** Aviso na linha de um schema fora do formato principal */
export function driftBadge(
  drift: SchemaDrift | null,
): { label: string; title: string } | undefined {
  if (!drift || (drift.missing === 0 && drift.extra === 0)) return undefined;
  const parts = [
    drift.missing > 0 &&
      t('connection-tree.missing', {
        arg0: plural(
          drift.missing,
          t('connection-tree.table'),
          t('connection-tree.tables_2'),
        ),
      }),
    drift.extra > 0 &&
      t('connection-tree.extra', {
        arg0: plural(
          drift.extra,
          t('connection-tree.table'),
          t('connection-tree.tables_2'),
        ),
      }),
  ].filter(Boolean);
  return {
    label: diffLabel(drift.missing, drift.extra),
    title: t('connection-tree.differs_from_the_main_structure', {
      arg0: parts.join(t('connection-tree.and')),
    }),
  };
}

/**
 * Rótulo, contagem e aviso de um grupo da árvore agrupada por formato. Nomes
 * curtos de propósito: a sidebar é estreita e a contagem de schemas não pode
 * sumir; o detalhe (quantas tabelas, quais faltam) vai no `title` do aviso.
 */
export function shapeGroupRow(group: ShapeGroup): {
  name: string;
  subLabel: string;
  badge?: { label: string; title: string };
} {
  const subLabel = formatCount(group.schemas);
  switch (group.role) {
    case 'dominant':
      return { name: t('connection-tree.main_structure'), subLabel };
    case 'variant': {
      const lines = [
        t('connection-tree.variant_with', {
          arg0: plural(
            group.tables ?? 0,
            t('connection-tree.table'),
            t('connection-tree.tables_2'),
          ),
        }),
        group.missing.length > 0 &&
          t('connection-tree.missing_2', { arg0: listNames(group.missing) }),
        group.extra.length > 0 &&
          t('connection-tree.extra_2', { arg0: listNames(group.extra) }),
      ].filter(Boolean);
      return {
        name: t('connection-tree.variant'),
        subLabel,
        badge: {
          label: diffLabel(group.missing.length, group.extra.length),
          title: lines.join('\n'),
        },
      };
    }
    case 'other':
      return { name: t('connection-tree.other_schemas'), subLabel };
  }
}
