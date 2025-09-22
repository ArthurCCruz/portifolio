'use client';

import { useThemeColors } from '@/hooks/useThemeColors';
import NavLink from './NavLink';

interface MobileMenuProps {
  isOpen: boolean;
  onNavClick: (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => void;
  className?: string;
}

export default function MobileMenu({ isOpen, onNavClick, className = '' }: MobileMenuProps) {
  const { theme } = useThemeColors();

  const navItems = [
    { label: 'Home', targetId: 'home' },
    { label: 'About', targetId: 'about' },
    { label: 'Projects', targetId: 'projects' },
    { label: 'Skills', targetId: 'skills' },
    { label: 'Contact', targetId: 'contact' }
  ];

  if (!isOpen) return null;

  return (
    <div 
      className={`md:hidden mt-4 pb-4 border-t pt-4 ${className}`}
      style={{ borderTopColor: theme === 'dark' ? '#374151' : '#e5e7eb' }}
    >
      <div className="flex flex-col space-y-4">
        {navItems.map((item) => (
          <NavLink
            key={item.targetId}
            targetId={item.targetId}
            onClick={onNavClick}
            variant="mobile"
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
