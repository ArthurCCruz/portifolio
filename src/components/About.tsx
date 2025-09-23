'use client';

import { useThemeColors } from '@/hooks/useThemeColors';
import { SectionWrapper, Badge, Container, SectionTitle } from './ui';

export default function About() {
  const { colors } = useThemeColors();
  
  return (
    <SectionWrapper id="about" backgroundColor="primary">
      <Container maxWidth="6xl">
        <SectionTitle>
          About Me
        </SectionTitle>
        <div className="grid lg:grid-cols-3 gap-16 items-center">
          <div className="lg:col-span-1">
            <div className="w-64 h-64 mx-auto bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center text-white text-6xl font-bold">
              A
            </div>
          </div>
          <div className="lg:col-span-2">
            <p 
              className="text-lg mb-6"
              style={{ color: colors.text.secondary }}
            >
              With a foundation in civil engineering and a career built in software development, 
              I bring a cross-disciplinary perspective that blends analytical rigor with practical impact. 
              I thrive on designing systems that are both technically sound and strategically aligned, 
              turning complexity into clarity.
            </p>
            <p 
              className="text-lg mb-6"
              style={{ color: colors.text.secondary }}
            >
              My work spans industries as diverse as ERP, supply chain, financial services, and 
              agricultural technology, but the constant is my focus on scalability, reliability, and 
              measurable outcomes. I approach challenges as opportunities to build solutions that 
              streamline processes, unlock efficiency, and create meaningful user experiences.
            </p>
            <p 
              className="text-lg mb-6"
              style={{ color: colors.text.secondary }}
            >
              Beyond code, I see technology as a bridge between ideas and results. I&apos;m passionate 
              about leading teams, shaping architectures, and exploring new frontiers like LLM engineering—all 
              while keeping business goals and user needs at the core.
            </p>
            <div className="flex flex-wrap gap-4">
              <Badge variant="blue">
                Cross-Disciplinary
              </Badge>
              <Badge variant="green">
                Multi-Industry
              </Badge>
              <Badge variant="purple">
                Strategic Focus
              </Badge>
              <Badge variant="orange">
                Operational Flow Optimization
              </Badge>
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}