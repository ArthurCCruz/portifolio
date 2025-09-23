'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useThemeColors } from '@/hooks/useThemeColors';
import { Badge, ProjectLinks } from '../ui';

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string; // Optional GitHub URL
  website?: string; // Optional website URL
  image?: string; // Optional image path
}

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({ project, className = '' }: ProjectCardProps) {
  const { colors } = useThemeColors();
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`flex flex-col h-full ${className}`}>
      <div className="h-48 bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center overflow-hidden relative">
        {project.image && !imageError ? (
          <div className="relative w-full h-full">
            <Image
              src={project.image}
              alt={project.title}
              width={400}
              height={300}
              className="w-full h-full object-contain"
              onError={() => setImageError(true)}
              priority={false}
            />
            {/* Enhanced blur effect with multiple layers */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/30 pointer-events-none"></div>
          </div>
        ) : (
          <span className="text-white text-lg font-medium">Project Image</span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex-grow">
          <h3 
            className="text-xl font-bold mb-3"
            style={{ color: colors.text.primary }}
          >
            {project.title}
          </h3>
          <p 
            className="mb-4"
            style={{ color: colors.text.secondary }}
          >
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech: string, techIndex: number) => (
              <Badge key={techIndex} variant="blue">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
        <div className="mt-auto">
          <ProjectLinks github={project.github} website={project.website} />
        </div>
      </div>
    </div>
  );
}
