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
  languages: ['JavaScript', 'TypeScript', 'Python', 'SQL'],
  frameworks: ['Node.js', 'Express.js', 'NestJS', 'React', 'Next.js', 'FastAPI', 'Astro'],
  devops: ['AWS', 'Terraform', 'Jenkins', 'ArgoCD', 'GitHub Actions', 'Docker', 'Kubernetes'],
  databases: ['PostgreSQL', 'Redis', 'MySQL'],
  testing: ['Jest', 'Vitest', 'Playwright'],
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
