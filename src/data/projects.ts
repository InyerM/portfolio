export interface Project {
  name: string;
  url: string;
  description: string;
  contributions: string[];
  technologies: string[];
  logo?: string;
}

export const projects: Project[] = [
  {
    name: 'SmartPay Lease',
    url: 'https://home.smartpaylease.com',
    description:
      'Plataforma de gestión de leasing para el mercado estadounidense, facilitando procesos de backoffice y gestión de contratos de arrendamiento.',
    contributions: [
      'Lideré migración tecnológica hacia Next.js y Java',
      'Coordiné equipo de alto rendimiento en comunicación 100% en inglés',
      'Desarrollé funcionalidades de backoffice y módulos para clientes',
    ],
    technologies: ['Next.js', 'Java', 'AWS', 'Kubernetes'],
  },
  {
    name: 'Embrace',
    url: 'https://getembrace.co',
    description:
      'Plataforma integral de donaciones y suscripciones con validación de identidad para organizaciones sin fines de lucro.',
    contributions: [
      'Desarrollé la aplicación completa de principio a fin',
      'Integré pasarelas de pago, KYC y validaciones de identidad',
      'Implementé módulos de donaciones y suscripciones',
    ],
    technologies: ['Node.js', 'React', 'PostgreSQL', 'AWS'],
  },
  {
    name: 'B2AI',
    url: 'https://www.b2ai.dev',
    description:
      'Soluciones de automatización empresarial utilizando inteligencia artificial y workflows automatizados.',
    contributions: [
      'Lideré equipo en diseño de soluciones con n8n',
      'Arquitecté flujos de automatización empresarial',
    ],
    technologies: ['n8n', 'Node.js', 'AI/ML'],
  },
  {
    name: 'Cluny Advisors',
    url: 'https://www.clunyadvisors.com',
    description:
      'Sistema de gestión para firma de abogados con procesamiento de datos y estandarización de información legal.',
    contributions: [
      'Lideré equipo de desarrollo',
      'Diseñé ETLs para organización y estandarización de datos',
      'Implementé infraestructura con Vercel y Supabase',
    ],
    technologies: ['Next.js', 'Supabase', 'Vercel', 'PostgreSQL'],
  },
  {
    name: 'Commizzion',
    url: 'https://commizzion.com',
    description:
      'Plataforma de afiliados para casas de apuestas con módulos de backoffice, estadísticas y conexiones con múltiples APIs.',
    contributions: [
      'Lideré equipo de developers para todas las funcionalidades',
      'Desarrollé conexiones con casas de apuestas',
      'Implementé módulo de backoffice y estadísticas',
      'Integré APIs de Google y Microsoft',
    ],
    technologies: ['Node.js', 'NestJS', 'React', 'PostgreSQL', 'Redis'],
  },
  {
    name: 'Gannar',
    url: 'https://gannar.com',
    description:
      'Arquitectura de microservicios para casa de apuestas con integración de pagos y gestión de riesgos.',
    contributions: [
      'Diseñé arquitectura completa de microservicios con Kafka',
      'Implementé integración de pasarelas de pago',
      'Desarrollé módulos de validación de identidad y gestión de riesgos',
    ],
    technologies: ['Node.js', 'Kafka', 'Microservices', 'AWS'],
  },
  {
    name: 'Blaze / Stake / Betano',
    url: 'https://blaze.bet.br',
    description:
      'Consultoría técnica para plataformas de apuestas en múltiples países de Latinoamérica.',
    contributions: [
      'Proporcioné consultoría técnica',
      'Desarrollé integraciones de APIs de reportería',
      'Garanticé cero riesgos de datos truncados o corruptos',
    ],
    technologies: ['APIs', 'Node.js', 'Data Integration'],
  },
];
