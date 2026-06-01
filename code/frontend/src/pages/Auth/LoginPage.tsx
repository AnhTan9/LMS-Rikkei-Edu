import { User, Lock, GraduationCap } from 'lucide-react';

const ICON_SIZE = {
  md: 20,
  xl: 28,
} as const;

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full">
      {/* Cột trái: Illustration / Branding (Ẩn trên màn hình nhỏ) */}
      <div className="hidden lg:flex lg:w-1/2 bg-sidebar-bg flex-col items-center justify-center p-xl relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-lg h-lg bg-status-info opacity-20 rounded-full blur-2xl" />
        <div className="absolute bottom-20 right-10 w-xl h-xl bg-secondary opacity-20 rounded-full blur-2xl" />
        
        <div className="z-10 text-center max-w-md">
          {/* Tạm dùng thẻ div làm placeholder cho ảnh, bạn có thể thay bằng thẻ img sau */}
          <div className="w-full h-64 bg-surface-tint/20 mb-xl rounded-xl shadow-lg border border-border-subtle/20 flex items-center justify-center">
            <span className="text-surface-dim font-medium">Illustration Placeholder</span>
          </div>
          
          <h2 className="font-headline-lg text-headline-lg text-surface-container-lowest mb-sm">
            Hệ thống quản lý học tập
          </h2>
          <p className="font-body-md text-body-md text-surface-variant">
            Nền tảng đào tạo toàn diện, giúp quản lý khóa học, học viên và theo dõi tiến độ một cách hiệu quả.
          </p>
          
          <div className="mt-xl flex justify-center space-x-sm">
            <div className="w-sm h-sm rounded-full bg-surface-container-lowest" />
            <div className="w-sm h-sm rounded-full bg-surface-variant opacity-50" />
            <div className="w-sm h-sm rounded-full bg-surface-variant opacity-50" />
          </div>
        </div>
      </div>

      {/* Cột phải: Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-md sm:px-xl py-xl bg-surface-container-lowest">
        <div className="w-full max-w-md mx-auto">
          
          {/* Logo & Brand Header */}
          <div className="flex flex-col items-center mb-xl">
            <div className="h-12 w-12 bg-sidebar-bg rounded-lg flex items-center justify-center mb-md shadow-sm">
              <GraduationCap size={ICON_SIZE.xl} className="text-surface-container-lowest" />
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface text-center mb-xs">
              Chào mừng trở lại!
            </h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant text-center">
              Đăng nhập để tiếp tục với Rikkei Edu LMS
            </p>
          </div>

          {/* Form đăng nhập */}
          <form className="space-y-lg">
            <div>
              <div className="relative rounded-lg shadow-sm border border-border-subtle focus-within:border-status-info focus-within:ring-1 focus-within:ring-status-info transition-colors bg-surface-container-lowest">
                <div className="absolute inset-y-0 left-0 pl-md flex items-center pointer-events-none text-outline">
                  <User size={ICON_SIZE.md} />
                </div>
                <input
                  className="block w-full pl-12 pr-sm py-3 font-body-md text-body-md bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline-variant outline-none"
                  id="email"
                  name="email"
                  placeholder="Email"
                  required
                  type="email"
                />
              </div>
            </div>

            <div>
              <div className="relative rounded-lg shadow-sm border border-border-subtle focus-within:border-status-info focus-within:ring-1 focus-within:ring-status-info transition-colors bg-surface-container-lowest">
                <div className="absolute inset-y-0 left-0 pl-md flex items-center pointer-events-none text-outline">
                  <Lock size={ICON_SIZE.md} />
                </div>
                <input
                  className="block w-full pl-12 pr-sm py-3 font-body-md text-body-md bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline-variant outline-none"
                  id="password"
                  name="password"
                  placeholder="Mật khẩu"
                  required
                  type="password"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  className="h-4 w-4 rounded border-border-subtle text-sidebar-bg focus:ring-sidebar-bg"
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                />
                <label className="ml-sm block font-body-sm text-body-sm text-on-surface-variant" htmlFor="remember-me">
                  Ghi nhớ đăng nhập
                </label>
              </div>
              <div className="text-sm">
                <a className="font-label-md text-label-md text-status-info hover:text-on-tertiary-fixed-variant transition-colors" href="#forgot">
                  Quên mật khẩu?
                </a>
              </div>
            </div>

            <div>
              <button
                className="w-full flex justify-center items-center py-3 px-md border border-transparent rounded-lg shadow-sm font-label-md text-label-md text-surface-container-lowest bg-sidebar-bg hover:bg-on-surface focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sidebar-bg transition-colors duration-200 cursor-pointer"
                type="button"
              >
                Đăng nhập
              </button>
            </div>
          </form>

          {/* Footer Info */}
          <div className="mt-xl text-center">
            <p className="font-label-sm text-label-sm text-outline mt-lg">
              © 2024 Rikkei Edu. All rights reserved. <br />
              <a className="hover:text-status-info transition-colors" href="#support">Hỗ trợ kỹ thuật</a> | <a className="hover:text-status-info transition-colors" href="#privacy">Chính sách bảo mật</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}