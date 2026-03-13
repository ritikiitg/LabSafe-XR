import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'student' | 'teacher' | null;
export type Theme = 'dark' | 'light';

interface UserSettings {
  textSize: 'small' | 'medium' | 'large';
  audio: boolean;
  motionSensitivity: 'low' | 'medium' | 'high';
  highContrast: boolean;
  language: string;
}

interface UserState {
  role: UserRole;
  name: string;
  group: string;
  isGuest: boolean;
  isLoggedIn: boolean;
  settings: UserSettings;
  theme: Theme;
  setRole: (role: UserRole) => void;
  setUserInfo: (name: string, group: string) => void;
  loginAsGuest: () => void;
  login: (name: string, group: string) => void;
  logout: () => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

// Apply theme to DOM immediately
function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      role: null,
      name: '',
      group: '',
      isGuest: false,
      isLoggedIn: false,
      theme: 'dark',
      settings: {
        textSize: 'medium',
        audio: true,
        motionSensitivity: 'medium',
        highContrast: false,
        language: 'en',
      },
      setRole: (role) => set({ role }),
      setUserInfo: (name, group) => set({ name, group }),
      loginAsGuest: () => set({ isGuest: true, isLoggedIn: true, name: 'Guest User' }),
      login: (name, group) => set({ isGuest: false, isLoggedIn: true, name, group }),
      logout: () => set({ role: null, name: '', group: '', isGuest: false, isLoggedIn: false }),
      updateSettings: (newSettings) =>
        set((state) => ({ settings: { ...state.settings, ...newSettings } })),
      toggleTheme: () => {
        const newTheme = get().theme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        set({ theme: newTheme });
      },
      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },
    }),
    {
      name: 'labsafe-user',
      onRehydrateStorage: () => (state) => {
        // Apply persisted theme on load
        if (state?.theme) applyTheme(state.theme);
      },
    }
  )
);
