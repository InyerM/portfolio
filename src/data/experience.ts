export interface Experience {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    company: 'Linda Mar Associates',
    position: 'Tech Lead / Senior Software Engineer',
    location: 'Pereira, Colombia',
    startDate: '2025-07',
    endDate: 'Presente',
    highlights: [
      'Liderar proyecto de modernización tecnológica migrando componentes legacy Ruby on Rails hacia microservicios Java/Spring Boot en AWS Kubernetes',
      'Diseñar arquitectura de migración por fases para +15 microservicios',
      'Coordinar equipo distribuido entre 3 zonas horarias (US-Colombia)',
      'Implementar pipelines CI/CD con GitLab y gestionar deployments con enfoque zero-downtime',
    ],
  },
  {
    company: 'Inlaze',
    position: 'Tech Lead / Software Architect',
    location: 'Bogotá, Colombia',
    startDate: '2022-12',
    endDate: '2025-06',
    highlights: [
      'Liderar proyectos utilizando Node.js, NestJS, React y TypeScript para desarrollar soluciones escalables',
      'Optimizar infraestructura de sistema monolítico a microservicios con Redis y PostgreSQL',
      'Implementar infraestructura en AWS con Terraform, reduciendo costos en un 53%',
      'Liderar procesos de contratación de más de 25 profesionales',
      'Obtener certificaciones ISO 9001 e ISO 27001',
    ],
  },
  {
    company: 'Placis',
    position: 'FullStack Developer',
    location: 'Pereira, Colombia',
    startDate: '2022-05',
    endDate: '2022-12',
    highlights: [
      'Desarrollar aplicaciones web con React, Node.js y TypeScript',
      'Optimizar consultas con PostgreSQL y Redis, mejorando tiempos de respuesta en un 30%',
      'Mantener cobertura de tests superior al 85%',
    ],
  },
  {
    company: 'Freelance',
    position: 'FullStack Developer',
    location: 'Pereira, Colombia',
    startDate: '2021-01',
    endDate: '2022-04',
    highlights: [
      'Desarrollar aplicaciones con React, Node.js, MySQL y FastAPI',
      'Diseñar APIs RESTful para inventario y facturación, reduciendo errores manuales en un 40%',
      'Automatizar procesos con Python y Pandas',
    ],
  },
];
