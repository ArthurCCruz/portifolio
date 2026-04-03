'use client';

import { SectionWrapper, Card, Container, SectionTitle, SectionDivider } from './ui';
import { ProjectCard, Project } from './projects';

export default function Projects() {
  
  const personalProjects: Project[] = [
    {
      title: "Inventory Management System",
      description: "Inventory management system covering purchase and sales of products, with inventory tracking and reporting.",
      technologies: ["React", "Django", "PostgreSQL", "Docker"],
      website: "https://inventory-management-system-xmrs.onrender.com",
      github: "https://github.com/ArthurCCruz/inventory-management-system",
      image: "/images/projects/inventory-management-system.png"
    },
    {
      title: "Portfolio Website",
      description: "This very portfolio website, showcasing my skills and projects. Built with Next.js, TypeScript, and Tailwind CSS with a modern design and interactive chatbot.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
      github: "https://github.com/ArthurCCruz/portifolio",
      image: "/images/projects/portifolio.png"
    },
    {
      title: "Career Chatbot",
      description: "Firebase function that integrates with OpenAI's API to answer questions about my professional career.",
      technologies: ["Firebase", "OpenAI", "TypeScript"],
      github: "https://github.com/ArthurCCruz/about-me",
      image: "/images/projects/career-chatbot.png"
    },
    {
      title: "Mailer Service",
      description: "Firebase function that uses NodeMailer to contact messages to my email.",
      technologies: ["Firebase", "NodeMailer", "TypeScript"],
      github: "https://github.com/ArthurCCruz/mailer-service",
      image: "/images/projects/mailer-service.png"
    },
    {
      title: "RabbitMQ Study",
      description: "Nothing too fancy, just me playing with RabbitMQ and some other technologies.",
      technologies: ["RabbitMQ", "Node.js", "TypeScript", "Docker"],
      github: "https://github.com/ArthurCCruz/rabbitmq-study",
      image: "/images/projects/rabbitmq-study.png"
    }
  ];

  const professionalProjects: Project[] = [
    {
      title: "Prisma Agro - Rural Insurance Platform",
      description: "Technical Lead at PrismaAgro Corretora. Built scalable full-stack applications reducing quotation time from hours to real-time. Architected multi-tenant systems with AWS cloud infrastructure and integrations with major insurance companies, allowing the management of the entire insurance lifecycle.",
      technologies: ["TypeScript", "Node.js", "React", "AWS", "GraphQL", "MongoDB"],
      website: "https://prismaagro.com.br",
      image: "/images/projects/prisma-agro.jpeg"
    },
    {
      title: "Odoo - ERP Solutions",
      description: "Software Engineer at Odoo delivering tailored ERP solutions in supply chain and stock management. Translated customer requirements into accurate estimations and extended core functionalities through hands-on development across diverse industries.",
      technologies: ["Python", "Odoo", "PostgreSQL", "JavaScript", "CSS", "HTML"],
      website: "https://odoo.com",
      image: "/images/projects/odoo-erp.jpeg"
    },
    {
      title: "Raízs - Agricultural ERP Platform",
      description: "Technical Lead and Software Engineer at Raízs, an organic food distributor and e-commerce platform. Directed technical evolution supporting 1,000% sales increase. Implemented Odoo ERP in paper-based operations, developed custom product basket algorithms, and built serverless AWS integrations.",
      technologies: ["Python", "Odoo", "PostgreSQL", "AWS Lambda", "React", "TypeScript"],
      website: "https://www.raizs.com.br",
      image: "/images/projects/raizs.png"
    }
  ];


  return (
    <SectionWrapper id="projects" backgroundColor="secondary">
      <Container maxWidth="6xl">
        <SectionTitle size="xl" className="mb-16">
          My Projects
        </SectionTitle>
        
        {/* Professional Projects */}
        <div className="mb-16">
          <SectionDivider title="Professional" color="primary" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {professionalProjects.map((project, index) => (
              <Card key={index} hover className="p-0">
                <ProjectCard project={project} />
              </Card>
            ))}
          </div>
        </div>

        {/* Personal Projects */}
        <div>
          <SectionDivider title="Personal" color="secondary" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {personalProjects.map((project, index) => (
              <Card key={index} hover className="p-0">
                <ProjectCard project={project} />
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
