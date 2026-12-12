import { Pagination, PaginationContent, PaginationItem } from '../ui/pagination';
import { ChevronsLeft, ChevronsRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { DataTablePaginationProps, PaginationButtonType } from './types';
import { useMemo } from 'react';
import { DataTablePaginationButtonFactory } from './data-table-pagination-factory';
import { SelectField, type SelectOption } from '../select-field';
import { DataTablePageLink } from './data-table-page-link';
import { PAGE_SIZE_OPTIONS } from '@/lib/pagination';

const MAX_VISIBLE_PAGES = 5;

const PAGE_SIZE_SELECT_OPTIONS: SelectOption[] = PAGE_SIZE_OPTIONS.map((pageSize) => ({
  id: pageSize,
  value: String(pageSize),
  label: String(pageSize),
}));

export const DataTablePagination = ({ pagination, disabled = false }: DataTablePaginationProps) => {
  const { page, pageSize, totalPages } = pagination;

  const paginationButtons = useMemo(() => {
    const paginationButtonsArr: PaginationButtonType[] = [];

    if (totalPages <= MAX_VISIBLE_PAGES) {
      Array.from({ length: totalPages }, (_, index) =>
        paginationButtonsArr.push({ key: `page-${index + 1}`, value: index + 1, type: 'button' }),
      );
    } else {
      if (page < MAX_VISIBLE_PAGES - 1) {
        Array.from({ length: MAX_VISIBLE_PAGES - 1 }, (_, index) => {
          paginationButtonsArr.push({ key: `page-${index + 1}`, value: index + 1, type: 'button' });
        });

        paginationButtonsArr.push(
          { key: 'ellipsis-end', type: 'ellipsis' },
          { key: `page-${totalPages}`, value: totalPages, type: 'button' },
        );
      } else if (totalPages - page < MAX_VISIBLE_PAGES - 2) {
        paginationButtonsArr.push(
          { key: 'page-1', value: 1, type: 'button' },
          { key: 'ellipsis-start', type: 'ellipsis' },
        );

        Array.from({ length: MAX_VISIBLE_PAGES - 1 }, (_, index) => {
          const offset = index + 2;
          const currentPage = totalPages - MAX_VISIBLE_PAGES + offset;
          paginationButtonsArr.push({
            key: `page-${currentPage}`,
            value: currentPage,
            type: 'button',
          });
        });
      } else {
        paginationButtonsArr.push(
          { key: 'page-1', value: 1, type: 'button' },
          { key: 'ellipsis-start', type: 'ellipsis' },
        );

        Array.from({ length: MAX_VISIBLE_PAGES - 2 }, (_, index) => {
          const currentPage = page + index - 1;
          paginationButtonsArr.push({
            key: `page-${currentPage}`,
            value: currentPage,
            type: 'button',
          });
        });

        paginationButtonsArr.push(
          { key: 'ellipsis-end', type: 'ellipsis' },
          { key: `page-${totalPages}`, value: totalPages, type: 'button' },
        );
      }
    }

    return paginationButtonsArr;
  }, [page, totalPages]);

  const isBackDisabled = disabled || page <= 1;
  const isForwardDisabled = disabled || page >= totalPages;

  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2">
        <SelectField
          label="Rows per page"
          options={PAGE_SIZE_SELECT_OPTIONS}
          selectedValue={pageSize.toString()}
          disabled={disabled}
          onChange={(value) => (value ? pagination?.onPageSizeChange(+value) : undefined)}
        />
      </div>
      <Pagination className="justify-start w-fit mx-0">
        <PaginationContent>
          <PaginationItem>
            <DataTablePageLink
              page={1}
              variant="outline"
              disabled={isBackDisabled}
              label="Go to first page"
            >
              <ChevronsLeft className="text-black" />
            </DataTablePageLink>
          </PaginationItem>
          <PaginationItem>
            <DataTablePageLink
              page={page - 1}
              variant="outline"
              disabled={isBackDisabled}
              label="Go to previous page"
            >
              <ChevronLeft className="text-black" />
            </DataTablePageLink>
          </PaginationItem>
          {paginationButtons.map((button) => (
            <DataTablePaginationButtonFactory
              key={button.key}
              type={button.type}
              value={button?.value}
              page={page}
              disabled={disabled}
            />
          ))}
          <PaginationItem>
            <DataTablePageLink
              page={page + 1}
              variant="outline"
              disabled={isForwardDisabled}
              label="Go to next page"
            >
              <ChevronRight className="text-black" />
            </DataTablePageLink>
          </PaginationItem>
          <PaginationItem>
            <DataTablePageLink
              page={totalPages}
              variant="outline"
              disabled={isForwardDisabled}
              label="Go to last page"
            >
              <ChevronsRight className="text-black" />
            </DataTablePageLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};
