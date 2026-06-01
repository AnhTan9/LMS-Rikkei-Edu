import { Outlet, NavLink } from 'react-router-dom';

const MENU_ITEMS = [
  { path: '/', icon: 'dashboard', label: 'Tổng quan' },
  { path: '/users', icon: 'group', label: 'Quản lý Người dùng' },
  { path: '/courses', icon: 'school', label: 'Quản lý Khóa học' },
  { path: '/approvals', icon: 'verified', label: 'Phê duyệt' },
  { path: '/reports', icon: 'analytics', label: 'Báo cáo' },
  { path: '/logs', icon: 'assignment', label: 'Nhật ký Hệ thống' },
  { path: '/settings', icon: 'settings', label: 'Cài đặt' },
];

const Sidebar = () => (
  <nav className="bg-sidebar-bg w-[260px] border-r border-outline-variant/10 shadow-lg flex flex-col h-full py-lg z-20 hidden md:flex shrink-0">
    {/* Header */}
    <div className="px-lg mb-xl flex items-center gap-md">
      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1">
        <span className="material-symbols-outlined text-status-info fill text-[24px]">school</span>
      </div>
      <div>
        <h1 className="font-headline-md text-headline-md font-extrabold text-white leading-tight">Rikkei Edu</h1>
        <p className="font-body-sm text-[12px] text-outline-variant leading-none mt-1">Hệ thống Quản trị LMS</p>
      </div>
    </div>

    {/* Main Nav */}
    <div className="flex-1 overflow-y-auto w-full">
      <ul className="flex flex-col gap-xs w-full">
        {MENU_ITEMS.map((item) => (
          <li key={item.path} className="w-full">
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-md px-md py-sm w-full transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-container text-secondary-fixed border-l-4 border-secondary font-bold translate-x-1'
                    : 'text-on-primary-container/70 hover:text-white hover:bg-primary-container/50 border-transparent border-l-4'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`material-symbols-outlined ${isActive ? 'fill' : ''}`}>{item.icon}</span>
                  <span className="font-label-md text-label-md">{item.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>

    {/* Footer Nav */}
    <div className="mt-auto w-full border-t border-outline-variant/10 pt-md">
      <ul className="flex flex-col gap-xs w-full">
        <li className="w-full">
          <button className="flex items-center gap-md text-on-primary-container/70 hover:text-white px-md py-sm hover:bg-primary-container/50 transition-all duration-200 w-full cursor-pointer border-l-4 border-transparent">
            <span className="material-symbols-outlined">help</span>
            <span className="font-label-md text-label-md">Hỗ trợ</span>
          </button>
        </li>
        <li className="w-full">
          <button className="flex items-center gap-md text-on-primary-container/70 hover:text-white px-md py-sm hover:bg-primary-container/50 transition-all duration-200 w-full cursor-pointer border-l-4 border-transparent">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-label-md text-label-md">Đăng xuất</span>
          </button>
        </li>
      </ul>
    </div>
  </nav>
);

const Header = () => (
  <header className="bg-surface border-b border-border-subtle shadow-sm flex justify-between items-center w-full px-lg py-sm z-10 sticky top-0 min-h-[64px]">
    {/* Search */}
    <div className="flex items-center w-full max-w-md bg-surface-container-low rounded-full px-md py-sm border border-border-subtle focus-within:border-status-info focus-within:ring-1 focus-within:ring-status-info transition-all">
      <span className="material-symbols-outlined text-outline">search</span>
      <input
        type="text"
        placeholder="Tìm kiếm khóa học, học viên..."
        className="w-full bg-transparent border-none outline-none focus:ring-0 text-body-sm font-body-sm text-on-surface ml-sm placeholder:text-outline-variant"
      />
    </div>

    {/* Trailing Actions */}
    <div className="flex items-center gap-md">
      <div className="flex items-center gap-xs mr-md">
        <button className="p-sm rounded-full text-on-surface-variant hover:bg-surface-container-low transition-colors relative cursor-pointer">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-1 right-1 w-2 h-2 bg-status-error rounded-full"></span>
        </button>
        <button className="p-sm rounded-full text-on-surface-variant hover:bg-surface-container-low transition-colors cursor-pointer">
          <span className="material-symbols-outlined">help</span>
        </button>
      </div>
      <div className="flex items-center gap-sm pl-md border-l border-border-subtle cursor-pointer hover:bg-surface-container-low p-sm rounded-lg transition-colors">
        <img alt="Quản trị viên" className="w-8 h-8 rounded-full border border-border-subtle object-cover" src="https://ui-avatars.com/api/?name=Admin+Rikkei&background=e5eeff&color=3B82F6" />
        <div className="hidden lg:block">
          <p className="font-label-sm text-label-sm text-on-surface leading-none mb-[2px]">Admin Rikkei</p>
          <p className="text-[10px] text-outline font-medium">Super Admin</p>
        </div>
        <span className="material-symbols-outlined text-outline text-[20px]">expand_more</span>
      </div>
    </div>
  </header>
);

export default function MainLayout() {
  return (
    <div className="flex h-screen w-full bg-background-main font-body-md overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}