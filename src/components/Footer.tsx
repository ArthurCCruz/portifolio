'use client';

import { useThemeColors } from '@/hooks/useThemeColors';
import { SocialLinks, Container } from './ui';

export default function Footer() {
  const { colors, theme } = useThemeColors();
  const footerStyle = {
    backgroundColor: theme === 'dark' ? '#000000' : '#111827'
  };

  return (
    <footer className="py-12" style={footerStyle}>
      <Container maxWidth="4xl" centerContent>
          <h3 
            className="text-2xl font-bold mb-4"
            style={{ color: '#ffffff' }}
          >
            Arthur Cruz
          </h3>
          <p 
            className="mb-8"
            style={{ color: colors.text.muted }}
          >
            Full Stack Developer passionate about solving complex problems through beautiful, functional web applications.
          </p>
          
          <SocialLinks className="mb-8" />
          
          <div 
            className="border-t pt-8"
            style={{ borderTopColor: colors.border.primary }}
          >
            <p 
              className="text-sm"
              style={{ color: colors.text.muted }}
            >
              © 2025 Arthur Cruz. All rights reserved. Built with Next.js and Tailwind CSS.
            </p>
          </div>
      </Container>
    </footer>
  );
}
