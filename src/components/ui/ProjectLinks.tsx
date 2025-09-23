'use client';

import { GithubIcon, ExternalLinkIcon } from '@/components/icons';
import IconLink from './IconLink';

interface ProjectLinksProps {
  github?: string;
  website?: string;
  className?: string;
}

export default function ProjectLinks({ 
  github, 
  website, 
  className = ''
}: ProjectLinksProps) {
  return (
    <div className={`flex gap-4 ${className}`}>
      {github && (
        <IconLink
        href={github}
        icon={GithubIcon}
        iconSize={20}
        target="_blank"
      >
          GitHub
        </IconLink>
      )}
      {website && (
        <IconLink
          href={website}
          icon={ExternalLinkIcon}
          iconSize={20}
          target="_blank"
        >
          Website
        </IconLink>
      )}
    </div>
  );
}
