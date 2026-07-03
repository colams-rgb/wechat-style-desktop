import { create } from 'zustand';
import type { ThemeMode, Menu } from '@/types';
import { menuApi } from '@/api';

interface AppState {
  theme: ThemeMode;
  activeMenu: string;
  menus: Menu[];
  isLoading: boolean;
  
  setTheme: (theme: ThemeMode) => void;
  setActiveMenu: (route: string) => void;
  loadMenus: () => Promise<void>;
  initTheme: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  theme: 'system',
  activeMenu: 'chat',
  menus: [],
  isLoading: false,

  setTheme: (theme) => {
    set({ theme });
    localStorage.setItem('theme', theme);
    applyTheme(theme);
  },

  setActiveMenu: (route) => set({ activeMenu: route }),

  loadMenus: async () => {
    set({ isLoading: true });
    try {
      const menus = await menuApi.getMenus();
      set({ menus });
      const enabledMenus = menus.filter(m => m.enabled);
      if (enabledMenus.length > 0 && !get().activeMenu) {
        set({ activeMenu: enabledMenus[0].route });
      }
    } catch (error) {
      console.error('Failed to load menus:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  initTheme: () => {
    const saved = localStorage.getItem('theme') as ThemeMode | null;
    const theme = saved || 'system';
    set({ theme });
    applyTheme(theme);
    
    if (theme === 'system') {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (get().theme === 'system') {
          applyTheme('system');
        }
      });
    }
  },
}));

function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  
  if (theme === 'dark') {
    root.classList.add('dark');
  } else if (theme === 'light') {
    root.classList.remove('dark');
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }
}
