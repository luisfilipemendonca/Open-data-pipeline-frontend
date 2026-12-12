import { queryOptions } from '@tanstack/react-query';
import type { Pagination } from '@/types/pagination';
import { getSchemaDetails, getSchemas, getSchemasOptions } from './api';
import { queryKeys } from './constants/query-keys';
import type { SchemaDetails } from './types';

export const schemasQueryOptions = ({ page, pageSize }: Pick<Pagination, 'page' | 'pageSize'>) =>
  queryOptions({
    queryKey: queryKeys.list({ page, pageSize }),
    queryFn: () => getSchemas({ page, pageSize }),
  });

export const schemaDetailsQueryOptions = (schemaId: SchemaDetails['id']) =>
  queryOptions({
    queryKey: queryKeys.details(schemaId),
    queryFn: () => getSchemaDetails(schemaId),
  });

export const schemasOptionsQueryOptions = () =>
  queryOptions({
    queryKey: queryKeys.options,
    queryFn: getSchemasOptions,
  });
