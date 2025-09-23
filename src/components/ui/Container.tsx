'use client';

interface ContainerProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl';
  className?: string;
  centerContent?: boolean;
}

export default function Container({ 
  children, 
  maxWidth = '4xl',
  className = '',
  centerContent = false
}: ContainerProps) {
  const getMaxWidthClass = () => {
    switch (maxWidth) {
      case 'sm':
        return 'max-w-sm';
      case 'md':
        return 'max-w-md';
      case 'lg':
        return 'max-w-lg';
      case 'xl':
        return 'max-w-xl';
      case '2xl':
        return 'max-w-2xl';
      case '6xl':
        return 'max-w-6xl';
      default:
        return 'max-w-4xl';
    }
  };

  const centerClass = centerContent ? 'text-center' : '';

  return (
    <div className={`w-full mx-auto px-4 sm:px-6 ${getMaxWidthClass()} ${centerClass} ${className}`}>
      {children}
    </div>
  );
}
