'use client';

import { useThemeColors } from '@/hooks/useThemeColors';
import { GithubIcon, LinkedinIcon, EmailIcon } from '@/components/icons';

interface SocialLink {
  name: string;
  url: string;
  icon: React.ComponentType<{ size: number; color?: string }>;
  ariaLabel: string;
}

interface SocialLinksProps {
  links?: SocialLink[];
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const defaultLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/ArthurCCruz',
    icon: GithubIcon,
    ariaLabel: 'GitHub'
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/arthur-c-cruz/',
    icon: LinkedinIcon,
    ariaLabel: 'LinkedIn'
  },
  {
    name: 'Email',
    url: 'mailto:ccruz.arthur@gmail.com',
    icon: EmailIcon,
    ariaLabel: 'Email'
  }
];

export default function SocialLinks({ 
  links = defaultLinks, 
  size = 'md',
  className = ''
}: SocialLinksProps) {
  const { colors } = useThemeColors();

  const getIconSize = () => {
    switch (size) {
      case 'sm':
        return 20;
      case 'lg':
        return 28;
      default:
        return 24;
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.target as HTMLElement).style.color = colors.text.inverse;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.target as HTMLElement).style.color = colors.text.muted;
  };

  return (
    <div className={`flex justify-center space-x-6 ${className}`}>
      {links.map((link) => {
        const IconComponent = link.icon;
        return (
          <a
            key={link.name}
            href={link.url}
            className="transition-colors"
            style={{ color: colors.text.muted }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            aria-label={link.ariaLabel}
          >
            <IconComponent size={getIconSize()} />
          </a>
        );
      })}
    </div>
  );
}
