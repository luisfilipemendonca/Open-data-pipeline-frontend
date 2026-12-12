import { queryOptions } from '@tanstack/react-query';
import { getSchemaDetails } from './api';
import { queryKeys } from './constants/query-keys';
import type { SchemaDetails } from './types';

export const schemaDetailsQueryOptions = (schemaId: SchemaDetails['id']) =>
  queryOptions({
    queryKey: queryKeys.details(schemaId),
    queryFn: () => getSchemaDetails(schemaId),
  });
