'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

export default function Card({ 
  children, 
  className = '', 
  hover = false,
  padding = 'md',
  style
}: CardProps) {
  const { colors } = useThemeColors();

  const getPaddingStyles = () => {
    switch (padding) {
      case 'sm':
        return 'p-4';
      case 'lg':
        return 'p-8';
      default:
        return 'p-6';
    }
  };

  return (
    <div 
      className={`rounded-lg shadow-lg overflow-hidden transition-shadow ${getPaddingStyles()} ${
        hover ? 'hover:shadow-xl' : ''
      } ${className}`}
      style={{ backgroundColor: colors.background.card, ...style }}
    >
      {children}
    </div>
  );
}
