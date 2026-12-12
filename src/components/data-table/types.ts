import type { Pagination } from '@/types/pagination';
import type { PropsWithChildren, ReactNode } from 'react';

export type DataTableColumn<T extends object> = {
  header: string;
  render: (row: T) => ReactNode;
};

export type DataTableAction<T extends object> = {
  type: 'item';
  label: string;
  callback: (row: T) => void;
  variant?: 'default' | 'destructive';
};

export type DataTableActionSeparator = {
  type: 'separator';
};

export type BaseDataTablePagination = Pagination & {
  onPageSizeChange: (pageSize: number) => void;
};

export type DataTableProps<T extends object> = {
  title?: string;
  data: T[];
  columns: DataTableColumn<T>[] | undefined;
  actions?: (DataTableAction<T> | DataTableActionSeparator)[];
  pagination?: BaseDataTablePagination;
  rowId: (row: T) => string | number;
};

export type DataTablePaginationProps = {
  pagination: BaseDataTablePagination;
};

export type DataTableActionsProps<T extends object> = {
  row: T;
  actions: (DataTableAction<T> | DataTableActionSeparator)[];
};

export type DataTablePageLinkProps = PropsWithChildren<{
  page: number;
  isActive?: boolean;
  disabled?: boolean;
  variant?: 'ghost' | 'outline';
  label?: string;
}>;

export type PaginationButtonType = {
  type: 'button' | 'ellipsis';
  key: string;
  value?: number;
};

export type DataTablePaginationButtonFactoryProps = Omit<PaginationButtonType, 'key'> &
  Pick<BaseDataTablePagination, 'page'>;
