'use client';

import { useThemeColors } from '@/hooks/useThemeColors';

interface ContactInfoItemProps {
  icon: React.ComponentType<{ size: number; color?: string }>;
  title: string;
  value: string;
  iconSize?: number;
  badgeVariant?: 'blue' | 'green' | 'purple';
}

export default function ContactInfoItem({ 
  icon: IconComponent, 
  title, 
  value,
  iconSize = 24,
  badgeVariant = 'blue'
}: ContactInfoItemProps) {
  const { colors } = useThemeColors();

  const getBadgeColor = () => {
    switch (badgeVariant) {
      case 'green':
        return colors.badge.green.text;
      case 'purple':
        return colors.badge.purple.text;
      default:
        return colors.badge.blue.text;
    }
  };

  const getBadgeBackground = () => {
    switch (badgeVariant) {
      case 'green':
        return colors.badge.green.background;
      case 'purple':
        return colors.badge.purple.background;
      default:
        return colors.badge.blue.background;
    }
  };

  return (
    <div className="flex items-center gap-4">
      <div 
        className="p-3 rounded-lg"
        style={{ backgroundColor: getBadgeBackground() }}
      >
        <IconComponent 
          size={iconSize}
          color={getBadgeColor()}
        />
      </div>
      <div>
        <p 
          className="font-medium"
          style={{ color: colors.text.primary }}
        >
          {title}
        </p>
        <p 
          style={{ color: colors.text.secondary }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
