import { pluralMessages } from './plural-messages';
import { catalogs } from './catalogs';
import { getLocale, type Locale } from './locale';
export { getLocale, setLocale, useLocale } from './locale';
export type { Locale } from './locale';

type Catalogs = typeof catalogs;
type Domain = keyof Catalogs;
export type MessageKey = {
  [Name in Domain]: `${Name}.${keyof Catalogs[Name] & string}`;
}[Domain];
type Entry<Key extends MessageKey> =
  Key extends `${infer Name extends Domain}.${infer Message}`
    ? Message extends keyof Catalogs[Name]
      ? Catalogs[Name][Message]
      : never
    : never;
type English<Key extends MessageKey> =
  Entry<Key> extends { en: infer Text extends string } ? Text : never;
type Parameters<Text extends string> =
  Text extends `${string}{${infer Parameter}}${infer Rest}`
    ? Parameter extends `arg${number}` | 'count'
      ? Parameter | Parameters<Rest>
      : Parameters<Rest>
    : never;
type Arguments<Key extends MessageKey> = [Parameters<English<Key>>] extends [
  never,
]
  ? [values?: Record<string, string | number | null | undefined>]
  : [
      values: Record<
        Parameters<English<Key>>,
        string | number | null | undefined
      >,
    ];

export function translate<Key extends MessageKey>(
  locale: Locale,
  key: Key,
  ...args: Arguments<Key>
): string {
  const separator = key.indexOf('.');
  const domain = key.slice(0, separator) as Domain;
  const name = key.slice(separator + 1);
  const entries = catalogs[domain] as Record<string, Record<Locale, string>>;
  let message = entries[name][locale];
  const values = args[0] as
    | Record<string, string | number | null | undefined>
    | undefined;
  const count = values?.arg0;
  const singular = pluralMessages[key];
  if (
    singular &&
    typeof count === 'number' &&
    new Intl.PluralRules(locale).select(count) === 'one'
  ) {
    message = singular[locale];
  }
  return message.replace(
    /\{(arg\d+|count)\}/g,
    (placeholder, parameter: string) => {
      if (!values || !(parameter in values))
        throw new Error(`Missing interpolation parameter: ${parameter}`);
      const value = values[parameter];
      if (value === null || value === undefined) return '';
      if (singular && parameter === 'arg0' && typeof value === 'number')
        return new Intl.NumberFormat(locale).format(value);
      return String(value);
    },
  );
}

export function t<Key extends MessageKey>(
  key: Key,
  ...args: Arguments<Key>
): string {
  return translate(getLocale(), key, ...args);
}

export function formatNumber(
  value: number,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(getLocale(), options).format(value);
}

export function formatDate(
  value: Date | number,
  options?: Intl.DateTimeFormatOptions,
): string {
  return new Intl.DateTimeFormat(getLocale(), options).format(value);
}

export function formatDuration(milliseconds: number): string {
  if (milliseconds < 1000)
    return `${formatNumber(Math.round(milliseconds))} ms`;
  if (milliseconds < 60000)
    return `${formatNumber(milliseconds / 1000, { maximumFractionDigits: 1 })} s`;
  return `${formatNumber(Math.floor(milliseconds / 60000))} min ${formatNumber(Math.floor(milliseconds / 1000) % 60)} s`;
}

/** Both locales use CLDR plural rules, including Portuguese zero. */
export function plural(
  count: number,
  forms: { one: string; other: string },
): string {
  if (new Intl.PluralRules(getLocale()).select(count) === 'one')
    return forms.one;
  return forms.other;
}
