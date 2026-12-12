import { SchemasPage } from '@/features/schemas/pages/schemas-page';
import { DEFAULT_PAGINATION_SEARCH, validatePaginationSearch } from '@/lib/pagination';
import { createFileRoute, stripSearchParams } from '@tanstack/react-router';

export const Route = createFileRoute('/schemas/')({
  validateSearch: validatePaginationSearch,
  search: { middlewares: [stripSearchParams(DEFAULT_PAGINATION_SEARCH)] },
  component: SchemasPage,
});
