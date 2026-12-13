import type { Pagination } from '@/types/pagination';
import type { Import } from '../types';

export const queryKeys = {
  all: ['imports'] as const,
  list: ({ page, pageSize }: Pick<Pagination, 'page' | 'pageSize'>) =>
    ['imports', { page, pageSize }] as const,
  byId: (importId: Import['importId']) => ['imports', importId] as const,
  details: (importId: Import['importId']) => [...queryKeys.byId(importId), 'details'] as const,
  allImportRows: (importId: Import['importId']) => [...queryKeys.byId(importId), 'rows'] as const,
  importRows: ({
    importId,
    page,
    pageSize,
  }: Pick<Pagination, 'page' | 'pageSize'> & Pick<Import, 'importId'>) =>
    [...queryKeys.allImportRows(importId), { page, pageSize }] as const,
};
