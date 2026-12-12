import { QueryClient } from '@tanstack/react-query';
import { HttpStatusCode, isAxiosError } from 'axios';

const MAX_QUERY_RETRIES = 3;
const DEFAULT_STALE_TIME_MS = 30_000;

/** Client errors that can succeed when the same request is sent again. */
const RETRYABLE_CLIENT_ERRORS: ReadonlySet<number> = new Set([
  HttpStatusCode.RequestTimeout,
  HttpStatusCode.TooManyRequests,
]);

const isNonRetryableClientError = (status: number) =>
  status >= HttpStatusCode.BadRequest &&
  status < HttpStatusCode.InternalServerError &&
  !RETRYABLE_CLIENT_ERRORS.has(status);

/**
 * Retries network errors and server errors (5xx, 408, 429).
 * Other 4xx errors fail immediately: sending the same request again gives the same answer.
 */
const shouldRetryQuery = (failureCount: number, error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status !== undefined && isNonRetryableClientError(status)) return false;

  return failureCount < MAX_QUERY_RETRIES;
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: DEFAULT_STALE_TIME_MS,
      retry: shouldRetryQuery,
    },
  },
});
