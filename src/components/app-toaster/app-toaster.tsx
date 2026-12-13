import { Toaster } from '../ui/sonner';

// The app has no theme switcher yet, so the toaster follows the light theme instead of the OS setting.
export const AppToaster = () => {
  return <Toaster position="bottom-right" theme="light" />;
};
