import type { AppBulletVariants } from '@/components/app-bullet';
import type { ImportStatus } from '../types';

export const importStatusConfig: Record<
  ImportStatus,
  { label: string; bulletVariant: AppBulletVariants }
> = {
  pending: { label: 'Pending', bulletVariant: 'neutral' },
  processing: { label: 'Processing', bulletVariant: 'info' },
  completed: { label: 'Completed', bulletVariant: 'success' },
  completed_with_errors: { label: 'Completed with errors', bulletVariant: 'warning' },
  failed: { label: 'Failed', bulletVariant: 'danger' },
};
