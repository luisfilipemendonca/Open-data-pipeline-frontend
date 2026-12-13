import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { AppSkeleton } from '../app-skeleton';
import type { DataTableProps } from './types';

import { DataTableActions } from './data-table-actions';
import { useDataTable } from './data-table.hook';
import { Heading } from '../heading';
import { Text } from '../text';
import { AppButton } from '../app-button';
import { DataTablePagination } from './data-table-pagination';

/** Used when the columns are not known yet (they depend on the data). */
const SKELETON_FALLBACK_COLUMNS = 4;
/** Used when the table has no pagination to read the page size from. */
const SKELETON_FALLBACK_ROWS = 5;

export const DataTable = <T extends object>({
  title,
  data,
  actions,
  columns,
  pagination,
  rowId,
  isLoading = false,
  isError = false,
  onRetry,
  emptyMessage = 'No records found.',
}: DataTableProps<T>) => {
  const { tableTitleId } = useDataTable();

  const columnCount = (columns?.length ?? SKELETON_FALLBACK_COLUMNS) + (actions ? 1 : 0);
  const skeletonRowCount = pagination?.pageSize ?? SKELETON_FALLBACK_ROWS;

  const renderBody = () => {
    if (isLoading) {
      return Array.from({ length: skeletonRowCount }, (_, rowIndex) => (
        <TableRow key={`skeleton-${rowIndex}`}>
          {Array.from({ length: columnCount }, (_cell, cellIndex) => (
            <TableCell key={`skeleton-${rowIndex}-${cellIndex}`}>
              <AppSkeleton className="h-5 w-full" />
            </TableCell>
          ))}
        </TableRow>
      ));
    }

    if (isError) {
      return (
        <TableRow>
          <TableCell colSpan={columnCount} className="py-8">
            <div role="alert" className="flex flex-col items-center gap-3">
              <Text>Could not load the data.</Text>
              {onRetry && (
                <AppButton variant="outline" onClick={onRetry}>
                  Try again
                </AppButton>
              )}
            </div>
          </TableCell>
        </TableRow>
      );
    }

    if (!data.length) {
      return (
        <TableRow>
          <TableCell colSpan={columnCount} className="py-8 text-center">
            <Text>{emptyMessage}</Text>
          </TableCell>
        </TableRow>
      );
    }

    return data.map((row) => (
      <TableRow key={rowId(row)}>
        {columns?.map((column) => (
          <TableCell key={`${rowId(row)}-${column.header}`}>{column.render(row)}</TableCell>
        ))}
        {actions && (
          <TableCell className="text-end">
            <DataTableActions actions={actions} row={row} />
          </TableCell>
        )}
      </TableRow>
    ));
  };

  return (
    <div className="flex flex-col gap-4 bg-white p-4 rounded-sm shadow-[0_0_2px] shadow-slate-300">
      {title && <Heading id={tableTitleId}>{title}</Heading>}
      <div className="overflow-hidden shadow-[0_0_2px] shadow-slate-300 rounded-sm ">
        <Table
          aria-labelledby={title ? tableTitleId : undefined}
          aria-busy={isLoading}
          className="bg-white"
        >
          <TableHeader className="bg-slate-100">
            <TableRow>
              {columns
                ? columns.map((column) => (
                    <TableHead key={column.header}>{column.header}</TableHead>
                  ))
                : isLoading &&
                  Array.from({ length: SKELETON_FALLBACK_COLUMNS }, (_, index) => (
                    <TableHead key={`skeleton-head-${index}`}>
                      <AppSkeleton className="h-4 w-20" />
                    </TableHead>
                  ))}
              {actions && <TableHead className="text-end">Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>{renderBody()}</TableBody>
        </Table>
      </div>
      {pagination && <DataTablePagination pagination={pagination} disabled={isLoading} />}
    </div>
  );
};
