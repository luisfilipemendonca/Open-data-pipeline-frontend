import { PaginationItem, PaginationEllipsis } from '../ui/pagination';
import { DataTablePageLink } from './data-table-page-link';
import type { DataTablePaginationButtonFactoryProps } from './types';

export const DataTablePaginationButtonFactory = ({
  type,
  page,
  value,
}: DataTablePaginationButtonFactoryProps) => {
  if (type === 'button' && value !== undefined) {
    return (
      <PaginationItem>
        <DataTablePageLink page={value} isActive={page === value}>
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
