import { act, render, waitFor } from '@testing-library/react';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { describe, expect, it } from 'vitest';
import { validatePaginationSearch } from '@/lib/pagination';
import type { Pagination } from '@/types/pagination';
import { usePagination } from './use-pagination';

type UsePaginationResult = ReturnType<typeof usePagination>;

const API_PAGINATION: Pagination = {
  page: 2,
  pageSize: 20,
  totalPages: 5,
  total: 100,
  hasNextPage: true,
};

/** Renders `usePagination` inside a memory router whose route validates pagination like the real ones. */
const renderUsePagination = async (initialUrl = '/') => {
  const hook: { current?: UsePaginationResult } = {};

  const rootRoute = createRootRoute();
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    validateSearch: validatePaginationSearch,
    component: () => {
      hook.current = usePagination();
      return null;
    },
  });

  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: [initialUrl] }),
  });

  render(<RouterProvider router={router} />);
  await waitFor(() => expect(hook.current).toBeDefined());

  return {
    router,
    result: () => hook.current as UsePaginationResult,
  };
};

describe('usePagination', () => {
  it('uses the default page and page size when the URL has none', async () => {
    const { result } = await renderUsePagination();

    expect(result().currentPage).toBe(1);
    expect(result().currentPageSize).toBe(10);
  });

  it('reads page and page size from the URL', async () => {
    const { result } = await renderUsePagination('/?page=3&pageSize=20');

    expect(result().currentPage).toBe(3);
    expect(result().currentPageSize).toBe(20);
  });

  it('falls back to the defaults when the URL values are invalid', async () => {
    const { result } = await renderUsePagination('/?page=-1&pageSize=15');

    expect(result().currentPage).toBe(1);
    expect(result().currentPageSize).toBe(10);
  });

  describe('processPagination', () => {
    it('returns undefined while there is no pagination from the API', async () => {
      const { result } = await renderUsePagination();

      expect(result().processPagination(undefined)).toBeUndefined();
    });

    it('keeps the API totals but takes page and page size from the URL', async () => {
      const { result } = await renderUsePagination('/?page=3&pageSize=50');

      expect(result().processPagination(API_PAGINATION)).toMatchObject({
        page: 3,
        pageSize: 50,
        totalPages: 5,
        total: 100,
        hasNextPage: true,
      });
    });

    it('changes the page size, goes back to page 1 and replaces the history entry', async () => {
      const { router, result } = await renderUsePagination('/?page=3&pageSize=20');
      const historyLength = router.history.length;

      await act(async () => {
        result().processPagination(API_PAGINATION)?.onPageSizeChange(50);
      });

      await waitFor(() => expect(result().currentPageSize).toBe(50));
      expect(result().currentPage).toBe(1);
      expect(router.state.location.search).toEqual({ page: 1, pageSize: 50 });
      expect(router.history.length).toBe(historyLength);
    });
  });
});
