import { Skeleton } from '../ui/skeleton';
import type { AppSkeletonProps } from './types';

export const AppSkeleton = ({ className }: AppSkeletonProps) => {
  return <Skeleton className={className} />;
};
