import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { apiClient } from '../api/client';

export const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
  
  // Available modes: 'RENTER' (Locatário) or 'OWNER' (Locador)
  currentMode: 'RENTER',

  toggleMode: () => {
    set((state) => ({
      currentMode: state.currentMode === 'RENTER' ? 'OWNER' : 'RENTER'
    }));
  },

  restoreSession: async () => {
    try {
      const token = await SecureStore.getItemAsync('locar_jwt');
      if (token) {
        set({ token });
        await get().fetchProfile();
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      set({ isLoading: false });
    }
  },

  login: async (email, password) => {
    try {
      set({ isLoading: true, error: null });
      const response = await apiClient.post('/auth/login', { email, password });
      
      const { token, user } = response.data;
      await SecureStore.setItemAsync('locar_jwt', token);
      
      set({ 
        token, 
        user, 
        isAuthenticated: true, 
        isLoading: false 
      });
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Erro ao realizar login', 
        isLoading: false 
      });
      throw error;
    }
  },

  register: async (data) => {
    try {
      set({ isLoading: true, error: null });
      const response = await apiClient.post('/auth/register', data);
      
      const { token, user } = response.data;
      await SecureStore.setItemAsync('locar_jwt', token);
      
      set({ 
        token, 
        user, 
        isAuthenticated: true, 
        isLoading: false 
      });
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Erro ao cadastrar', 
        isLoading: false 
      });
      throw error;
    }
  },

  fetchProfile: async () => {
    try {
      const response = await apiClient.get('/users/me');
      set({ 
        user: response.data, 
        isAuthenticated: true,
        isLoading: false 
      });
    } catch (error) {
      await SecureStore.deleteItemAsync('locar_jwt');
      set({ 
        user: null, 
        token: null, 
        isAuthenticated: false, 
        isLoading: false 
      });
    }
  },

  logout: async () => {
    await SecureStore.deleteItemAsync('locar_jwt');
    set({ 
      user: null, 
      token: null, 
      isAuthenticated: false,
      currentMode: 'RENTER'
    });
  }
}));
