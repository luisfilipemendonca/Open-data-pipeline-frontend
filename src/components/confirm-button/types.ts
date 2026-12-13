import type { ConfirmDialogProps } from '../confirm-dialog';

export type ConfirmButtonProps = Pick<
  ConfirmDialogProps,
  'title' | 'description' | 'confirmLabel' | 'pendingLabel' | 'cancelLabel' | 'variant'
> & {
  label: string;
  errorMessage?: string;
  onConfirm: () => Promise<unknown>;
};
