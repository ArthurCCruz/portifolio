'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface NavLinkProps {
  children: React.ReactNode;
  targetId: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => void;
  className?: string;
  variant?: 'desktop' | 'mobile';
}

export default function NavLink({ 
  children, 
  targetId, 
  onClick, 
  className = '',
  variant = 'desktop'
}: NavLinkProps) {
  const { colors, theme } = useThemeColors();

  const getVariantStyles = () => {
    if (variant === 'mobile') {
      return {
        color: theme === 'dark' ? '#d1d5db' : '#374151',
        onMouseEnter: (e: React.MouseEvent<HTMLButtonElement>) => {
          (e.target as HTMLElement).style.color = theme === 'dark' ? '#60a5fa' : '#2563eb';
        },
        onMouseLeave: (e: React.MouseEvent<HTMLButtonElement>) => {
          (e.target as HTMLElement).style.color = theme === 'dark' ? '#d1d5db' : '#374151';
        }
      };
    }
    
    return {
      color: colors.text.secondary,
      onMouseEnter: (e: React.MouseEvent<HTMLButtonElement>) => {
        (e.target as HTMLElement).style.color = colors.accent.secondary;
      },
      onMouseLeave: (e: React.MouseEvent<HTMLButtonElement>) => {
        (e.target as HTMLElement).style.color = colors.text.secondary;
      }
    };
  };

  const styles = getVariantStyles();

  return (
    <button 
      className={`transition-colors cursor-pointer bg-transparent border-none text-left ${className}`}
      style={{ color: styles.color }}
      onClick={(e) => onClick(e, targetId)}
      onMouseEnter={styles.onMouseEnter}
      onMouseLeave={styles.onMouseLeave}
    >
      {children}
    </button>
  );
}
