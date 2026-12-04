import { createElement, isValidElement, type ReactNode } from 'react';
import { useLocale } from './locale';

function LocalizedNotification({ render }: { render: () => ReactNode }) {
  useLocale();
  return render();
}

/** Keep an open notification in the current language without changing its ID,
 * lifetime, interpolated user data, or raw database diagnostics. */
export function localizedNotice(render: () => ReactNode) {
  return createElement(LocalizedNotification, { render });
}

/** Resolve our own notice content for the existing error-copy action. */
export function notificationText(message: unknown): string | undefined {
  if (typeof message === 'string') return message;
  if (!isValidElement<{ render: () => ReactNode }>(message)) return undefined;
  if (message.type !== LocalizedNotification) return undefined;
  const content = message.props.render();
  if (typeof content === 'string') return content;
  return undefined;
}
