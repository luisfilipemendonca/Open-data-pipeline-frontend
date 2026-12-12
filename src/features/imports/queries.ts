import { queryOptions } from '@tanstack/react-query';
import type { Pagination } from '@/types/pagination';
import { getImportDetails, getImportRows, getImports, getSchemasOptions } from './api';
import { queryKeys } from './constants/query-keys';
import type { Import } from './types';

export const importsQueryOptions = ({ page, pageSize }: Pick<Pagination, 'page' | 'pageSize'>) =>
  queryOptions({
    queryKey: queryKeys.list({ page, pageSize }),
    queryFn: () => getImports({ page, pageSize }),
  });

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

export const schemasOptionsQueryOptions = () =>
  queryOptions({
    queryKey: queryKeys.schemasOptions,
    queryFn: getSchemasOptions,
  });
