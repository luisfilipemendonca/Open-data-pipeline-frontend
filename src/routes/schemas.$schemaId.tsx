import { RouteError, RouteNotFound, RoutePending } from '@/components/route-status';
import { SchemasDetailsPage } from '@/features/schemas/pages/schemas-details-page';
import { schemaDetailsQueryOptions } from '@/features/schemas/queries';
import { createFileRoute, notFound } from '@tanstack/react-router';

export const Route = createFileRoute('/schemas/$schemaId')({
  params: {
    parse: ({ schemaId }) => {
      const id = Number(schemaId);

      if (!Number.isInteger(id) || id <= 0) throw notFound();

      return { schemaId: id };
    },
    stringify: ({ schemaId }) => ({ schemaId: String(schemaId) }),
  },
  loader: ({ context: { queryClient }, params: { schemaId } }) =>
    queryClient.query({ ...schemaDetailsQueryOptions(schemaId), staleTime: 'static' }),
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: SchemasDetailsPage,
});
