'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  className?: string;
  color?: 'primary' | 'secondary' | 'success' | 'warning';
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  showPercentage = true,
  className = '',
  color = 'primary'
}: ProgressBarProps) {
  const { colors } = useThemeColors();

  const getColor = () => {
    switch (color) {
      case 'secondary':
        return colors.accent.secondary;
      case 'success':
        return colors.accent.success;
      case 'warning':
        return colors.accent.warning;
      default:
        return colors.accent.primary;
    }
  };

  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className={className}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && (
            <span 
              className="font-medium"
              style={{ color: colors.text.secondary }}
            >
              {label}
            </span>
          )}
          {showPercentage && (
            <span 
              className="text-sm"
              style={{ color: colors.text.muted }}
            >
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div 
        className="w-full rounded-full h-2"
        style={{ backgroundColor: colors.border.primary }}
      >
        <div 
          className="h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ 
            width: `${percentage}%`,
            backgroundColor: getColor()
          }}
        />
      </div>
    </div>
  );
}
