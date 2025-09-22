'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

export default function TypingIndicator() {
  const { colors } = useThemeColors();

  return (
    <div className="flex justify-start">
      <div
        className="px-4 py-2 rounded-lg rounded-bl-sm"
        style={{
          backgroundColor: colors.background.cardSecondary,
          color: colors.text.primary
        }}
      >
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div 
              className="w-2 h-2 rounded-full animate-bounce"
              style={{ backgroundColor: colors.text.muted }}
            />
            <div 
              className="w-2 h-2 rounded-full animate-bounce"
              style={{ 
                backgroundColor: colors.text.muted,
                animationDelay: '0.1s'
              }}
            />
            <div 
              className="w-2 h-2 rounded-full animate-bounce"
              style={{ 
                backgroundColor: colors.text.muted,
                animationDelay: '0.2s'
              }}
            />
          </div>
          <span className="text-sm">Arthur is typing...</span>
        </div>
      </div>
    </div>
  );
}
