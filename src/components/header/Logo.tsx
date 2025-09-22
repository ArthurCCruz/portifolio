'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = '' }: LogoProps) {
  const { colors } = useThemeColors();

  return (
    <div 
      className={`text-2xl font-bold ${className}`}
      style={{ color: colors.text.primary }}
    >
      Portfolio
    </div>
  );
}
