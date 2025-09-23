'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  isLoading: boolean;
  placeholder?: string;
}

export default function ChatInput({ 
  value, 
  onChange, 
  onSend, 
  isLoading,
  placeholder = "Ask me anything about Arthur..."
}: ChatInputProps) {
  const { colors } = useThemeColors();

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  const inputStyle = {
    backgroundColor: colors.background.cardSecondary,
    borderColor: colors.border.secondary,
    color: colors.text.primary
  };

  return (
    <div 
      className="p-4 border-t"
      style={{ borderTopColor: colors.border.primary }}
    >
      <div className="flex flex-col sm:flex-row gap-2 w-full">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={isLoading}
          className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none w-full sm:w-auto"
          style={inputStyle}
        />
        <button
          onClick={onSend}
          disabled={!value.trim() || isLoading}
          className="px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 w-full sm:w-auto sm:min-w-[80px]"
          style={{
            backgroundColor: colors.accent.primary,
            color: colors.text.inverse
          }}
          onMouseEnter={(e) => {
            if (!isLoading && value.trim()) {
              (e.target as HTMLElement).style.backgroundColor = colors.accent.primaryHover;
            }
          }}
          onMouseLeave={(e) => {
            if (!isLoading && value.trim()) {
              (e.target as HTMLElement).style.backgroundColor = colors.accent.primary;
            }
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
