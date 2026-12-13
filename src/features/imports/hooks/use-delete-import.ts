import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Import } from '../types';
import { deleteImport } from '../api';
import { mutationKeys } from '../constants/mutation-keys';
import { queryKeys } from '../constants/query-keys';

export const useDeleteImport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: mutationKeys.deleteImport,
    // Errors are shown in the confirm dialog, so only success gets a toast.
    meta: { successMessage: 'Import deleted.' },
    mutationFn: (importId: Import['importId']) => deleteImport(importId),
    onSuccess: (_, importId) => {
      // Drop the deleted import's details and rows so they aren't refetched (404) by the invalidation below.
      queryClient.removeQueries({ queryKey: queryKeys.byId(importId) });
      return queryClient.invalidateQueries({
        queryKey: queryKeys.all,
      });
    },
  });
};
