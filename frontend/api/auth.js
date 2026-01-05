import { api } from './index';

export const signup = async (userData) => {
  const res = await api.post('/api/auth/register', userData); // <-- changed
  return res.data;
};

export const signin = async (credentials) => {
  const res = await api.post('/api/auth/login', credentials); // <-- changed
  // Store token and user info based on role
  if (res.data.token && res.data.user) {
    // If the logged in account is admin/super_admin, store admin keys and remove user keys
    if (res.data.user.role === 'admin' || res.data.user.role === 'super_admin') {
      localStorage.setItem('adminToken', res.data.token);
      localStorage.setItem('adminUser', JSON.stringify(res.data.user));
      // clear any regular user session to avoid confusion
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } else {
      // Regular user: store regular keys and clear any admin session
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
    }
  }
  return res.data;
};


