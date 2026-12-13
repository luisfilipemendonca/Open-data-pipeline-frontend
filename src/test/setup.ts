import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// jsdom doesn't implement scrolling; the router calls it on navigation.
window.scrollTo = () => {};

// Vitest globals are off, so Testing Library can't register its automatic cleanup.
afterEach(() => {
  cleanup();
});
