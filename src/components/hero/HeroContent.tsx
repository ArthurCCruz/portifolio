'use client';

import { useThemeColors } from '@/hooks/useThemeColors';
import { LinkedinIcon } from '@/components/icons';
import { Button } from '../ui';

interface HeroContentProps {
  onNavClick: (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => void;
  className?: string;
}

export default function HeroContent({ onNavClick, className = '' }: HeroContentProps) {
  const { colors } = useThemeColors();

  return (
    <div className={`text-center lg:text-left flex flex-col justify-center min-h-[32rem] w-full overflow-x-hidden ${className}`}>
      <h1 
        className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 break-words"
        style={{ color: colors.text.primary }}
      >
        {`Hi, I'm `}
        <span style={{ color: colors.accent.secondary }}>Arthur</span>
      </h1>
      
      <p 
        className="text-xl md:text-2xl mb-8 break-words"
        style={{ color: colors.text.secondary }}
      >
        Full Stack Developer & Creative Problem Solver
      </p>
      
      <p 
        className="text-lg mb-12 max-w-lg mx-auto lg:mx-0 break-words"
        style={{ color: colors.text.tertiary }}
      >
        I specialize in <span style={{ color: colors.accent.secondary, fontWeight: '600' }}>solving complex problems</span> through beautiful, functional web applications.
        Passionate about clean code, user experience, and continuous learning.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full overflow-x-hidden">
        <Button
          onClick={(e) => onNavClick(e, 'projects')}
        >
          View My Work
        </Button>
        
        <Button
          href="https://www.linkedin.com/in/arthur-c-cruz/"
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
        >
          <LinkedinIcon size={20} />
          Connect on LinkedIn
        </Button>
      </div>
    </div>
  );
}
