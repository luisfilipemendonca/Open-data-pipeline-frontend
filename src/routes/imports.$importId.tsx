import { RouteError, RouteNotFound, RoutePending } from '@/components/route-status';
import { ImportDetailsPage } from '@/features/imports/pages/import-details-page';
import { importDetailsQueryOptions } from '@/features/imports/queries';
import { createFileRoute, notFound } from '@tanstack/react-router';

export const Route = createFileRoute('/imports/$importId')({
  params: {
    parse: ({ importId }) => {
      const id = Number(importId);

      if (!Number.isInteger(id) || id <= 0) throw notFound();

      return { importId: id };
    },
    stringify: ({ importId }) => ({ importId: String(importId) }),
  },
  loader: ({ context: { queryClient }, params: { importId } }) =>
    queryClient.query({ ...importDetailsQueryOptions(importId), staleTime: 'static' }),
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: ImportDetailsPage,
});
