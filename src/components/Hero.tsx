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
    <section id="home" className="min-h-screen flex justify-center" style={sectionStyle}>
      <div className="container mx-auto px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Column - Text Content */}
          <HeroContent onNavClick={handleNavClick} />
          
          {/* Right Column - Chatbot */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md">
              <Chatbot />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
