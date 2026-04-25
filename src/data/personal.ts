const CAREER_START_DATE = new Date('2021-01-01');

export function getYearsOfExperience(): number {
  const now = new Date();
  const years = (now.getTime() - CAREER_START_DATE.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  return Math.floor(years);
}

export const personal = {
  name: 'Inyer Marin Medina',
  brandName: '</InyerM>',
  role: {
    en: 'Tech Lead & Software Architect',
    es: 'Líder Técnico & Arquitecto de Software',
  },
  location: 'Pereira, Colombia',
  email: 'inyermedina10@gmail.com',
  phone: '+57 3195963135',
  social: {
    linkedin: 'https://linkedin.com/in/inyerm',
    github: 'https://github.com/InyerM',
  },
} as const;

export const rotatingWords = {
  en: [
    'scalable architectures',
    'high-performance teams',
    'cloud solutions',
    'innovative products',
  ],
  es: [
    'arquitecturas escalables',
    'equipos de alto rendimiento',
    'soluciones cloud',
    'productos innovadores',
  ],
} as const;

export const skills = {
  languages: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL'],
  frameworks: [
    'Node.js',
    'Express.js',
    'NestJS',
    'Spring Boot',
    'React',
    'Next.js',
    'FastAPI',
    'Astro',
  ],
  devops: [
    'AWS',
    'Terraform',
    'Kubernetes',
    'Docker',
    'Jenkins',
    'ArgoCD',
    'GitHub Actions',
    'GitLab CI/CD',
    'Cloudflare',
  ],
  databases: ['PostgreSQL', 'Redis', 'MySQL'],
  testing: ['Jest', 'Vitest', 'Playwright'],
  ai: ['Claude Code', 'MCP', 'n8n', 'AI/ML', 'Voice Agents', 'AI Code Review'],
  integrations: [
    'Stripe',
    'Pay Theory',
    'Sila',
    'Plaid',
    'Xero',
    'Kafka',
    'Google APIs',
    'Microsoft APIs',
  ],
  soft: {
    en: [
      'Technical Leadership',
      'Strategic Decision Making',
      'Agile Management',
      'Complex Problem Solving',
    ],
    es: [
      'Liderazgo técnico',
      'Toma de decisiones estratégicas',
      'Gestión ágil',
      'Resolución de problemas complejos',
    ],
  },
  languages_spoken: [
    { name: { en: 'Spanish', es: 'Español' }, level: { en: 'Native', es: 'Nativo' } },
    { name: { en: 'English', es: 'Inglés' }, level: 'B2' },
  ],
} as const;
