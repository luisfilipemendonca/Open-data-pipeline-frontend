import { Button } from '../ui/button';
import { Pagination, PaginationContent, PaginationItem } from '../ui/pagination';
import { ChevronsLeft, ChevronsRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { DataTablePaginationProps, PaginationButtonType } from './types';
import { useMemo } from 'react';
import { DataTablePaginationButtonFactory } from './data-table-pagination-factory';
import { SelectField, type SelectOption } from '../select-field';

const MAX_VISIBLE_PAGES = 5;

const PAGE_SIZE_OPTIONS: SelectOption[] = [
  {
    id: 'option-1',
    value: '10',
    label: '10',
  },
  {
    id: 'option-2',
    value: '20',
    label: '20',
  },
  {
    id: 'option-3',
    value: '50',
    label: '50',
  },
  {
    id: 'option-4',
    value: '100',
    label: '100',
  },
];

export const DataTablePagination = ({ pagination }: DataTablePaginationProps) => {
  const { page, pageSize, totalPages, onPageChange } = pagination;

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

  const isBackDisabled = page <= 1;
  const isForwardDisabled = page >= totalPages;

  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2">
        <SelectField
          label="Rows per page"
          options={PAGE_SIZE_OPTIONS}
          selectedValue={pageSize.toString()}
          onChange={(value) => (value ? pagination?.onPageSizeChange(+value) : undefined)}
        />
      </div>
      <Pagination className="justify-start w-fit mx-0">
        <PaginationContent>
          <PaginationItem>
            <Button
              className="size-9"
              variant="outline"
              disabled={isBackDisabled}
              aria-label="Go to first page"
              onClick={() => onPageChange(1)}
            >
              <ChevronsLeft className="text-black" />
            </Button>
          </PaginationItem>
          <PaginationItem>
            <Button
              className="size-9"
              variant="outline"
              disabled={isBackDisabled}
              aria-label="Go to previous page"
              onClick={() => onPageChange(page - 1)}
            >
              <ChevronLeft className="text-black" />
            </Button>
          </PaginationItem>
          {paginationButtons.map((button) => (
            <DataTablePaginationButtonFactory
              key={button.key}
              type={button.type}
              value={button?.value}
              page={page}
              onPageChange={onPageChange}
            />
          ))}
          <PaginationItem>
            <Button
              className="size-9"
              variant="outline"
              disabled={isForwardDisabled}
              aria-label="Go to next page"
              onClick={() => onPageChange(page + 1)}
            >
              <ChevronRight className="text-black" />
            </Button>
          </PaginationItem>
          <PaginationItem>
            <Button
              className="size-9"
              variant="outline"
              disabled={isForwardDisabled}
              aria-label="Go to last page"
              onClick={() => onPageChange(totalPages)}
            >
              <ChevronsRight className="text-black" />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};
