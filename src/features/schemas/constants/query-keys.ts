import type { SchemaDetails } from '../types';

export const queryKeys = {
  all: ['schemas'] as const,
  details: (schemaId: SchemaDetails['id']) => ['schemas', schemaId, 'details'] as const,
};
