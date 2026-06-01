import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import DashboardPage from '@/pages/Admin/DashboardPage';
import LoginPage from '@/pages/Auth/LoginPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />, // Layout cho người dùng đã đăng nhập (Có Sidebar + Header)
    children: [
      { index: true, element: <DashboardPage /> },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />, // Layout cho trang login (Trống trơn)
    children: [
      { path: 'login', element: <LoginPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}