export type Company = 'Linda Mar Associates' | 'Inlaze';

export interface Project {
  name: string;
  company: Company;
  url?: string;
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
    company: 'Linda Mar Associates',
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
    company: 'Linda Mar Associates',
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
    company: 'Linda Mar Associates',
    url: 'https://www.b2ai.dev',
    description: {
      en: 'AI automation platform powering intelligent workflows, MCP servers, and AI-driven code review across the company.',
      es: 'Plataforma de automatización con IA que impulsa workflows inteligentes, servidores MCP y revisión de código con IA en toda la empresa.',
    },
    contributions: {
      en: [
        'Authored 5 Claude Code skills for the shared repo (timesheet, harvest-audit, code-reviewer, secure-development, skills-project-setup), used team-wide',
        'Built and deployed gdrive MCP server with Sheets/Docs/Drive management',
        'Deployed AI code-reviewer bot running in SmartPay CI on every merge request',
        'Productionized n8n flows: Ascent DLP alert categorizer and Cordial Orca SOC2 alerts',
        'Designed voice agent for Founders & Funders qualification + security advisor refactor',
        'Authored CodeGuard AI product proposal (architecture, FENRIR funnel, OpenCode benchmark)',
        'Optimized infra with Terraform (Tailscale removal, VM migration, Cloudflare whitelist)',
      ],
      es: [
        'Creé 5 skills de Claude Code para el repo compartido (timesheet, harvest-audit, code-reviewer, secure-development, skills-project-setup), usadas por todo el equipo',
        'Construí y desplegué un servidor MCP de gdrive con gestión de Sheets/Docs/Drive',
        'Desplegué bot de code review con IA corriendo en CI de SmartPay en cada merge request',
        'Llevé a producción flujos n8n: categorizador de alertas DLP de Ascent y alertas SOC2 de Cordial Orca',
        'Diseñé agente de voz para flujo de calificación Founders & Funders + refactor de security advisor',
        'Autoré propuesta de producto CodeGuard AI (arquitectura, embudo FENRIR, benchmark OpenCode)',
        'Optimicé infraestructura con Terraform (remoción de Tailscale, migración de VM, whitelist en Cloudflare)',
      ],
    },
    technologies: ['Claude Code', 'MCP', 'n8n', 'Terraform', 'Node.js', 'AI/ML'],
  },
  {
    name: 'TailFin / CPD',
    company: 'Linda Mar Associates',
    url: 'https://www.clientpaydirect.com',
    description: {
      en: 'Financial reporting demo with Xero ledger integration, delivered on a tight 3-week window to unblock client engagement.',
      es: 'Demo de reportería financiera con integración del libro contable de Xero, entregada en 3 semanas para desbloquear la negociación con el cliente.',
    },
    contributions: {
      en: [
        'Designed end-to-end architecture for the financial reporting demo',
        'Delivered Xero ledger integration prototype in 3 weeks',
        'Unblocked client engagement and follow-on scope',
      ],
      es: [
        'Diseñé arquitectura end-to-end del demo de reportería financiera',
        'Entregué prototipo de integración con libro contable de Xero en 3 semanas',
        'Desbloqueé la negociación con el cliente y alcance posterior',
      ],
    },
    technologies: ['Node.js', 'Xero API', 'TypeScript'],
  },
  {
    name: 'StretchBill',
    company: 'Linda Mar Associates',
    url: 'https://www.stretchbill.com',
    description: {
      en: 'PCI-compliant payments demo for healthcare billing, integrating Pay Theory SDK and a Stripe card-processing flow.',
      es: 'Demo de pagos PCI-compliant para facturación de salud, integrando el SDK de Pay Theory y un flujo de procesamiento de tarjetas con Stripe.',
    },
    contributions: {
      en: [
        'Delivered Pay Theory PCI-compliant SDK demo in 8 weeks',
        'Designed Stripe card-processing integration for healthcare billing',
        'Defined PCI-scoped architecture and tokenization flow',
      ],
      es: [
        'Entregué demo del SDK PCI-compliant de Pay Theory en 8 semanas',
        'Diseñé integración con Stripe para procesamiento de tarjetas en facturación de salud',
        'Definí arquitectura con alcance PCI y flujo de tokenización',
      ],
    },
    technologies: ['Pay Theory', 'Stripe', 'Node.js', 'TypeScript'],
  },
  {
    name: 'Cluny Advisors',
    company: 'Linda Mar Associates',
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
    company: 'Inlaze',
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
    company: 'Inlaze',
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
    company: 'Inlaze',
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
