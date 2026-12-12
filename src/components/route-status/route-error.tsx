import { useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { AppButton } from '../app-button';
import { Heading } from '../heading';
import { Text } from '../text';

export const RouteError = ({ error }: ErrorComponentProps) => {
  const router = useRouter();

  return (
    <div role="alert" className="flex flex-col items-start gap-4 p-6">
      <Heading>Something went wrong</Heading>
      <Text>{error instanceof Error ? error.message : 'Unexpected error.'}</Text>
      <AppButton variant="outline" onClick={() => router.invalidate()}>
        Try again
      </AppButton>
    </div>
  );
};
