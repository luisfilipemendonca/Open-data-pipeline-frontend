import { PaginationItem, PaginationEllipsis } from '../ui/pagination';
import { DataTablePageLink } from './data-table-page-link';
import type { DataTablePaginationButtonFactoryProps } from './types';

export const DataTablePaginationButtonFactory = ({
  type,
  page,
  value,
  disabled = false,
}: DataTablePaginationButtonFactoryProps) => {
  if (type === 'button' && value !== undefined) {
    return (
      <PaginationItem>
        <DataTablePageLink page={value} isActive={page === value} disabled={disabled}>
          {value}
        </DataTablePageLink>
      </PaginationItem>
    );
  }

  return (
    <PaginationItem>
      <PaginationEllipsis className="items-center-safe relative top-1" />
    </PaginationItem>
  );
};
