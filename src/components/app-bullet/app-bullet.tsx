import { cva } from 'class-variance-authority';
import { cn } from 'cn';
import type { AppBulletProps } from './types';

const appBulletVariants = cva('size-1.5 shrink-0 rounded-full', {
  variants: {
    variant: {
      neutral: 'bg-slate-400',
      info: 'bg-blue-600',
      success: 'bg-green-600',
      warning: 'bg-amber-500',
      danger: 'bg-red-600',
    },
  },
});

export const AppBullet = ({ variant = 'neutral', className }: AppBulletProps) => {
  return <span aria-hidden="true" className={cn(appBulletVariants({ variant }), className)} />;
};
