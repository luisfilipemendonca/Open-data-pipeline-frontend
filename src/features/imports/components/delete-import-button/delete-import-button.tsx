import { ConfirmButton } from '@/components/confirm-button';
import { useNavigate } from '@tanstack/react-router';
import { useDeleteImport } from '../../hooks/use-delete-import';
import type { DeleteImportButtonProps } from './types';

export const DeleteImportButton = ({ importId, fileName }: DeleteImportButtonProps) => {
  const { mutateAsync: deleteImport } = useDeleteImport();
  const navigate = useNavigate();

  const handleConfirm = async () => {
    await deleteImport(importId);
    await navigate({ to: '/imports' });
  };

  return (
    <ConfirmButton
      label="Delete"
      variant="destructive"
      title="Delete import"
      description={`"${fileName}" and all its records will be permanently deleted.`}
      pendingLabel="Deleting…"
      errorMessage="Could not delete the import. Try again."
      onConfirm={handleConfirm}
    />
  );
};
