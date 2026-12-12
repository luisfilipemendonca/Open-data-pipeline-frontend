import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { Pagination } from '@/types/pagination';
import { importRowsQueryOptions } from '../queries';
import type { Import } from '../types';

type UseGetImportRowsProps = Pick<Pagination, 'page' | 'pageSize'> & {
  importId: Import['importId'];
};

export const useGetImportRows = ({ importId, page, pageSize }: UseGetImportRowsProps) => {
  return useQuery({
    ...importRowsQueryOptions({ importId, page, pageSize }),
    // Keeps headers and pagination in place; the table shows skeleton rows instead.
    placeholderData: keepPreviousData,
  });
};
