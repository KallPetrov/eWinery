import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import MainLayout from '@/layouts/MainLayout';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

// Lazy load page components
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Inventory = lazy(() => import('@/pages/Inventory'));
const Production = lazy(() => import('@/pages/Production'));
const QualityControl = lazy(() => import('@/pages/QualityControl'));
const Reports = lazy(() => import('@/pages/Reports'));
const Admin = lazy(() => import('@/pages/Admin'));
const Settings = lazy(() => import('@/pages/Settings'));
const ParcelDetail = lazy(() => import('@/pages/ParcelDetail'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-screen">
    <LoadingSpinner />
  </div>
);

const LazyRoute = ({ element: Element }: { element: React.ElementType }) => (
  <Suspense fallback={<LoadingFallback />}>
    <Element />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: '/', element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <LazyRoute element={Dashboard} /> },
      { path: 'inventory', element: <LazyRoute element={Inventory} /> },
      { path: 'production', element: <LazyRoute element={Production} /> },
      { path: 'quality-control', element: <LazyRoute element={QualityControl} /> },
      { path: 'reports', element: <LazyRoute element={Reports} /> },
      { path: 'admin', element: <LazyRoute element={Admin} /> },
      { path: 'settings', element: <LazyRoute element={Settings} /> },
      { path: 'parcels/:id', element: <LazyRoute element={ParcelDetail} /> },
    ],
  },
]);
