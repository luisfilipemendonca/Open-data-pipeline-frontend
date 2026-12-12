import { queryOptions } from '@tanstack/react-query';
import type { Pagination } from '@/types/pagination';
import { getImportDetails, getImportRows } from './api';
import { queryKeys } from './constants/query-keys';
import type { Import } from './types';

export const importDetailsQueryOptions = (importId: Import['importId']) =>
  queryOptions({
    queryKey: queryKeys.details(importId),
    queryFn: () => getImportDetails(importId),
  });

export const importRowsQueryOptions = ({
  importId,
  page,
  pageSize,
}: Pick<Pagination, 'page' | 'pageSize'> & Pick<Import, 'importId'>) =>
  queryOptions({
    queryKey: queryKeys.importRows({ importId, page, pageSize }),
    queryFn: () => getImportRows({ importId, page, pageSize }),
  });
