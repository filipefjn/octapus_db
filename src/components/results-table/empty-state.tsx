import { t, useLocale } from '@/i18n';
import { TableIcon } from '@hugeicons/core-free-icons';
import { ContentState } from '../ui/content-state';

interface EmptyStateProps {
  className?: string;
  message?: string;
}

export const EmptyState = ({
  className,
  message = t('results-table.run_a_query_to_see_results'),
}: EmptyStateProps) => {
  useLocale();
  return (
    <ContentState className={className} icon={TableIcon} title={message} />
  );
};
