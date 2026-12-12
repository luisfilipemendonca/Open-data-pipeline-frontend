import { Link } from '@tanstack/react-router';
import { cn } from 'cn';
import { Button } from '../ui/button';
import type { DataTablePageLinkProps } from './types';

export const DataTablePageLink = ({
  page,
  isActive = false,
  disabled = false,
  variant = 'ghost',
  label,
  children,
}: DataTablePageLinkProps) => {
  const className = cn('size-9', isActive && 'bg-muted');

  if (disabled) {
    return (
      <Button className={className} variant={variant} aria-label={label} disabled>
        {children}
      </Button>
    );
  }

  return (
    <Button
      className={className}
      variant={variant}
      nativeButton={false}
      render={
        <Link
          to="."
          search={(prev) => ({ ...prev, page })}
          aria-label={label}
          aria-current={isActive ? 'page' : undefined}
        />
      }
    >
      {children}
    </Button>
  );
};
