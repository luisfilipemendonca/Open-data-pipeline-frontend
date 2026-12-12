import { DEFAULT_PAGINATION_SEARCH } from '@/lib/pagination';
import type { Pagination } from '@/types/pagination';
import { useNavigate, useSearch } from '@tanstack/react-router';

export const usePagination = () => {
  const search = useSearch({ strict: false });
  const navigate = useNavigate();

  const currentPage = search.page ?? DEFAULT_PAGINATION_SEARCH.page;
  const currentPageSize = search.pageSize ?? DEFAULT_PAGINATION_SEARCH.pageSize;

  const handlePageSizeChange = (pageSize: number) => {
    navigate({
      to: '.',
      search: (prev) => ({ ...prev, page: 1, pageSize }),
      replace: true,
    });
  };

  const processPagination = (pagination: Pagination | undefined) => {
    if (!pagination) return undefined;

    return {
      ...pagination,
      onPageSizeChange: handlePageSizeChange,
    };
  };

  return {
    currentPage,
    currentPageSize,
    processPagination,
  };
};
