'use client';

import { useThemeColors } from '@/hooks/useThemeColors';
import { MenuIcon, CloseIcon } from '@/components/icons';
import ThemeToggle from '../ThemeToggle';

interface MobileMenuButtonProps {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

export default function MobileMenuButton({ 
  isOpen, 
  onToggle, 
  className = '' 
}: MobileMenuButtonProps) {
  const { colors } = useThemeColors();

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    (e.target as HTMLElement).style.color = colors.accent.secondary;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    (e.target as HTMLElement).style.color = colors.text.secondary;
  };

  return (
    <div className={`md:hidden flex items-center space-x-4 ${className}`}>
      <ThemeToggle />
      <button
        onClick={onToggle}
        className="transition-colors"
        style={{ color: colors.text.secondary }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {isOpen ? (
          <CloseIcon size={24} />
        ) : (
          <MenuIcon size={24} />
        )}
      </button>
    </div>
  );
}
