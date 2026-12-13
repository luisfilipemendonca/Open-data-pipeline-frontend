import { AppSidebar } from '@/components/app-sidebar';
import { AppToaster } from '@/components/app-toaster';
import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';

export type RouterContext = {
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  component: () => (
    <div className="bg-linear-to-b from-slate-100/50 to-slate-0 min-h-screen flex">
      <AppSidebar />
      <div className="flex-1 py-4 px-6">
        <Outlet />
      </div>
      <AppToaster />
    </div>
  ),
});
