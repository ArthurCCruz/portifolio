export const themeColors = {
  light: {
    // Background colors
    background: {
      primary: '#f5f5f5',
      secondary: '#f9fafb',
      tertiary: '#f3f4f6',
      card: '#ffffff',
      cardSecondary: '#f9fafb',
    },
    // Text colors
    text: {
      primary: '#111827',
      secondary: '#374151',
      tertiary: '#4b5563',
      muted: '#6b7280',
      inverse: '#ffffff',
    },
    // Accent colors
    accent: {
      primary: '#2563eb',
      primaryHover: '#1d4ed8',
      secondary: '#60a5fa',
      success: '#16a34a',
      successHover: '#15803d',
      warning: '#d97706',
      warningHover: '#b45309',
      error: '#dc2626',
      errorHover: '#b91c1c',
    },
    // Border colors
    border: {
      primary: '#e5e7eb',
      secondary: '#d1d5db',
      accent: '#2563eb',
    },
    // Badge/Status colors
    badge: {
      blue: {
        background: '#dbeafe',
        text: '#1e40af',
      },
      green: {
        background: '#dcfce7',
        text: '#16a34a',
      },
      purple: {
        background: '#f3e8ff',
        text: '#9333ea',
      },
    },
    // Gradient backgrounds
    gradient: {
      hero: 'linear-gradient(to bottom right, #eff6ff, #e0e7ff)',
      card: 'linear-gradient(to bottom right, #f8fafc, #f1f5f9)',
    },
  },
  dark: {
    // Background colors
    background: {
      primary: '#111827',
      secondary: '#1f2937',
      tertiary: '#374151',
      card: '#111827',
      cardSecondary: '#1f2937',
    },
    // Text colors
    text: {
      primary: '#ffffff',
      secondary: '#d1d5db',
      tertiary: '#9ca3af',
      muted: '#6b7280',
      inverse: '#111827',
    },
    // Accent colors
    accent: {
      primary: '#3b82f6',
      primaryHover: '#2563eb',
      secondary: '#60a5fa',
      success: '#4ade80',
      successHover: '#22c55e',
      warning: '#fbbf24',
      warningHover: '#f59e0b',
      error: '#ef4444',
      errorHover: '#dc2626',
    },
    // Border colors
    border: {
      primary: '#374151',
      secondary: '#4b5563',
      accent: '#60a5fa',
    },
    // Badge/Status colors
    badge: {
      blue: {
        background: 'rgba(30, 58, 138, 0.3)',
        text: '#60a5fa',
      },
      green: {
        background: 'rgba(22, 101, 52, 0.3)',
        text: '#4ade80',
      },
      purple: {
        background: 'rgba(147, 51, 234, 0.3)',
        text: '#a78bfa',
      },
    },
    // Gradient backgrounds
    gradient: {
      hero: 'linear-gradient(to bottom right, #111827, #1f2937)',
      card: 'linear-gradient(to bottom right, #1f2937, #374151)',
    },
  },
} as const;

export type Theme = keyof typeof themeColors;
export type ColorTheme = typeof themeColors[Theme];
