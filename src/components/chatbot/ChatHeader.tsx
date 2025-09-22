'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

export default function ChatHeader() {
  const { colors } = useThemeColors();

  return (
    <div 
      className="flex items-center justify-between p-4 border-b rounded-t-lg"
      style={{ 
        backgroundColor: colors.background.cardSecondary,
        borderBottomColor: colors.border.primary 
      }}
    >
      <div className="flex items-center gap-3">
        <div 
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: colors.accent.success }}
        />
        <h3 
          className="font-semibold"
          style={{ color: colors.text.primary }}
        >
          Arthur&apos;s AI Assistant
        </h3>
      </div>
      <div className="flex gap-1">
        <div 
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: colors.text.muted }}
        />
        <div 
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: colors.text.muted }}
        />
        <div 
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: colors.text.muted }}
        />
      </div>
    </div>
  );
}
