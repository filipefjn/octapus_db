import { t, getLocale } from '@/i18n';
/**
 * O registro de todos os atalhos do app — a fonte única do que cada tecla
 * faz, dos padrões e do que aparece na seção Atalhos das configurações.
 *
 * Atalho novo: uma entrada aqui e, onde a ação acontece, um
 * `useShortcuts({ 'id.da.acao': handler })` (ver `use-shortcuts.ts`). Rótulo
 * de tecla na tela sai de `useShortcutLabel`, nunca escrito à mão.
 *
 * Teclas que não são atalho de verdade ficam de fora: Enter/Esc/Tab dentro dos
 * campos e editores de célula, as setas do SegmentedControl (acessibilidade)
 * e os atalhos nativos de texto (copiar, colar, desfazer num campo).
 */

/**
 * Onde a ação vale — define com quem uma tecla pode conflitar:
 * - `global`: em qualquer lugar do app;
 * - `assistant`: com o foco no painel do assistente;
 * - `table`: na aba de tabela (vale também com o foco na grade);
 * - `grid`, `tree`, `palette`, `editor`: com o foco nesse componente.
 */
export type ShortcutContext =
  | 'global'
  | 'assistant'
  | 'table'
  | 'grid'
  | 'tree'
  | 'palette'
  | 'editor';

export type ShortcutGroup =
  | 'Geral'
  | 'Abas'
  | 'Consultas salvas'
  | 'Assistente'
  | 'Árvore'
  | 'Aba de tabela'
  | 'Grade'
  | 'Paleta de comandos'
  | 'Editor SQL';

export interface ShortcutAction {
  label: string;
  group: ShortcutGroup;
  context: ShortcutContext;
  /** Padrão; `{ mac, other }` quando muda com a plataforma */
  defaults: string[] | { mac: string[]; other: string[] };
  /**
   * Vale com o foco num campo de texto (input, textarea, CodeMirror)? Atalho
   * de letra sozinha nunca; acorde que o editor não usa, sim.
   */
  allowWhileTyping?: boolean;
}

const gotoTab = (n: number): ShortcutAction => ({
  get label() {
    return t('shared.go_to_tab', { arg0: n });
  },
  group: 'Abas',
  context: 'global',
  defaults: [`Mod+${n}`],
  allowWhileTyping: true,
});

export const SHORTCUT_ACTIONS = {
  // ── Geral ───────────────────────────────────────────────────────────────
  'app.commandPalette': {
    get label() {
      return t('shared.open_command_palette');
    },
    group: 'Geral',
    context: 'global',
    defaults: ['Mod+k'],
    allowWhileTyping: true,
  },
  // Nenhum editor do app usa esse acorde: vale até digitando
  'app.focusTree': {
    get label() {
      return t('shared.focus_connection_tree');
    },
    group: 'Geral',
    context: 'global',
    defaults: ['Mod+b'],
    allowWhileTyping: true,
  },
  // Num campo, Cmd/Ctrl+←/→ é "início/fim da linha"
  'app.focusLeft': {
    get label() {
      return t('shared.focus_left_panel_tree');
    },
    group: 'Geral',
    context: 'global',
    defaults: ['Mod+ArrowLeft'],
  },
  'app.focusRight': {
    get label() {
      return t('shared.focus_right_panel_grid');
    },
    group: 'Geral',
    context: 'global',
    defaults: ['Mod+ArrowRight'],
  },

  // `Mod+=` é o "+" sem Shift; `Mod++` cobre o teclado numérico e o Shift
  'app.zoomIn': {
    get label() {
      return t('shared.zoom_in');
    },
    group: 'Geral',
    context: 'global',
    defaults: ['Mod+=', 'Mod++'],
    allowWhileTyping: true,
  },
  'app.zoomOut': {
    get label() {
      return t('shared.zoom_out');
    },
    group: 'Geral',
    context: 'global',
    defaults: ['Mod+-'],
    allowWhileTyping: true,
  },
  'app.zoomReset': {
    get label() {
      return t('shared.reset_zoom_to_100');
    },
    group: 'Geral',
    context: 'global',
    defaults: ['Mod+0'],
    allowWhileTyping: true,
  },

  // ── Abas ────────────────────────────────────────────────────────────────
  'tabs.close': {
    get label() {
      return t('shared.close_tab');
    },
    group: 'Abas',
    context: 'global',
    defaults: ['Mod+w'],
    allowWhileTyping: true,
  },
  // Com o foco no assistente, o mesmo acorde abre uma conversa
  // (`assistant.newConversation`, tratado antes, na captura)
  'tabs.newQuery': {
    get label() {
      return t('shared.new_query_in_the_current_tab_s_database');
    },
    group: 'Abas',
    context: 'global',
    defaults: ['Mod+t'],
    allowWhileTyping: true,
  },
  'tabs.goto1': gotoTab(1),
  'tabs.goto2': gotoTab(2),
  'tabs.goto3': gotoTab(3),
  'tabs.goto4': gotoTab(4),
  'tabs.goto5': gotoTab(5),
  'tabs.goto6': gotoTab(6),
  'tabs.goto7': gotoTab(7),
  'tabs.goto8': gotoTab(8),
  'tabs.goto9': gotoTab(9),

  // ── Consultas salvas ────────────────────────────────────────────────────
  // `Mod+s` fica com a grade (salvar as alterações): aqui é com Shift
  'queries.save': {
    get label() {
      return t('shared.save_the_tab_s_query');
    },
    group: 'Consultas salvas',
    context: 'global',
    defaults: ['Mod+Shift+s'],
    allowWhileTyping: true,
  },
  'queries.open': {
    get label() {
      return t('shared.open_a_saved_query');
    },
    group: 'Consultas salvas',
    context: 'global',
    defaults: ['Mod+o'],
    allowWhileTyping: true,
  },

  // ── Assistente ──────────────────────────────────────────────────────────
  'assistant.togglePanel': {
    get label() {
      return t('shared.open_or_close_assistant');
    },
    group: 'Assistente',
    context: 'global',
    defaults: ['Mod+j'],
    allowWhileTyping: true,
  },
  'assistant.toggleAgentMode': {
    get label() {
      return t('shared.enter_or_exit_agent_mode');
    },
    group: 'Assistente',
    context: 'global',
    defaults: ['Mod+Shift+j'],
    allowWhileTyping: true,
  },
  'assistant.newConversation': {
    get label() {
      return t('shared.new_conversation');
    },
    group: 'Assistente',
    context: 'assistant',
    defaults: ['Mod+t'],
    allowWhileTyping: true,
  },
  'assistant.closeConversation': {
    get label() {
      return t('shared.close_conversation');
    },
    group: 'Assistente',
    context: 'assistant',
    defaults: ['Mod+w'],
    allowWhileTyping: true,
  },

  // ── Árvore ──────────────────────────────────────────────────────────────
  'tree.down': {
    get label() {
      return t('shared.move_down');
    },
    group: 'Árvore',
    context: 'tree',
    defaults: ['ArrowDown', 'j'],
  },
  'tree.up': {
    get label() {
      return t('shared.move_up');
    },
    group: 'Árvore',
    context: 'tree',
    defaults: ['ArrowUp', 'k'],
  },
  'tree.expand': {
    get label() {
      return t('shared.expand_or_move_to_first_child');
    },
    group: 'Árvore',
    context: 'tree',
    defaults: ['ArrowRight', 'l'],
  },
  'tree.collapse': {
    get label() {
      return t('shared.collapse_or_move_to_parent');
    },
    group: 'Árvore',
    context: 'tree',
    defaults: ['ArrowLeft', 'h'],
  },
  'tree.open': {
    get label() {
      return t('shared.open_item');
    },
    group: 'Árvore',
    context: 'tree',
    defaults: ['Enter', 'o'],
  },
  'tree.first': {
    get label() {
      return t('shared.go_to_first_item');
    },
    group: 'Árvore',
    context: 'tree',
    defaults: ['g g'],
  },
  'tree.last': {
    get label() {
      return t('shared.go_to_last_item');
    },
    group: 'Árvore',
    context: 'tree',
    defaults: ['Shift+g'],
  },
  'tree.filter': {
    get label() {
      return t('shared.filter_list');
    },
    group: 'Árvore',
    context: 'tree',
    defaults: ['/'],
  },
  'tree.blur': {
    get label() {
      return t('shared.leave_tree');
    },
    group: 'Árvore',
    context: 'tree',
    defaults: ['Escape'],
  },

  // ── Aba de tabela ───────────────────────────────────────────────────────
  'table.applyFilter': {
    get label() {
      return t('shared.apply_filter_and_reload');
    },
    group: 'Aba de tabela',
    context: 'table',
    defaults: ['Mod+r'],
    allowWhileTyping: true,
  },
  'table.toggleValuePanel': {
    get label() {
      return t('shared.show_or_hide_value_panel');
    },
    group: 'Aba de tabela',
    context: 'table',
    defaults: ['Mod+i', 'F7'],
    allowWhileTyping: true,
  },

  // ── Grade ───────────────────────────────────────────────────────────────
  'grid.down': {
    get label() {
      return t('shared.cell_below');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['ArrowDown', 'j'],
  },
  'grid.up': {
    get label() {
      return t('shared.cell_above');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['ArrowUp', 'k'],
  },
  'grid.left': {
    get label() {
      return t('shared.cell_to_the_left');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['ArrowLeft', 'h'],
  },
  'grid.right': {
    get label() {
      return t('shared.cell_to_the_right');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['ArrowRight', 'l'],
  },
  'grid.rowStart': {
    get label() {
      return t('shared.first_column');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Home'],
  },
  'grid.rowEnd': {
    get label() {
      return t('shared.last_column');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['End'],
  },
  // Shift+setas: estende a seleção de células a partir da célula de origem
  'grid.extendDown': {
    get label() {
      return t('shared.extend_selection_down');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Shift+ArrowDown'],
  },
  'grid.extendUp': {
    get label() {
      return t('shared.extend_selection_up');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Shift+ArrowUp'],
  },
  'grid.extendLeft': {
    get label() {
      return t('shared.extend_selection_left');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Shift+ArrowLeft'],
  },
  'grid.extendRight': {
    get label() {
      return t('shared.extend_selection_right');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Shift+ArrowRight'],
  },
  'grid.edit': {
    get label() {
      return t('shared.edit_cell');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Enter', 'Space'],
  },
  'grid.toggleView': {
    get label() {
      return t('shared.switch_between_table_and_vertical_view');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Tab'],
  },
  'grid.save': {
    get label() {
      return t('shared.save_changes');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Mod+s'],
    allowWhileTyping: true,
  },
  'grid.discardChanges': {
    get label() {
      return t('shared.discard_changes');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Mod+z'],
  },
  'grid.selectAll': {
    get label() {
      return t('shared.select_all_rows');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Mod+a'],
  },
  // Num campo de texto o Cmd/Ctrl+C/V continua nativo (sem allowWhileTyping)
  'grid.copy': {
    get label() {
      return t('shared.copy_selected_rows_or_cells');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Mod+c'],
  },
  'grid.paste': {
    get label() {
      return t('shared.paste_copied_rows_as_new_rows');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Mod+v'],
  },
  'grid.duplicateRows': {
    get label() {
      return t('shared.duplicate_selected_rows');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Mod+d'],
  },
  'grid.deleteRows': {
    get label() {
      return t('shared.delete_selected_rows');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Backspace', 'Delete'],
  },
  'grid.clearSelection': {
    get label() {
      return t('shared.clear_selection');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Escape'],
  },
  'grid.search': {
    get label() {
      return t('shared.search_grid');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Mod+f'],
    allowWhileTyping: true,
  },
  'grid.searchNext': {
    get label() {
      return t('shared.next_search_match');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Mod+g'],
    allowWhileTyping: true,
  },
  'grid.searchPrev': {
    get label() {
      return t('shared.previous_search_match');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Mod+Shift+g'],
    allowWhileTyping: true,
  },
  'grid.columns': {
    get label() {
      return t('shared.choose_visible_columns');
    },
    group: 'Grade',
    context: 'grid',
    defaults: ['Mod+Shift+h'],
    allowWhileTyping: true,
  },

  // ── Paleta (o foco fica sempre no campo de busca) ───────────────────────
  'palette.down': {
    get label() {
      return t('shared.next_item');
    },
    group: 'Paleta de comandos',
    context: 'palette',
    defaults: ['ArrowDown'],
    allowWhileTyping: true,
  },
  'palette.up': {
    get label() {
      return t('shared.previous_item');
    },
    group: 'Paleta de comandos',
    context: 'palette',
    defaults: ['ArrowUp'],
    allowWhileTyping: true,
  },
  'palette.select': {
    get label() {
      return t('shared.open_item');
    },
    group: 'Paleta de comandos',
    context: 'palette',
    defaults: ['Enter'],
    allowWhileTyping: true,
  },
  'palette.pinSchema': {
    get label() {
      return t('shared.pin_item_s_schema');
    },
    group: 'Paleta de comandos',
    context: 'palette',
    defaults: ['Tab'],
    allowWhileTyping: true,
  },
  'palette.unpinSchema': {
    get label() {
      return t('shared.unpin_schema');
    },
    group: 'Paleta de comandos',
    context: 'palette',
    defaults: ['Shift+Tab'],
    allowWhileTyping: true,
  },

  // ── Editor SQL ──────────────────────────────────────────────────────────
  'editor.run': {
    get label() {
      return t('shared.run_query');
    },
    group: 'Editor SQL',
    context: 'editor',
    defaults: ['Mod+Enter', 'Mod+Shift+Enter'],
    allowWhileTyping: true,
  },
  // No macOS o Cmd+Space é do Spotlight. O Ctrl+Space / Alt+i da própria
  // lib seguem valendo como alternativa.
  'editor.complete': {
    get label() {
      return t('shared.show_suggestions');
    },
    group: 'Editor SQL',
    context: 'editor',
    defaults: { mac: ['Shift+Space'], other: ['Mod+Space'] },
    allowWhileTyping: true,
  },
} satisfies Record<string, ShortcutAction>;

export type ShortcutId = keyof typeof SHORTCUT_ACTIONS;

export const SHORTCUT_IDS = Object.keys(SHORTCUT_ACTIONS) as ShortcutId[];

export const shortcutAction = (id: ShortcutId): ShortcutAction =>
  SHORTCUT_ACTIONS[id];

export const isShortcutId = (id: string): id is ShortcutId =>
  Object.prototype.hasOwnProperty.call(SHORTCUT_ACTIONS, id);

/** A ordem dos grupos na tela de configuração */
export const SHORTCUT_GROUPS: ShortcutGroup[] = [
  'Geral',
  'Abas',
  'Consultas salvas',
  'Assistente',
  'Árvore',
  'Aba de tabela',
  'Grade',
  'Paleta de comandos',
  'Editor SQL',
];
export function shortcutGroupLabel(group: ShortcutGroup): string {
  const labels = {
    Geral: ['General', 'Geral'],
    Abas: ['Tabs', 'Abas'],
    'Consultas salvas': ['Saved queries', 'Consultas salvas'],
    Assistente: ['Assistant', 'Assistente'],
    Árvore: ['Tree', 'Árvore'],
    'Aba de tabela': ['Table tab', 'Aba de tabela'],
    Grade: ['Grid', 'Grade'],
    'Paleta de comandos': ['Command palette', 'Paleta de comandos'],
    'Editor SQL': ['SQL editor', 'Editor SQL'],
  };
  if (getLocale() === 'en') return labels[group][0];
  return labels[group][1];
}

/**
 * Dois contextos podem receber a mesma tecla ao mesmo tempo? O global vale em
 * todo lugar; a aba de tabela inclui a grade e os editores dela (o filtro).
 */
export function contextsOverlap(a: ShortcutContext, b: ShortcutContext) {
  if (a === b || a === 'global' || b === 'global') return true;
  const pair = (x: ShortcutContext, y: ShortcutContext) =>
    (a === x && b === y) || (a === y && b === x);
  return pair('table', 'grid') || pair('table', 'editor');
}
