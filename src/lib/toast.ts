import { toast } from 'sonner';

/** Proxy over the toast library, so it can be swapped without touching callers. */
export const notify = {
  success: (message: string) => toast.success(message),
  error: (message: string) => toast.error(message),
};
