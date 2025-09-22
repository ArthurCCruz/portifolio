'use client';

import { useThemeColors } from '@/hooks/useThemeColors';
import { SectionWrapper, Card, Badge, Container, SectionTitle } from './ui';

export default function Skills() {
  const { colors } = useThemeColors();
  const skillCategories = [
    {
      title: "Frontend",
      variant: "blue" as const,
      skills: [
        "React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", 
        "JavaScript", "HTML", "CSS", "GatsbyJS"
      ]
    },
    {
      title: "Backend",
      variant: "green" as const,
      skills: [
        "Node.js", "Python", "Express.js", "PostgreSQL", "MongoDB",
        "GraphQL", "REST APIs", "Odoo", "AWS Lambda"
      ]
    },
    {
      title: "Tools & Others",
      variant: "purple" as const,
      skills: [
        "Git", "Docker", "AWS", "Figma", "Linux", "Redis",
        "CI/CD", "Technical Leadership", "Agile Methodologies"
      ]
    }
  ];

  return (
    <SectionWrapper id="skills" backgroundColor="primary">
      <Container maxWidth="6xl">
        <SectionTitle>
          Skills & Technologies
        </SectionTitle>
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
              <Card 
                key={categoryIndex} 
                className="p-6"
                style={{ backgroundColor: colors.background.cardSecondary }}
              >
                <h3 
                  className="text-xl font-bold mb-6 text-center"
                  style={{ color: colors.text.primary }}
                >
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3 justify-center">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant={category.variant}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
