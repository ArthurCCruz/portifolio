'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface SectionDividerProps {
  title: string;
  color?: 'primary' | 'secondary';
  className?: string;
}

export default function SectionDivider({ 
  title, 
  color = 'primary',
  className = ''
}: SectionDividerProps) {
  const { colors } = useThemeColors();

  const getColor = () => {
    return color === 'secondary' ? colors.accent.secondary : colors.accent.primary;
  };

  return (
    <div className={`flex items-center mb-8 ${className}`}>
      <div 
        className="w-1 h-8 rounded-full mr-4"
        style={{ backgroundColor: getColor() }}
      />
      <h3 
        className="text-2xl font-bold"
        style={{ color: colors.text.primary }}
      >
        {title}
      </h3>
    </div>
  );
}
