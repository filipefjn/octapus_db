import { localizedNotice } from '@/i18n/notification';
import { t, useLocale } from '@/i18n';
import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  useServerGroups,
  useSetServerGroup,
} from '@/queries/use-server-groups';
import { useServerGroupDialogStore } from '@/stores/server-group-dialog-store';
import { NO_GROUP, type GroupDialogOf } from './server-groups.types';

/** Mover um servidor de grupo — inclusive de um grupo para outro */
export function useMoveServerDialog(dialog: GroupDialogOf<'move'>) {
  useLocale();
  const { server } = dialog;
  const close = useServerGroupDialogStore(state => state.close);
  const openDialog = useServerGroupDialogStore(state => state.open);
  const { data: groups = [] } = useServerGroups();
  const setServerGroup = useSetServerGroup();

  const current = server.groupId == null ? NO_GROUP : String(server.groupId);
  const [value, setValue] = useState(current);

  const submit = async () => {
    const groupId = value === NO_GROUP ? null : Number(value);
    try {
      await setServerGroup.mutateAsync({ id: server.id, groupId });
      const target = groups.find(group => group.id === groupId);
      toast.success(
        localizedNotice(() =>
          target
            ? t('server-groups.server_moved_to', { arg0: target.name })
            : t('server-groups.server_ungrouped'),
        ),
      );
      close();
    } catch (error) {
      toast.error(
        localizedNotice(() =>
          error instanceof Error ? error.message : String(error),
        ),
      );
    }
  };

  /** Troca este diálogo pelo de grupo novo, que já move o servidor ao criar */
  const createGroup = () =>
    openDialog({ kind: 'create', moveServerId: server.id });

  return {
    groups,
    value,
    setValue,
    canMove: value !== current && !setServerGroup.isPending,
    isMoving: setServerGroup.isPending,
    submit,
    createGroup,
    close,
  };
}
