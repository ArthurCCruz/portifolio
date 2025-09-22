'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'green' | 'purple' | 'orange';
  size?: 'sm' | 'md';
  className?: string;
}

export default function Badge({ 
  children, 
  variant = 'blue', 
  size = 'md',
  className = ''
}: BadgeProps) {
  const { colors } = useThemeColors();

  const getVariantStyles = () => {
    switch (variant) {
      case 'green':
        return {
          backgroundColor: colors.badge.green.background,
          color: colors.badge.green.text
        };
      case 'purple':
        return {
          backgroundColor: colors.badge.purple.background,
          color: colors.badge.purple.text
        };
      case 'orange':
        return {
          backgroundColor: 'rgba(251, 191, 36, 0.3)',
          color: colors.accent.warning
        };
      default:
        return {
          backgroundColor: colors.badge.blue.background,
          color: colors.badge.blue.text
        };
    }
  };

  const getSizeStyles = () => {
    return size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1 text-sm';
  };

  return (
    <span
      className={`inline-block rounded-full font-medium ${getSizeStyles()} ${className}`}
      style={getVariantStyles()}
    >
      {children}
    </span>
  );
}
