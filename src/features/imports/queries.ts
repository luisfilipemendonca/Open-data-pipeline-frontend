import { queryOptions } from '@tanstack/react-query';
import { getImportDetails } from './api';
import { queryKeys } from './constants/query-keys';
import type { Import } from './types';

export const importDetailsQueryOptions = (importId: Import['importId']) =>
  queryOptions({
    queryKey: queryKeys.details(importId),
    queryFn: () => getImportDetails(importId),
  });
