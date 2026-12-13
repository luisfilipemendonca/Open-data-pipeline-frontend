import { useState } from 'react';
import { AppButton } from '../app-button';
import { ConfirmDialog } from '../confirm-dialog';
import type { ConfirmButtonProps } from './types';

const DEFAULT_ERROR_MESSAGE = 'Something went wrong. Try again.';

export const ConfirmButton = ({
  label,
  variant = 'default',
  confirmLabel = label,
  errorMessage = DEFAULT_ERROR_MESSAGE,
  onConfirm,
  ...dialogProps
}: ConfirmButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleOpen = () => {
    setHasError(false);
    setIsOpen(true);
  };

  const handleConfirm = async () => {
    setIsPending(true);
    setHasError(false);

    try {
      await onConfirm();
      setIsOpen(false);
    } catch {
      setHasError(true);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <AppButton variant={variant} onClick={handleOpen}>
        {label}
      </AppButton>
      <ConfirmDialog
        {...dialogProps}
        open={isOpen}
        variant={variant}
        confirmLabel={confirmLabel}
        isPending={isPending}
        errorMessage={hasError ? errorMessage : undefined}
        onConfirm={handleConfirm}
        onCancel={() => setIsOpen(false)}
      />
    </>
  );
};
