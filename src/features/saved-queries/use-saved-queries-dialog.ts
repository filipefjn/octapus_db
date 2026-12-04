import { localizedNotice } from '@/i18n/notification';
import { useLocalizedMemo } from '@/i18n/use-localized-memo';
import { t, useLocale } from '@/i18n';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import type { SavedQuery } from '@/api/types/saved-query.types';
import { DB_TYPE_LABELS } from '@/lib/db-defaults';
import { errorMessage } from '@/lib/error-message';
import {
  useDeleteSavedQuery,
  useSavedQueries,
} from '@/queries/use-saved-queries';
import { useServers } from '@/queries/use-servers';
import { useSavedQueriesDialogStore } from '@/stores/saved-queries-dialog-store';
import { useActiveTab, useTabsStore } from '@/stores/tabs-store';
import {
  appendToEditor,
  filterSavedQueries,
  resolveQueryTarget,
} from './saved-query-list';

/**
 * Seletor de consultas salvas: busca, navegação por setas e as duas formas
 * de usar — abrir numa aba nova (Enter) ou inserir no editor atual
 * (Cmd/Ctrl+Enter).
 */
export function useSavedQueriesDialog() {
  useLocale();
  const close = useSavedQueriesDialogStore(state => state.close);
  const openQueryTab = useTabsStore(state => state.openQueryTab);
  const setQueryContent = useTabsStore(state => state.setQueryContent);
  const activeTab = useActiveTab();
  const { data: servers = [] } = useServers();
  const { data: queries = [], isLoading } = useSavedQueries();
  const remove = useDeleteSavedQuery();

  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  /** Consulta esperando a confirmação de excluir */
  const [confirmingId, setConfirmingId] = useState<number | null>(null);

  const activeDbType = useLocalizedMemo(
    () =>
      activeTab
        ? (servers.find(server => server.id === activeTab.serverId)?.dbType ??
          null)
        : null,
    [activeTab, servers],
  );

  const items = useLocalizedMemo(
    () => filterSavedQueries(queries, search, activeDbType),
    [queries, search, activeDbType],
  );

  // A lista muda com a busca e com exclusões: o cursor não pode sobrar fora
  useEffect(() => {
    setActiveIndex(index => Math.min(index, Math.max(0, items.length - 1)));
  }, [items.length]);

  const changeSearch = useCallback((value: string) => {
    setSearch(value);
    setActiveIndex(0);
    setConfirmingId(null);
  }, []);

  const move = useCallback(
    (delta: number) => {
      setConfirmingId(null);
      setActiveIndex(index =>
        items.length === 0 ? 0 : (index + delta + items.length) % items.length,
      );
    },
    [items.length],
  );

  const openInNewTab = useCallback(
    (saved: SavedQuery) => {
      const target = resolveQueryTarget(
        saved,
        servers,
        activeTab
          ? {
              serverId: activeTab.serverId,
              database: activeTab.database,
              schema: activeTab.schema,
              dbType: activeDbType,
            }
          : null,
      );
      if (!target) {
        toast.error(
          localizedNotice(() =>
            t('saved-queries.no_server_configured_to_open_this_query', {
              arg0: DB_TYPE_LABELS[saved.dbType],
            }),
          ),
        );
        return;
      }
      openQueryTab({
        ...target,
        title: saved.name,
        content: saved.query,
        savedQueryId: saved.id,
      });
      close();
    },
    [servers, activeTab, activeDbType, openQueryTab, close],
  );

  /** No editor da aba de query ativa; sem uma, abre numa aba nova */
  const insertInEditor = useCallback(
    (saved: SavedQuery) => {
      if (!activeTab || activeTab.kind !== 'query') {
        openInNewTab(saved);
        return;
      }
      setQueryContent(
        activeTab.id,
        appendToEditor(activeTab.content, saved.query),
      );
      close();
    },
    [activeTab, setQueryContent, openInNewTab, close],
  );

  const confirmDelete = useCallback(
    (saved: SavedQuery) => {
      remove.mutate(saved.id, {
        onSuccess: () => {
          // A aba que era essa consulta volta a ser uma consulta solta
          const { tabs, setQuerySaved } = useTabsStore.getState();
          tabs.forEach(tab => {
            if (tab.kind === 'query' && tab.savedQueryId === saved.id)
              setQuerySaved(tab.id, null);
          });
          toast.success(
            localizedNotice(() =>
              t('saved-queries.query_deleted', { arg0: saved.name }),
            ),
          );
        },
        onError: error =>
          toast.error(localizedNotice(() => errorMessage(error))),
        onSettled: () => setConfirmingId(null),
      });
    },
    [remove],
  );

  return {
    search,
    changeSearch,
    items,
    isLoading,
    hasAny: queries.length > 0,
    activeIndex,
    setActiveIndex,
    move,
    canInsert: activeTab?.kind === 'query',
    openInNewTab,
    insertInEditor,
    confirmingId,
    askDelete: setConfirmingId,
    cancelDelete: () => setConfirmingId(null),
    confirmDelete,
    isDeleting: remove.isPending,
    close,
  };
}
