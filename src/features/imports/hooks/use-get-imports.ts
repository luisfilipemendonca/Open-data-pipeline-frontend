import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { Pagination } from '@/types/pagination';
import { importsQueryOptions } from '../queries';

export const useGetImports = ({ page, pageSize }: Pick<Pagination, 'page' | 'pageSize'>) => {
  return useQuery({
    ...importsQueryOptions({ page, pageSize }),
    // Keeps headers and pagination in place; the table shows skeleton rows instead.
    placeholderData: keepPreviousData,
  });
};
