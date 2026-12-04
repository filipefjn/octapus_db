import { getLocale } from './locale';

const counts = {
  changes: { en: ['change', 'changes'], 'pt-BR': ['alteração', 'alterações'] },
  edited: { en: ['edited', 'edited'], 'pt-BR': ['editada', 'editadas'] },
  added: { en: ['new', 'new'], 'pt-BR': ['nova', 'novas'] },
  removed: { en: ['deleted', 'deleted'], 'pt-BR': ['removida', 'removidas'] },
  rows: { en: ['row', 'rows'], 'pt-BR': ['linha', 'linhas'] },
  results: { en: ['result', 'results'], 'pt-BR': ['resultado', 'resultados'] },
  messages: { en: ['message', 'messages'], 'pt-BR': ['mensagem', 'mensagens'] },
  runs: { en: ['run', 'runs'], 'pt-BR': ['execução', 'execuções'] },
  attempts: {
    en: ['attempt', 'attempts'],
    'pt-BR': ['tentativa', 'tentativas'],
  },
} as const;

export function countText(kind: keyof typeof counts, count: number): string {
  const locale = getLocale();
  const forms = counts[kind][locale];
  let noun: string = forms[1];
  if (new Intl.PluralRules(locale).select(count) === 'one') noun = forms[0];
  return `${new Intl.NumberFormat(locale).format(count)} ${noun}`;
}
