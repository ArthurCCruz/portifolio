'use client';

import { useThemeColors } from '@/hooks/useThemeColors';
import { ContactInfoItem } from '../ui';
import { EmailIcon, GithubIcon, LinkedinIcon } from '@/components/icons';

interface ContactInfoProps {
  className?: string;
}

export default function ContactInfo({ className = '' }: ContactInfoProps) {
  const { colors } = useThemeColors();

  return (
    <div className={className}>
      <h3 
        className="text-2xl font-bold mb-6"
        style={{ color: colors.text.primary }}
      >
        {"Let's Connect"}
      </h3>
      <p 
        className="text-lg mb-8"
        style={{ color: colors.text.secondary }}
      >
        {`I'm always interested in new opportunities and exciting projects. 
        Whether you have a question or just want to say hi, I'll try my 
        best to get back to you!`}
      </p>
      
      <div className="space-y-4">
        <a 
          href="mailto:ccruz.arthur@gmail.com"
          className="block transition-transform hover:scale-105"
        >
          <ContactInfoItem
            icon={EmailIcon}
            title="Email"
            value="ccruz.arthur@gmail.com"
            badgeVariant="blue"
          />
        </a>
        
        <a 
          href="https://github.com/ArthurCCruz"
          target="_blank"
          rel="noopener noreferrer"
          className="block transition-transform hover:scale-105"
        >
          <ContactInfoItem
            icon={GithubIcon}
            title="GitHub"
            value="github.com/ArthurCCruz"
            badgeVariant="green"
          />
        </a>
        
        <a 
          href="https://www.linkedin.com/in/arthur-c-cruz/"
          target="_blank"
          rel="noopener noreferrer"
          className="block transition-transform hover:scale-105"
        >
          <ContactInfoItem
            icon={LinkedinIcon}
            title="LinkedIn"
            value="linkedin.com/in/arthur-c-cruz/"
            badgeVariant="blue"
          />
        </a>
      </div>
    </div>
  );
}
