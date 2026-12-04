import { t } from '@/i18n';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { EditorState, type Extension } from '@codemirror/state';
import { EditorView } from '@codemirror/view';
import { tags as highlightTags } from '@lezer/highlight';

/**
 * Tema do CodeMirror derivado dos tokens do Abissal (DESIGN.md, Editor): as cores são
 * `var(--…)`, então o mesmo tema acompanha claro/escuro sozinho — o `dark` só
 * ajusta os padrões internos do CodeMirror. Substitui o `oneDark`.
 */
// Mesma pilha do `--font-mono` do tema (o Tailwind não publica a variável).
// A fonte escolhida nas preferências chega por `--app-font-mono`.
const MONO_FONT = 'var(--app-font-mono), ui-monospace, monospace';
// Os painéis (busca, ir para a linha) são UI do app, não código: a pilha do
// `--font-sans` (que o Tailwind também não publica).
const SANS_FONT = 'var(--app-font-ui), ui-sans-serif, system-ui, sans-serif';

/**
 * Rótulos dos painéis do CodeMirror (busca do Cmd/Ctrl+F, ir para a linha) em
 * português, como o resto do app.
 */
const PHRASES = {
  get Find() {
    return t('shared.find');
  },
  get Replace() {
    return t('shared.replace_with');
  },
  get next() {
    return t('shared.next');
  },
  get previous() {
    return t('shared.previous');
  },
  get all() {
    return t('shared.select_all');
  },
  get 'match case'() {
    return t('shared.match_case');
  },
  get 'by word'() {
    return t('shared.whole_word');
  },
  regexp: 'Regex',
  get replace() {
    return t('shared.replace');
  },
  get 'replace all'() {
    return t('shared.replace_all');
  },
  get close() {
    return t('shared.close');
  },
  get 'current match'() {
    return t('shared.current_match');
  },
  get 'replaced $ matches'() {
    return t('shared.replaced_matches');
  },
  get 'replaced match on line $'() {
    return t('shared.replaced_match_on_line');
  },
  get 'on line'() {
    return t('shared.on_line');
  },
  get 'Go to line'() {
    return t('shared.go_to_line');
  },
  get go() {
    return t('shared.go');
  },
};

const editorChrome = (dark: boolean) =>
  EditorView.theme(
    {
      '&': {
        color: 'var(--fg)',
        backgroundColor: 'transparent',
        height: '100%',
      },
      '&.cm-focused': { outline: 'none' },
      '.cm-scroller': {
        fontFamily: MONO_FONT,
        lineHeight: '22px',
      },
      // Cursor biolume: o sinal de vida do editor (DESIGN.md, Editor)
      '.cm-content': {
        caretColor: 'var(--biolume)',
        padding: '10px 0',
      },
      '.cm-cursor, .cm-dropCursor': {
        borderLeftColor: 'var(--biolume)',
        borderLeftWidth: '2px',
      },
      '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection':
        { backgroundColor: 'var(--tinta-soft)' },
      '.cm-activeLine': { backgroundColor: 'var(--hover)' },
      '.cm-selectionMatch': { backgroundColor: 'var(--active)' },
      '&.cm-focused .cm-matchingBracket': {
        backgroundColor: 'var(--active)',
        outline: '1px solid var(--line-strong)',
      },
      '.cm-gutters': {
        backgroundColor: 'transparent',
        // Números de linha são conteúdo: --fg-subtle (AA), não --fg-disabled.
        color: 'var(--fg-subtle)',
        border: 'none',
      },
      '.cm-lineNumbers .cm-gutterElement': {
        padding: '0 12px 0 16px',
        minWidth: '44px',
      },
      '.cm-activeLineGutter': {
        backgroundColor: 'transparent',
        color: 'var(--fg)',
      },
      '.cm-foldPlaceholder': {
        backgroundColor: 'var(--active)',
        border: 'none',
        color: 'var(--fg-muted)',
      },
      '.cm-placeholder': { color: 'var(--fg-subtle)' },
      // Popups (autocomplete, info): sólidos como os menus do app. Moram no `body`
      // (query-editor.tsx), então o tamanho da fonte não vem mais do editor.
      '.cm-tooltip': {
        fontSize: '13px',
        backgroundColor: 'var(--surface-3)',
        color: 'var(--fg)',
        border: '1px solid var(--line)',
        borderRadius: '12px',
        boxShadow: 'var(--elev-2)',
        overflow: 'hidden',
      },
      '.cm-tooltip-autocomplete > ul': {
        fontFamily: MONO_FONT,
        padding: '4px',
      },
      '.cm-tooltip-autocomplete > ul > li': {
        borderRadius: '7px',
        padding: '2px 8px',
        lineHeight: '22px',
      },
      '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
        backgroundColor: 'var(--active)',
        color: 'var(--fg)',
      },
      '.cm-completionDetail': {
        color: 'var(--fg-subtle)',
        fontStyle: 'normal',
      },
      '.cm-completionMatchedText': {
        textDecoration: 'none',
        color: 'var(--tinta-text)',
        fontWeight: '600',
      },
      // Tipo da sugestão num chip (t tabela, c coluna, ƒ função…)
      '.cm-completionIcon': {
        opacity: '1',
        width: '18px',
        height: '16px',
        marginRight: '8px',
        borderRadius: '4px',
        backgroundColor: 'var(--active)',
        color: 'var(--fg-muted)',
        textAlign: 'center',
        fontSize: '10px',
        lineHeight: '16px',
        boxSizing: 'border-box',
        padding: '0',
      },
      '.cm-completionIcon-class, .cm-completionIcon-type': {
        color: 'var(--db-postgres)',
      },
      '.cm-completionIcon-property, .cm-completionIcon-variable': {
        color: 'var(--data-json)',
      },
      '.cm-completionIcon-function, .cm-completionIcon-method': {
        color: 'var(--syn-function)',
      },
      '.cm-completionIcon-keyword': { color: 'var(--syn-keyword)' },
      '.cm-panels': {
        backgroundColor: 'var(--surface-2)',
        color: 'var(--fg)',
      },
      '.cm-panels.cm-panels-top': { borderBottom: '1px solid var(--line)' },
      '.cm-panels.cm-panels-bottom': { borderTop: '1px solid var(--line)' },
      // Busca (Cmd/Ctrl+F) e "ir para a linha": campos e botões no padrão dos
      // controles do app (28 px, `--control`), não os nativos do CodeMirror.
      '.cm-panel.cm-search, .cm-panel.cm-gotoLine': {
        position: 'relative',
        // À direita, o espaço do botão de fechar
        padding: '8px 40px 2px 10px',
        fontFamily: SANS_FONT,
        fontSize: '13px',
        lineHeight: '20px',
        color: 'var(--fg)',
      },
      '.cm-panel .cm-textfield': {
        boxSizing: 'border-box',
        height: '28px',
        minWidth: '180px',
        margin: '0 6px 6px 0',
        padding: '0 8px',
        verticalAlign: 'middle',
        fontFamily: MONO_FONT,
        fontSize: '13px',
        color: 'var(--fg)',
        backgroundColor: 'var(--surface-1)',
        border: '1px solid var(--control-border)',
        borderRadius: 'var(--radius-sm)',
        outline: 'none',
      },
      '.cm-panel .cm-textfield::placeholder': { color: 'var(--fg-subtle)' },
      '.cm-panel .cm-textfield:focus-visible': {
        outline: '2px solid var(--ring)',
        outlineOffset: '-1px',
      },
      '.cm-panel .cm-button': {
        boxSizing: 'border-box',
        height: '28px',
        margin: '0 6px 6px 0',
        padding: '0 10px',
        verticalAlign: 'middle',
        fontFamily: SANS_FONT,
        fontSize: '13px',
        color: 'var(--fg)',
        // O tema base do CodeMirror pinta um gradiente por cima
        backgroundImage: 'none',
        backgroundColor: 'var(--control)',
        border: '1px solid var(--control-border)',
        borderRadius: 'var(--radius-sm)',
        boxShadow: 'var(--control-shadow)',
        cursor: 'pointer',
      },
      '.cm-panel .cm-button:hover, .cm-panel .cm-button:active': {
        backgroundImage: 'none',
        backgroundColor: 'var(--active)',
      },
      '.cm-panel .cm-button:focus-visible, .cm-panel button[name=close]:focus-visible':
        {
          outline: '2px solid var(--ring)',
          outlineOffset: '1px',
        },
      '.cm-panel.cm-search label': {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        height: '28px',
        margin: '0 12px 6px 0',
        verticalAlign: 'middle',
        fontSize: '12px',
        color: 'var(--fg-muted)',
        cursor: 'pointer',
      },
      // Caixa própria: a nativa fica branca no tema escuro
      '.cm-panel.cm-search input[type=checkbox]': {
        appearance: 'none',
        boxSizing: 'border-box',
        width: '14px',
        height: '14px',
        margin: '0',
        backgroundColor: 'var(--surface-1)',
        border: '1px solid var(--control-border)',
        borderRadius: 'var(--radius-xs)',
        cursor: 'pointer',
      },
      '.cm-panel.cm-search input[type=checkbox]:checked': {
        backgroundColor: 'var(--tinta)',
        borderColor: 'var(--tinta)',
        // Miolo vazado no lugar do "✓": só tokens, sem imagem
        boxShadow: 'inset 0 0 0 2px var(--surface-1)',
      },
      '.cm-panel.cm-search input[type=checkbox]:focus-visible': {
        outline: '2px solid var(--ring)',
        outlineOffset: '1px',
      },
      '.cm-panel.cm-search button[name=close], .cm-panel.cm-gotoLine button[name=close]':
        {
          position: 'absolute',
          top: '8px',
          right: '8px',
          width: '28px',
          height: '28px',
          padding: '0',
          fontSize: '18px',
          lineHeight: '1',
          color: 'var(--fg-muted)',
          backgroundColor: 'transparent',
          border: 'none',
          borderRadius: 'var(--radius-sm)',
          cursor: 'pointer',
        },
      '.cm-panel.cm-search button[name=close]:hover, .cm-panel.cm-gotoLine button[name=close]:hover':
        {
          color: 'var(--fg)',
          backgroundColor: 'var(--hover)',
        },
      '.cm-searchMatch': {
        backgroundColor: 'var(--warning-soft)',
        outline: '1px solid var(--warning)',
      },
      '.cm-searchMatch.cm-searchMatch-selected': {
        backgroundColor: 'var(--tinta-soft)',
      },
    },
    { dark },
  );

const inkHighlight = HighlightStyle.define([
  {
    tag: [
      highlightTags.keyword,
      highlightTags.operatorKeyword,
      highlightTags.modifier,
      highlightTags.bool,
      highlightTags.null,
    ],
    color: 'var(--syn-keyword)',
  },
  {
    tag: [
      highlightTags.function(highlightTags.variableName),
      highlightTags.function(highlightTags.propertyName),
      highlightTags.standard(highlightTags.name),
    ],
    color: 'var(--syn-function)',
  },
  {
    tag: [
      highlightTags.string,
      highlightTags.special(highlightTags.string),
      highlightTags.regexp,
    ],
    color: 'var(--syn-string)',
  },
  {
    tag: [highlightTags.number, highlightTags.integer, highlightTags.float],
    color: 'var(--syn-number)',
  },
  {
    tag: [
      highlightTags.typeName,
      highlightTags.className,
      highlightTags.namespace,
    ],
    color: 'var(--syn-type)',
  },
  {
    tag: [
      highlightTags.comment,
      highlightTags.lineComment,
      highlightTags.blockComment,
    ],
    color: 'var(--fg-subtle)',
    fontStyle: 'italic',
  },
  {
    tag: [
      highlightTags.operator,
      highlightTags.punctuation,
      highlightTags.separator,
      highlightTags.bracket,
    ],
    color: 'var(--fg-muted)',
  },
  {
    tag: [highlightTags.propertyName, highlightTags.attributeName],
    color: 'var(--fg)',
  },
  { tag: [highlightTags.tagName], color: 'var(--syn-keyword)' },
  { tag: [highlightTags.invalid], color: 'var(--danger)' },
]);

/** Tema completo (moldura + realce de sintaxe) para o `theme` do `@uiw/react-codemirror`. */
export const inkEditorTheme = (dark: boolean): Extension => [
  editorChrome(dark),
  syntaxHighlighting(inkHighlight),
  EditorState.phrases.of(PHRASES),
];
