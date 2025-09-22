'use client';

import { GithubIcon, ExternalLinkIcon } from '@/components/icons';
import IconLink from './IconLink';

interface ProjectLinksProps {
  github: string;
  live?: string;
  className?: string;
}

export default function ProjectLinks({ 
  github, 
  live, 
  className = ''
}: ProjectLinksProps) {
  return (
    <div className={`flex gap-4 ${className}`}>
      <IconLink
        href={github}
        icon={GithubIcon}
        iconSize={20}
      >
        GitHub
      </IconLink>
      {live && (
        <IconLink
          href={live}
          icon={ExternalLinkIcon}
          iconSize={20}
        >
          Live Demo
        </IconLink>
      )}
    </div>
  );
}
