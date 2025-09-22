'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  target?: string;
  rel?: string;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  href,
  target,
  rel
}: ButtonProps) {
  const { colors } = useThemeColors();

  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: colors.accent.secondary,
          color: colors.text.inverse,
          border: 'none'
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          color: colors.accent.secondary,
          border: `2px solid ${colors.accent.secondary}`
        };
      default:
        return {
          backgroundColor: colors.accent.primary,
          color: colors.text.inverse,
          border: 'none'
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-4 py-2 text-sm';
      case 'lg':
        return 'px-8 py-4 text-lg';
      default:
        return 'px-6 py-3 text-base';
    }
  };

  const baseStyles = {
    ...getVariantStyles(),
    borderRadius: '0.5rem',
    fontWeight: '500',
    transition: 'all 0.2s ease-in-out',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (disabled) return;
    
    const target = e.target as HTMLElement;
    if (variant === 'outline') {
      target.style.backgroundColor = colors.accent.primary;
      target.style.color = colors.text.inverse;
    } else if (variant === 'primary') {
      target.style.backgroundColor = colors.accent.primaryHover;
    } else if (variant === 'secondary') {
      target.style.backgroundColor = colors.accent.secondary;
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (disabled) return;
    
    const target = e.target as HTMLElement;
    if (variant === 'outline') {
      target.style.backgroundColor = 'transparent';
      target.style.color = colors.accent.secondary;
    } else if (variant === 'primary') {
      target.style.backgroundColor = colors.accent.primary;
    } else if (variant === 'secondary') {
      target.style.backgroundColor = colors.accent.secondary;
    }
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={`inline-flex items-center justify-center gap-2 font-medium transition-colors ${getSizeStyles()} ${className}`}
        style={baseStyles}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-medium transition-colors ${getSizeStyles()} ${className}`}
      style={baseStyles}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
}
