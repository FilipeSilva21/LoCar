import { create } from 'zustand';
import { Appearance } from 'react-native';

// Detecta o tema do sistema ou fallback para 'light'
const systemTheme = Appearance.getColorScheme() || 'light';

export const useThemeStore = create((set, get) => ({
  mode: systemTheme, // 'light' ou 'dark'

  toggleTheme: () => {
    set((state) => ({
      mode: state.mode === 'light' ? 'dark' : 'light',
    }));
  },

  setTheme: (mode) => {
    set({ mode });
  },
}));
