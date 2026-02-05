export interface Experience {
  company: string;
  position: {
    en: string;
    es: string;
  };
  location: string;
  startDate: string;
  endDate: string | null;
  highlights: {
    en: string[];
    es: string[];
  };
}

export const experiences: Experience[] = [
  {
    company: 'Linda Mar Associates',
    position: {
      en: 'Tech Lead / Senior Software Engineer',
      es: 'Líder Técnico / Senior Software Engineer',
    },
    location: 'Pereira, Colombia',
    startDate: '2025-07',
    endDate: null,
    highlights: {
      en: [
        'Lead technology modernization project migrating legacy Ruby on Rails to Java/Spring Boot microservices on AWS Kubernetes',
        'Design phased migration architecture for 15+ microservices',
        'Coordinate distributed team across 3 time zones (US-Colombia)',
        'Implement CI/CD pipelines with GitLab and zero-downtime deployments',
      ],
      es: [
        'Liderar proyecto de modernización migrando Ruby on Rails a microservicios Java/Spring Boot en AWS Kubernetes',
        'Diseñar arquitectura de migración por fases para +15 microservicios',
        'Coordinar equipo distribuido entre 3 zonas horarias (US-Colombia)',
        'Implementar pipelines CI/CD con GitLab y deployments zero-downtime',
      ],
    },
  },
  {
    company: 'Inlaze',
    position: {
      en: 'Tech Lead / Software Architect',
      es: 'Líder Técnico / Arquitecto de Software',
    },
    location: 'Bogotá, Colombia',
    startDate: '2022-12',
    endDate: '2025-06',
    highlights: {
      en: [
        'Lead projects using Node.js, NestJS, React and TypeScript for scalable solutions',
        'Optimize infrastructure from monolith to microservices with Redis and PostgreSQL',
        'Implement AWS infrastructure with Terraform, reducing costs by 53%',
        'Lead hiring processes for 25+ professionals',
        'Obtain ISO 9001 and ISO 27001 certifications',
      ],
      es: [
        'Liderar proyectos con Node.js, NestJS, React y TypeScript para soluciones escalables',
        'Optimizar infraestructura de monolito a microservicios con Redis y PostgreSQL',
        'Implementar infraestructura AWS con Terraform, reduciendo costos en 53%',
        'Liderar procesos de contratación de +25 profesionales',
        'Obtener certificaciones ISO 9001 e ISO 27001',
      ],
    },
  },
  {
    company: 'Placis',
    position: {
      en: 'FullStack Developer',
      es: 'Desarrollador FullStack',
    },
    location: 'Pereira, Colombia',
    startDate: '2022-05',
    endDate: '2022-12',
    highlights: {
      en: [
        'Develop web applications with React, Node.js and TypeScript',
        'Optimize queries with PostgreSQL and Redis, improving response times by 30%',
        'Maintain test coverage above 85%',
      ],
      es: [
        'Desarrollar aplicaciones web con React, Node.js y TypeScript',
        'Optimizar consultas con PostgreSQL y Redis, mejorando tiempos en 30%',
        'Mantener cobertura de tests superior al 85%',
      ],
    },
  },
  {
    company: 'Freelance',
    position: {
      en: 'FullStack Developer',
      es: 'Desarrollador FullStack',
    },
    location: 'Pereira, Colombia',
    startDate: '2021-01',
    endDate: '2022-04',
    highlights: {
      en: [
        'Develop applications with React, Node.js, MySQL and FastAPI',
        'Design RESTful APIs for inventory and billing, reducing manual errors by 40%',
        'Automate processes with Python and Pandas',
      ],
      es: [
        'Desarrollar aplicaciones con React, Node.js, MySQL y FastAPI',
        'Diseñar APIs RESTful para inventario y facturación, reduciendo errores en 40%',
        'Automatizar procesos con Python y Pandas',
      ],
    },
  },
];
