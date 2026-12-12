import type { Pagination } from '@/types/pagination';
import type { SchemaDetails } from '../types';

export const queryKeys = {
  all: ['schemas'] as const,
  list: ({ page, pageSize }: Pick<Pagination, 'page' | 'pageSize'>) =>
    ['schemas', { page, pageSize }] as const,
  options: ['schemas', 'options'] as const,
  details: (schemaId: SchemaDetails['id']) => ['schemas', schemaId, 'details'] as const,
};
