'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface IconLinkProps {
  href: string;
  icon: React.ComponentType<{ size: number; color?: string }>;
  children: React.ReactNode;
  iconSize?: number;
  className?: string;
  target?: string;
  rel?: string;
}

export default function IconLink({ 
  href, 
  icon: IconComponent, 
  children, 
  iconSize = 20,
  className = '',
  target,
  rel
}: IconLinkProps) {
  const { colors } = useThemeColors();

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.target as HTMLElement).style.color = colors.accent.secondary;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.target as HTMLElement).style.color = colors.text.muted;
  };

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={`flex items-center gap-2 transition-colors ${className}`}
      style={{ color: colors.text.muted }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <IconComponent size={iconSize} />
      {children}
    </a>
  );
}
