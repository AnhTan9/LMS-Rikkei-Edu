import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-surface-container-lowest antialiased text-on-surface">
      <Outlet />
    </div>
  );
}