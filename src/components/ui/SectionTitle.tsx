'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface SectionTitleProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function SectionTitle({ 
  children, 
  size = 'xl',
  className = ''
}: SectionTitleProps) {
  const { colors } = useThemeColors();

  const getSizeClass = () => {
    switch (size) {
      case 'sm':
        return 'text-2xl font-bold text-center mb-8';
      case 'md':
        return 'text-3xl font-bold text-center mb-10';
      case 'lg':
        return 'text-4xl font-bold text-center mb-12';
      default:
        return 'text-4xl font-bold text-center mb-12';
    }
  };

  return (
    <h2 
      className={`${getSizeClass()} ${className}`}
      style={{ color: colors.text.primary }}
    >
      {children}
    </h2>
  );
}
