import { lazy } from 'react';
import { Navigate, createBrowserRouter, RouterProvider } from 'react-router-dom';

// Vistas lazy-loaded
const HomeView = lazy(() => import('@/features/home/HomeView'));
const InventoryView = lazy(() => import('@/features/inventory/InventoryView'));
const AdviceView = lazy(() => import('@/features/tips/TipsView'));
const ProfileView = lazy(() => import('@/features/profile/ProfileView'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeView />,
  },
  {
    path: '/inventario',
    element: <InventoryView />,
  },
  {
    path: '/consejos',
    element: <AdviceView />,
  },
  {
    path: '/perfil',
    element: <ProfileView />,
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
