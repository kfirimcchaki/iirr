export const THEME_CATEGORIES = {
  COLORS: {
    label: 'Colors',
    groups: [
      {
        label: 'General Backgrounds',
        keys: ['--bg-primary', '--bg-secondary', '--bg-tertiary', '--bg-accent', '--bg-float', '--bg-overlay'],
      },
      {
        label: 'Text Colors',
        keys: ['--text-primary', '--text-secondary', '--text-muted', '--text-link'],
      },
      {
        label: 'Brand & Accents',
        keys: ['--brand-primary', '--brand-secondary', '--brand-tertiary', '--accent-primary', '--accent-secondary'],
      },
      {
        label: 'Status & Feedback',
        keys: ['--success', '--danger', '--warning', '--status-online', '--status-idle', '--status-dnd', '--status-offline'],
      },
      {
        label: 'UI Elements',
        keys: ['--border-color', '--border-strong', '--scrollbar-thumb', '--scrollbar-track', '--user-panel-bg', '--channel-hover', '--channel-active'],
      },
      {
        label: 'Chat & Content',
        keys: ['--message-hover', '--chat-bg', '--header-bg', '--search-bg', '--input-bg', '--mention-bg', '--mention-text'],
      },
      {
        label: 'Profile & Popouts',
        keys: ['--profile-bg', '--profile-banner', '--profile-text-primary', '--profile-text-secondary', '--profile-accent', '--user-popout-bg', '--user-popout-border'],
      },
      {
        label: 'Settings & Components',
        keys: ['--settings-bg', '--settings-sidebar', '--settings-item-hover', '--embed-bg', '--embed-border', '--embed-text'],
      },
      {
        label: 'Message Specifics',
        keys: ['--msg-text-primary', '--msg-text-secondary', '--msg-bg-hover', '--msg-timestamp'],
      },
      {
        label: 'Advanced Colors',
        keys: ['--glass-bg', '--glass-border', '--shadow-color', '--gradient-start', '--gradient-end', '--member-list-bg', '--category-header', '--server-list-bg', '--button-primary', '--button-secondary', '--button-text', '--tooltip-bg', '--tooltip-text'],
      },
    ],
  },
  LAYOUT: {
    label: 'Layout & Spacing',
    groups: [
      {
        label: 'Border Radius',
        keys: ['--radius-main', '--radius-button', '--radius-avatar', '--radius-card', '--radius-input'],
      },
      {
        label: 'Typography',
        keys: ['--font-size-main', '--font-size-small', '--font-size-large', '--font-family'],
      },
      {
        label: 'Spacing & Dimensions',
        keys: ['--padding-chat', '--padding-sidebar', '--border-width', '--sidebar-width', '--member-list-width', '--chat-gap'],
      },
    ],
  },
  EFFECTS: {
    label: 'Effects & Visuals',
    groups: [
      {
        label: 'Glassmorphism & Blur',
        keys: ['--blur-amount', 'enable-glassmorphism'],
      },
      {
        label: 'Transparency & Shadows',
        keys: ['--opacity-bg', '--opacity-sidebar', '--shadow-blur', '--shadow-spread', 'enable-shadows'],
      },
      {
        label: 'Animations',
        keys: ['--transition-speed', 'enable-animations'],
      },
    ],
  },
  ADDONS: {
    label: 'Add-ons & Customization',
    groups: [
      {
        label: 'Toggles',
        keys: ['enable-gradients', 'enable-rounded-avatars', 'hide-server-list', 'hide-member-list', 'transparent-header', 'compact-mode', 'custom-scrollbar'],
      },
      {
        label: 'Assets',
        keys: ['--custom-background-image', '--custom-accent-image', '--custom-cursor'],
      },
    ],
  },
};
