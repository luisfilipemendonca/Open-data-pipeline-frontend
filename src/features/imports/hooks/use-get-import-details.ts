import { useSuspenseQuery } from '@tanstack/react-query';
import { importDetailsQueryOptions } from '../queries';
import type { Import } from '../types';

export const useGetImportDetails = (importId: Import['importId']) => {
  return useSuspenseQuery(importDetailsQueryOptions(importId));
};
