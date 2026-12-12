import { AppBadge } from '@/components/app-badge';
import { AppBullet } from '@/components/app-bullet';
import { importStatusConfig } from '../../constants/import-status';
import type { ImportStatusBadgeProps } from './types';

export const ImportStatusBadge = ({ status, size = 'sm' }: ImportStatusBadgeProps) => {
  const { label, bulletVariant } = importStatusConfig[status];

  return (
    <AppBadge
      size={size}
      variant={status === 'failed' ? 'destructive' : 'outline'}
      className="flex items-center gap-2"
    >
      <AppBullet variant={bulletVariant} />
      {label}
    </AppBadge>
  );
};
