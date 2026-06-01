import axios from 'axios';

// Khởi tạo instance axios với Base URL lấy từ file .env
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Tự động gắn Token trước khi gửi API
axiosInstance.interceptors.request.use(
  (config) => {
    // Lấy token từ localStorage (hoặc Zustand store)
    const token = localStorage.getItem('access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Xử lý lỗi trả về từ Backend
axiosInstance.interceptors.response.use(
  (response) => {
    return response.data; // Trả về luôn data, bỏ qua vỏ bọc của axios
  },
  (error) => {
    // Nếu lỗi 401 (Hết hạn Token hoặc chưa đăng nhập)
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('access_token');
      // Đá người dùng ra trang login (Nên xử lý linh hoạt hơn trong thực tế)
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;