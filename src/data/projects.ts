export interface Project {
  name: string;
  url: string;
  description: {
    en: string;
    es: string;
  };
  contributions: {
    en: string[];
    es: string[];
  };
  technologies: string[];
}

export const projects: Project[] = [
  {
    name: 'SmartPay Lease',
    url: 'https://home.smartpaylease.com',
    description: {
      en: 'Leasing management platform for the US market, facilitating backoffice processes and lease contract management.',
      es: 'Plataforma de gestión de leasing para el mercado estadounidense, facilitando procesos de backoffice y gestión de contratos.',
    },
    contributions: {
      en: [
        'Led technology migration to Next.js and Java',
        'Coordinated high-performance team with 100% English communication',
        'Developed backoffice features and client modules',
      ],
      es: [
        'Lideré migración tecnológica hacia Next.js y Java',
        'Coordiné equipo de alto rendimiento con comunicación 100% en inglés',
        'Desarrollé funcionalidades de backoffice y módulos para clientes',
      ],
    },
    technologies: ['Next.js', 'Java', 'AWS', 'Kubernetes'],
  },
  {
    name: 'Embrace',
    url: 'https://getembrace.co',
    description: {
      en: 'Comprehensive donations and subscriptions platform with identity validation for non-profit organizations.',
      es: 'Plataforma integral de donaciones y suscripciones con validación de identidad para organizaciones sin fines de lucro.',
    },
    contributions: {
      en: [
        'Developed the complete application from scratch',
        'Integrated payment gateways, KYC and identity validations',
        'Implemented donations and subscriptions modules',
      ],
      es: [
        'Desarrollé la aplicación completa de principio a fin',
        'Integré pasarelas de pago, KYC y validaciones de identidad',
        'Implementé módulos de donaciones y suscripciones',
      ],
    },
    technologies: ['Node.js', 'React', 'PostgreSQL', 'AWS'],
  },
  {
    name: 'B2AI',
    url: 'https://www.b2ai.dev',
    description: {
      en: 'Enterprise automation solutions using artificial intelligence and automated workflows.',
      es: 'Soluciones de automatización empresarial utilizando inteligencia artificial y workflows automatizados.',
    },
    contributions: {
      en: [
        'Led team in designing solutions with n8n',
        'Architected enterprise automation workflows',
      ],
      es: [
        'Lideré equipo en diseño de soluciones con n8n',
        'Arquitecté flujos de automatización empresarial',
      ],
    },
    technologies: ['n8n', 'Node.js', 'AI/ML'],
  },
  {
    name: 'Cluny Advisors',
    url: 'https://www.clunyadvisors.com',
    description: {
      en: 'Management system for law firm with data processing and legal information standardization.',
      es: 'Sistema de gestión para firma de abogados con procesamiento de datos y estandarización de información legal.',
    },
    contributions: {
      en: [
        'Led development team',
        'Designed ETLs for data organization and standardization',
        'Implemented infrastructure with Vercel and Supabase',
      ],
      es: [
        'Lideré equipo de desarrollo',
        'Diseñé ETLs para organización y estandarización de datos',
        'Implementé infraestructura con Vercel y Supabase',
      ],
    },
    technologies: ['Next.js', 'Supabase', 'Vercel', 'PostgreSQL'],
  },
  {
    name: 'Commizzion',
    url: 'https://commizzion.com',
    description: {
      en: 'Betting affiliate platform with backoffice modules, statistics and connections with multiple APIs.',
      es: 'Plataforma de afiliados para casas de apuestas con módulos de backoffice, estadísticas y conexiones con múltiples APIs.',
    },
    contributions: {
      en: [
        'Led developer team for all features',
        'Developed betting house connections',
        'Implemented backoffice and statistics module',
        'Integrated Google and Microsoft APIs',
      ],
      es: [
        'Lideré equipo de developers para todas las funcionalidades',
        'Desarrollé conexiones con casas de apuestas',
        'Implementé módulo de backoffice y estadísticas',
        'Integré APIs de Google y Microsoft',
      ],
    },
    technologies: ['Node.js', 'NestJS', 'React', 'PostgreSQL', 'Redis'],
  },
  {
    name: 'Gannar',
    url: 'https://gannar.com',
    description: {
      en: 'Microservices architecture for betting platform with payment integration and risk management.',
      es: 'Arquitectura de microservicios para casa de apuestas con integración de pagos y gestión de riesgos.',
    },
    contributions: {
      en: [
        'Designed complete microservices architecture with Kafka',
        'Implemented payment gateway integration',
        'Developed identity validation and risk management modules',
      ],
      es: [
        'Diseñé arquitectura completa de microservicios con Kafka',
        'Implementé integración de pasarelas de pago',
        'Desarrollé módulos de validación de identidad y gestión de riesgos',
      ],
    },
    technologies: ['Node.js', 'Kafka', 'Microservices', 'AWS'],
  },
  {
    name: 'Blaze / Stake / Betano',
    url: 'https://blaze.bet.br',
    description: {
      en: 'Technical consulting for betting platforms across multiple Latin American countries.',
      es: 'Consultoría técnica para plataformas de apuestas en múltiples países de Latinoamérica.',
    },
    contributions: {
      en: [
        'Provided technical consulting',
        'Developed reporting API integrations',
        'Ensured zero risk of truncated or corrupted data',
      ],
      es: [
        'Proporcioné consultoría técnica',
        'Desarrollé integraciones de APIs de reportería',
        'Garanticé cero riesgos de datos truncados o corruptos',
      ],
    },
    technologies: ['APIs', 'Node.js', 'Data Integration'],
  },
];
