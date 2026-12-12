import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { Pagination } from '@/types/pagination';
import { schemasQueryOptions } from '../queries';

export const useGetSchemas = ({ page, pageSize }: Pick<Pagination, 'page' | 'pageSize'>) => {
  return useQuery({
    ...schemasQueryOptions({ page, pageSize }),
    // Keeps headers and pagination in place; the table shows skeleton rows instead.
    placeholderData: keepPreviousData,
  });
};
