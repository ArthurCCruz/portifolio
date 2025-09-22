'use client';

import { useState } from 'react';
import { useThemeColors } from '@/hooks/useThemeColors';
import { Logo, DesktopMenu, MobileMenuButton, MobileMenu } from './header';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { colors, theme } = useThemeColors();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Small delay to ensure preventDefault works
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 0);
    
    setIsMenuOpen(false); // Close mobile menu after navigation
  };

  const headerStyle = {
    backgroundColor: theme === 'dark' ? 'rgba(17, 24, 39, 0.8)' : 'rgba(255, 255, 255, 0.8)',
    borderBottomColor: colors.border.primary
  };

  return (
    <header className="fixed top-0 w-full backdrop-blur-md z-50 border-b" style={headerStyle}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Logo />
          
          <DesktopMenu onNavClick={handleNavClick} />

          <MobileMenuButton 
            isOpen={isMenuOpen}
            onToggle={toggleMenu}
          />
        </div>

        <MobileMenu 
          isOpen={isMenuOpen}
          onNavClick={handleNavClick}
        />
      </nav>
    </header>
  );
}
