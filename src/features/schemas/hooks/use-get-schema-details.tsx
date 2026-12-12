import { useSuspenseQuery } from '@tanstack/react-query';
import { schemaDetailsQueryOptions } from '../queries';
import type { SchemaDetails } from '../types';

export const useGetSchemaDetails = (schemaId: SchemaDetails['id']) => {
  return useSuspenseQuery(schemaDetailsQueryOptions(schemaId));
};
