import { t, formatNumber, formatDuration } from './index';
import { guardReason } from './guard-reasons';
import messages from './catalogs/native';
import { getLocale, type Locale } from './locale';

const escapePattern = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const locales: Locale[] = ['en', 'pt-BR'];
const patterns = Object.values(messages)
  .flatMap(message =>
    locales.map(locale => {
      const parameters: string[] = [];
      const parts = message[locale].split(/(\{arg\d+\})/);
      const pattern = parts
        .map(part => {
          if (/^\{arg\d+\}$/.test(part)) {
            parameters.push(part.slice(1, -1));
            return '([\\s\\S]*?)';
          }
          return escapePattern(part);
        })
        .join('');
      return {
        message,
        parameters,
        specificity: message[locale].replace(/\{arg\d+\}/g, '').length,
        pattern: new RegExp(`^${pattern}$`),
      };
    }),
  )
  .sort((first, second) => second.specificity - first.specificity);

/** Only for audited native application messages, never cell values, SQL,
 * assistant answers, server notices, or tool diagnostic lines. Captured paths
 * and diagnostics are inserted verbatim. */
export function nativeMessage(text: string): string {
  const completion =
    /^(\d+) linha\(s\) (retornada|afetada)\(s\) · (\d+) ms$/.exec(text);
  if (completion) {
    const values = {
      arg0: formatNumber(Number(completion[1])),
      arg1: formatDuration(Number(completion[3])),
    };
    if (completion[2] === 'retornada')
      return t('native.returned_status', values);
    return t('native.affected_status', values);
  }
  const emptyCompletion = /^Concluído sem linhas · (\d+) ms$/.exec(text);
  if (emptyCompletion)
    return t('native.completed_status', {
      arg0: formatDuration(Number(emptyCompletion[1])),
    });
  for (const entry of patterns) {
    const match = entry.pattern.exec(text);
    if (!match) continue;
    const values = Object.fromEntries(
      entry.parameters.map((name, index) => [name, match[index + 1]]),
    );
    return entry.message[getLocale()].replace(
      /\{arg\d+\}/g,
      placeholder => values[placeholder.slice(1, -1)],
    );
  }
  return text;
}

export function guardMessage(text: string): string {
  const message = text.replace(/^Guard rejected: /, '');
  const operation =
    /^the operation is not a valid mongo-operation JSON: ([\s\S]*)$/.exec(
      message,
    );
  if (operation) {
    return t('native.invalid_mongo_operation', {
      arg0: nativeMessage(operation[1]),
    });
  }
  return guardReason(message) ?? nativeMessage(message);
}
