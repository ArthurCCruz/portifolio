'use client';

import { useThemeColors } from '@/hooks/useThemeColors';
import Chatbot from './Chatbot';
import { HeroContent } from './hero';

export default function Hero() {
  const { colors } = useThemeColors();
  
  const sectionStyle = {
    background: colors.gradient.hero
  };

  const handleNavClick = (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  
  return (
    <section id="home" className="min-h-screen flex items-center justify-center overflow-x-hidden" style={sectionStyle}>
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 items-center lg:max-w-[1600px] lg:mx-auto lg:justify-between">
          {/* Left Column - Text Content */}
          <div className="lg:flex-1 lg:flex lg:justify-start">
            <div className="max-w-lg">
              <HeroContent onNavClick={handleNavClick} />
            </div>
          </div>
          
          {/* Right Column - Chatbot */}
          <div className="lg:flex-1 lg:flex lg:justify-end">
            <div className="max-w-sm sm:max-w-md lg:max-w-md">
              <Chatbot />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
