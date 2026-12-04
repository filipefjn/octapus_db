import { useMemo, type DependencyList } from 'react';
import { useLocale, type Locale } from './locale';

/** Include locale when memoizing translated labels or options. */
export function useLocalizedMemo<Value>(
  factory: (locale: Locale) => Value,
  dependencies: DependencyList,
): Value {
  const locale = useLocale();
  // Callers supply the same dependencies as useMemo; locale is an additional dependency.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => factory(locale), [locale, ...dependencies]);
}
