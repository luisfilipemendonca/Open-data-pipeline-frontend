import { useState } from 'react';

type UseConfirmDialogOptions = {
  onClosed?: () => void;
};

export const useConfirmDialog = <T>({ onClosed }: UseConfirmDialogOptions = {}) => {
  const [item, setItem] = useState<T | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const requestConfirm = (value: T) => {
    setItem(value);
    setIsOpen(true);
  };

  const close = () => setIsOpen(false);

  // Runs after the close animation, so the dialog content doesn't go blank while fading out.
  const handleClosed = () => {
    setItem(null);
    onClosed?.();
  };

  return {
    item,
    requestConfirm,
    close,
    dialogProps: { open: isOpen, onCancel: close, onClosed: handleClosed },
  };
};
