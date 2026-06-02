import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '../services/authService.js';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      // Register
      register: async (data) => {
        set({ loading: true, error: null });
        try {
          const res = await authService.register(data);
          const { user, accessToken } = res.data;
          localStorage.setItem('accessToken', accessToken);
          set({ user, isAuthenticated: true, loading: false });
          return { success: true };
        } catch (err) {
          const message = err.response?.data?.message || 'Registration failed';
          set({ error: message, loading: false });
          return { success: false, message };
        }
      },

      // Login
      login: async (data) => {
        set({ loading: true, error: null });
        try {
          const res = await authService.login(data);
          const { user, accessToken } = res.data;
          localStorage.setItem('accessToken', accessToken);
          set({ user, isAuthenticated: true, loading: false });
          return { success: true, user };
        } catch (err) {
          const message = err.response?.data?.message || 'Login failed';
          set({ error: message, loading: false });
          return { success: false, message };
        }
      },

      // Logout
      logout: async () => {
        try {
          await authService.logout();
        } catch {}
        localStorage.removeItem('accessToken');
        set({ user: null, isAuthenticated: false });
      },

      // Fetch current user
      fetchMe: async () => {
        set({ loading: true });
        try {
          const res = await authService.getMe();
          set({ user: res.data.user, isAuthenticated: true, loading: false });
        } catch {
          set({ user: null, isAuthenticated: false, loading: false });
        }
      },

      // Update profile
      updateProfile: async (data) => {
        set({ loading: true, error: null });
        try {
          const res = await authService.updateProfile(data);
          set({ user: res.data.user, loading: false });
          return { success: true };
        } catch (err) {
          const message = err.response?.data?.message || 'Update failed';
          set({ error: message, loading: false });
          return { success: false, message };
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

export default useAuthStore;
