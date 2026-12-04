import messages from './catalogs/native';
import { getLocale } from './locale';

const reasons = {
  empty: messages.guard_empty,
  unparseable: messages.guard_unparseable,
  multiple_statements: messages.guard_multiple_statements,
  not_a_query: messages.guard_not_a_query,
  write_keyword: messages.guard_write_keyword,
  select_into: messages.guard_select_into,
  locking_clause: messages.guard_locking_clause,
  forbidden_function: messages.guard_forbidden_function,
  unicode_escape: messages.guard_unicode_escape,
  write_stage: messages.guard_write_stage,
  forbidden_stage: messages.guard_forbidden_stage,
  javascript: messages.guard_javascript,
  forbidden_collection: messages.guard_forbidden_collection,
  malformed_stage: messages.guard_malformed_stage,
  keys: messages.guard_keys,
  script: messages.guard_script,
  write: messages.guard_write,
  not_allowed: messages.guard_not_allowed,
  scan_in_foreach: messages.guard_scan_in_foreach,
  invalid_output: messages.guard_invalid_output,
} as const;

/** The historical assistant API stores reason codes rather than full messages. */
export function guardReason(code: string): string | undefined {
  const message = reasons[code as keyof typeof reasons];
  if (message) return message[getLocale()];
  return undefined;
}
