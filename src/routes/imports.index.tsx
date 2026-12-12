import { ImportsPage } from '@/features/imports/pages/imports-page';
import { DEFAULT_PAGINATION_SEARCH, validatePaginationSearch } from '@/lib/pagination';
import { createFileRoute, stripSearchParams } from '@tanstack/react-router';

export const Route = createFileRoute('/imports/')({
  validateSearch: validatePaginationSearch,
  search: { middlewares: [stripSearchParams(DEFAULT_PAGINATION_SEARCH)] },
  component: ImportsPage,
});
