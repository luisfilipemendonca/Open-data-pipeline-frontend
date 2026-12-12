import { useQuery } from '@tanstack/react-query';
import type { Pagination } from '@/types/pagination';
import { schemasQueryOptions } from '../queries';

export const useGetSchemas = ({ page, pageSize }: Pick<Pagination, 'page' | 'pageSize'>) => {
  return useQuery(schemasQueryOptions({ page, pageSize }));
};
