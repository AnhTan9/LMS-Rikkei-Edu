import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: !!localStorage.getItem('access_token'),
  user: null, // Trong thực tế, bạn sẽ parse thông tin user từ token hoặc localStorage
  token: localStorage.getItem('access_token'),

  // Hàm gọi khi đăng nhập thành công
  login: (user, token) => {
    localStorage.setItem('access_token', token);
    set({ isAuthenticated: true, user, token });
  },

  // Hàm gọi khi bấm Đăng xuất
  logout: () => {
    localStorage.removeItem('access_token');
    set({ isAuthenticated: false, user: null, token: null });
  },
}));