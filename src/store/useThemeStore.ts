import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ThemeState {
  colors: { [key: string]: string };
  numbers: { [key: string]: number };
  booleans: { [key: string]: boolean };
  strings: { [key: string]: string };
  
  updateColor: (key: string, value: string) => void;
  updateNumber: (key: string, value: number) => void;
  updateBoolean: (key: string, value: boolean) => void;
  updateString: (key: string, value: string) => void;
  resetTheme: () => void;
}

const DEFAULT_COLORS: { [key: string]: string } = {
  '--bg-primary': '#313338',
  '--bg-secondary': '#2b2d31',
  '--bg-tertiary': '#232428',
  '--bg-accent': '#1e1f22',
  '--bg-float': '#313338',
  '--bg-overlay': 'rgba(0,0,0,0.85)',
  '--text-primary': '#dbdee1',
  '--text-secondary': '#b5bac1',
  '--text-muted': '#949ba4',
  '--text-link': '#00a8fc',
  '--brand-primary': '#5865f2',
  '--brand-secondary': '#4752c4',
  '--brand-tertiary': '#3c45a5',
  '--accent-primary': '#5865f2',
  '--accent-secondary': '#4752c4',
  '--success': '#23a559',
  '--danger': '#f23f42',
  '--warning': '#f0b232',
  '--border-color': '#1e1f22',
  '--border-strong': '#000000',
  '--scrollbar-thumb': '#1a1b1e',
  '--scrollbar-track': 'transparent',
  '--user-panel-bg': '#232428',
  '--channel-hover': '#35373c',
  '--channel-active': '#3f4147',
  '--message-hover': '#2e3035',
  '--chat-bg': '#313338',
  '--header-bg': '#2b2d31',
  '--search-bg': '#1e1f22',
  '--input-bg': '#383a40',
  '--mention-bg': 'rgba(88, 101, 242, 0.1)',
  '--mention-text': '#00a8fc',
  '--status-online': '#23a559',
  '--status-idle': '#f0b232',
  '--status-dnd': '#f23f42',
  '--status-offline': '#80848e',
  '--glass-bg': 'rgba(255, 255, 255, 0.1)',
  '--glass-border': 'rgba(255, 255, 255, 0.2)',
  '--shadow-color': 'rgba(0, 0, 0, 0.5)',
  '--gradient-start': '#5865f2',
  '--gradient-end': '#eb459e',
  '--member-list-bg': '#2b2d31',
  '--category-header': '#232428',
  '--server-list-bg': '#1e1f22',
  '--button-primary': '#5865f2',
  '--button-secondary': '#4e5058',
  '--button-text': '#ffffff',
  '--tooltip-bg': '#111214',
  '--tooltip-text': '#dbdee1',
  // Profile Colors
  '--profile-bg': '#111214',
  '--profile-banner': '#5865f2',
  '--profile-text-primary': '#ffffff',
  '--profile-text-secondary': '#b5bac1',
  '--profile-accent': '#5865f2',
  // Settings Colors
  '--settings-bg': '#2b2d31',
  '--settings-sidebar': '#232428',
  '--settings-item-hover': '#35373c',
  // Message Specifics
  '--msg-text-primary': '#dbdee1',
  '--msg-text-secondary': '#b5bac1',
  '--msg-bg-hover': '#2e3035',
  '--msg-timestamp': '#949ba4',
  // Misc
  '--embed-bg': '#2b2d31',
  '--embed-border': '#5865f2',
  '--embed-text': '#dbdee1',
  '--user-popout-bg': '#111214',
  '--user-popout-border': '#1e1f22',
};


const DEFAULT_NUMBERS: { [key: string]: number } = {
  '--radius-main': 8,
  '--radius-button': 4,
  '--radius-avatar': 50,
  '--radius-card': 12,
  '--radius-input': 6,
  '--font-size-main': 14,
  '--font-size-small': 12,
  '--font-size-large': 16,
  '--padding-chat': 16,
  '--padding-sidebar': 8,
  '--border-width': 1,
  '--blur-amount': 10,
  '--opacity-bg': 1,
  '--opacity-sidebar': 1,
  '--transition-speed': 0.2,
  '--shadow-blur': 15,
  '--shadow-spread': 0,
  '--sidebar-width': 240,
  '--member-list-width': 240,
  '--chat-gap': 4,
};

const DEFAULT_BOOLEANS: { [key: string]: boolean } = {
  'enable-glassmorphism': false,
  'enable-gradients': false,
  'enable-rounded-avatars': true,
  'enable-shadows': true,
  'hide-server-list': false,
  'hide-member-list': false,
  'enable-animations': true,
  'custom-scrollbar': true,
  'transparent-header': false,
  'compact-mode': false,
};

const DEFAULT_STRINGS: { [key: string]: string } = {
  '--font-family': 'Whitney, Helvetica Neue, Helvetica, Arial, sans-serif',
  '--custom-background-image': '',
  '--custom-accent-image': '',
  '--custom-cursor': 'default',
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      colors: { ...DEFAULT_COLORS },
      numbers: { ...DEFAULT_NUMBERS },
      booleans: { ...DEFAULT_BOOLEANS },
      strings: { ...DEFAULT_STRINGS },

      updateColor: (key, value) => 
        set((state) => ({ colors: { ...state.colors, [key]: value } })),
      
      updateNumber: (key, value) => 
        set((state) => ({ numbers: { ...state.numbers, [key]: value } })),
      
      updateBoolean: (key, value) => 
        set((state) => ({ booleans: { ...state.booleans, [key]: value } })),
      
      updateString: (key, value) => 
        set((state) => ({ strings: { ...state.strings, [key]: value } })),
      
      resetTheme: () => 
        set({ 
          colors: { ...DEFAULT_COLORS }, 
          numbers: { ...DEFAULT_NUMBERS }, 
          booleans: { ...DEFAULT_BOOLEANS }, 
          strings: { ...DEFAULT_STRINGS } 
        }),
    }),
    {
      name: 'vencord-theme-store',
    }
  )
);
