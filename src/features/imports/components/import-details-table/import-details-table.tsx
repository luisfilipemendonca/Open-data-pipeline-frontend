import { AppBadge } from '@/components/app-badge';
import { AppBullet } from '@/components/app-bullet';
import { DataTable } from '@/components/data-table';
import type { DataTableProps } from '@/components/data-table/types';
import { usePagination } from '@/hooks/use-pagination';
import { useMemo } from 'react';
import { useGetImportRows } from '../../hooks/use-get-import-rows';
import type { ImportRows } from '../../types';
import { useDeleteImportRow } from '../../hooks/use-delete-import-row';
import type { ImportDetailsTableProps } from './types';

export const ImportDetailsTable = ({ importId }: ImportDetailsTableProps) => {
  const { currentPage, currentPageSize, processPagination } = usePagination();

  const { data, isPending, isPlaceholderData, isError, refetch } = useGetImportRows({
    importId,
    page: currentPage,
    pageSize: currentPageSize,
  });
  const { mutate: deleteImportRowMutation } = useDeleteImportRow();

  const columns = useMemo((): DataTableProps<ImportRows>['columns'] => {
    if (!data?.data[0]) return undefined;

    return [
      {
        header: 'Line',
        render: (row) => row.rowNumber,
      },
      ...data.data[0].data
        .map((column, index) => ({
          header: column.column,
          render: (row: ImportRows) => row.data[index].value,
        }))
        .filter((column) => column.header !== 'id'),
      {
        header: 'Status',
        render: (row) =>
          row.isValid ? (
            <AppBadge size="xs" variant="outline" className="flex items-center gap-2">
              <AppBullet variant="success" />
              Valid
            </AppBadge>
          ) : (
            <AppBadge size="xs" variant="destructive" className="flex items-center gap-2">
              <AppBullet variant="danger" />
              Error
            </AppBadge>
          ),
      },
      {
        header: 'Errors',
        render: (row) =>
          row.data
            .filter((value) => value.error)
            .map((value) => value.error)
            .join(', '),
      },
    ];
  }, [data]);
  return (
    <DataTable
      title="Import records"
      rowId={(row) => row.id}
      data={data?.data ?? []}
      columns={columns}
      pagination={processPagination(data?.pagination)}
      isLoading={isPending || isPlaceholderData}
      isError={isError}
      onRetry={() => refetch()}
      emptyMessage="This import has no records."
      actions={[
        {
          type: 'item',
          label: 'Edit',
          callback: (row) => console.log(row),
        },
        {
          type: 'item',
          label: 'History',
          callback: (row) => console.log(row),
        },
        { type: 'separator' },
        {
          type: 'item',
          label: 'Delete',
          callback: (row) => deleteImportRowMutation({ importId, rowId: row.id }),
          variant: 'destructive',
        },
      ]}
    />
  );
};
