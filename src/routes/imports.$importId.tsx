import { RouteError, RouteNotFound, RoutePending } from '@/components/route-status';
import { ImportDetailsPage } from '@/features/imports/pages/import-details-page';
import { importDetailsQueryOptions, importRowsQueryOptions } from '@/features/imports/queries';
import { DEFAULT_PAGINATION_SEARCH, validatePaginationSearch } from '@/lib/pagination';
import { noop } from '@tanstack/react-query';
import { createFileRoute, notFound, stripSearchParams } from '@tanstack/react-router';

export const Route = createFileRoute('/imports/$importId')({
  params: {
    parse: ({ importId }) => {
      const id = Number(importId);

      if (!Number.isInteger(id) || id <= 0) throw notFound();

      return { importId: id };
    },
    stringify: ({ importId }) => ({ importId: String(importId) }),
  },
  validateSearch: validatePaginationSearch,
  search: { middlewares: [stripSearchParams(DEFAULT_PAGINATION_SEARCH)] },
  loaderDeps: ({ search: { page, pageSize } }) => ({ page, pageSize }),
  loader: ({ context: { queryClient }, params: { importId }, deps: { page, pageSize } }) => {
    // Start loading the rows page without blocking navigation: the table shows its own state.
    queryClient
      .query({ ...importRowsQueryOptions({ importId, page, pageSize }), staleTime: 'static' })
      .catch(noop);

    return queryClient.query({ ...importDetailsQueryOptions(importId), staleTime: 'static' });
  },
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: ImportDetailsPage,
});
