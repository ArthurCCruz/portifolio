'use client';

import ThemeToggle from '../ThemeToggle';
import NavLink from './NavLink';

interface DesktopMenuProps {
  onNavClick: (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => void;
  className?: string;
}

export default function DesktopMenu({ onNavClick, className = '' }: DesktopMenuProps) {
  const navItems = [
    { label: 'Home', targetId: 'home' },
    { label: 'About', targetId: 'about' },
    { label: 'Projects', targetId: 'projects' },
    { label: 'Skills', targetId: 'skills' },
    { label: 'Contact', targetId: 'contact' }
  ];

  return (
    <div className={`hidden md:flex items-center space-x-8 ${className}`}>
      {navItems.map((item) => (
        <NavLink
          key={item.targetId}
          targetId={item.targetId}
          onClick={onNavClick}
          variant="desktop"
        >
          {item.label}
        </NavLink>
      ))}
      <ThemeToggle />
    </div>
  );
}
