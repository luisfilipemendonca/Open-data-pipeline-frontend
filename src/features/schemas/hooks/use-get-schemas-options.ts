import { useQuery } from '@tanstack/react-query';
import { schemasOptionsQueryOptions } from '../queries';

export const useGetSchemasOptions = () => {
  return useQuery(schemasOptionsQueryOptions());
};
