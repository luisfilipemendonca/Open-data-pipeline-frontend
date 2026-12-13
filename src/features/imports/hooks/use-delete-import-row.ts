import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteImportRow } from '../api';
import type { DeleteImportRowData } from '../types';
import { mutationKeys } from '../constants/mutation-keys';
import { queryKeys } from '../constants/query-keys';

export const useDeleteImportRow = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: mutationKeys.deleteImportRow,
    // Errors are shown in the confirm dialog, so only success gets a toast.
    meta: { successMessage: 'Record deleted.' },
    mutationFn: ({ importId, rowId }: DeleteImportRowData) => deleteImportRow({ importId, rowId }),
    onSuccess: (_, data) => {
      return queryClient.invalidateQueries({
        queryKey: queryKeys.allImportRows(data.importId),
      });
    },
  });
};
