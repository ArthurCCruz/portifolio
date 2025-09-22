'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface SectionWrapperProps {
  id?: string;
  className?: string;
  backgroundColor?: 'primary' | 'secondary' | 'card';
  children: React.ReactNode;
}

export default function SectionWrapper({ 
  id, 
  className = '', 
  backgroundColor = 'primary',
  children 
}: SectionWrapperProps) {
  const { colors } = useThemeColors();
  
  const getBackgroundColor = () => {
    switch (backgroundColor) {
      case 'secondary':
        return colors.background.secondary;
      case 'card':
        return colors.background.card;
      default:
        return colors.background.primary;
    }
  };

  return (
    <section 
      id={id} 
      className={`py-20 ${className}`}
      style={{ backgroundColor: getBackgroundColor() }}
    >
      {children}
    </section>
  );
}
