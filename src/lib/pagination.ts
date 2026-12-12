import type { SearchSchemaInput } from '@tanstack/react-router';

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

export type PaginationSearch = {
  page: number;
  pageSize: number;
};

export const DEFAULT_PAGINATION_SEARCH: PaginationSearch = {
  page: 1,
  pageSize: PAGE_SIZE_OPTIONS[0],
};

const toPositiveInteger = (value: unknown): number | undefined => {
  const number = Number(value);

  return Number.isInteger(number) && number > 0 ? number : undefined;
};

/**
 * Validates `page` and `pageSize` from the URL search params.
 * Invalid or missing values fall back to the defaults.
 */
export const validatePaginationSearch = (
  search: { page?: unknown; pageSize?: unknown } & SearchSchemaInput,
): PaginationSearch => {
  const page = toPositiveInteger(search.page) ?? DEFAULT_PAGINATION_SEARCH.page;
  const pageSize = toPositiveInteger(search.pageSize);
  const isValidPageSize =
    pageSize !== undefined && (PAGE_SIZE_OPTIONS as readonly number[]).includes(pageSize);

  return {
    page,
    pageSize: isValidPageSize ? pageSize : DEFAULT_PAGINATION_SEARCH.pageSize,
  };
};
