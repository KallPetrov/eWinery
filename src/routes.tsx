import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { MainLayout } from '@/layouts/MainLayout';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

// Lazy load components for better performance
const InventoryDashboard = lazy(() => import('@/components/inventory/InventoryDashboard'));
const InventoryItemDetail = lazy(() => import('@/components/inventory/InventoryItemDetail'));
const InventoryItemForm = lazy(() => import('@/components/inventory/InventoryItemForm'));

// Create a loading component for lazy loading
const LoadingFallback = () => (
  <div className="flex items-center justify-center h-[80vh]">
    <LoadingSpinner className="h-12 w-12" />
  </div>
);

// Create a wrapper component to handle lazy loading
const LazyComponent = ({ component: Component, ...props }: any) => (
  <Suspense fallback={<LoadingFallback />}>
    <Component {...props} />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Navigate to="/inventory" replace />,
      },
      {
        path: '/inventory',
        element: <LazyComponent component={InventoryDashboard} />,
        children: [
          {
            path: 'new',
            element: <LazyComponent component={InventoryItemForm} />,
          },
          {
            path: ':id',
            element: <LazyComponent component={InventoryItemDetail} />,
          },
          {
            path: ':id/edit',
            element: <LazyComponent component={InventoryItemForm} isEditing />,
          },
        ],
      },
      // Add more routes here as needed
    ],
  },
]);

// This function can be used to programmatically navigate
export const navigateTo = (path: string) => {
  window.location.href = path;
};
