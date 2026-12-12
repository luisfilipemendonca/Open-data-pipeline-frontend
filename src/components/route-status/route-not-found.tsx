import { Link } from '@tanstack/react-router';
import { Heading } from '../heading';
import { Text } from '../text';

export const RouteNotFound = () => {
  return (
    <div className="flex flex-col items-start gap-4 p-6">
      <Heading>Page not found</Heading>
      <Text>The page you are looking for does not exist.</Text>
      <Link to="/" className="underline">
        Go back home
      </Link>
    </div>
  );
};
