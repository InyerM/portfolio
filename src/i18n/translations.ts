export const translations = {
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      available: 'Available for new projects',
      bio: 'I lead teams and design scalable cloud architectures. Specialized in transforming monolithic systems into efficient microservices while building high-performance teams.',
      cta: {
        projects: 'View Projects',
        contact: 'Contact Me',
      },
      scroll: 'Scroll',
    },
    about: {
      title: 'About Me',
      subtitle: 'Learn about my journey and what drives me',
      description1:
        'With over {years} years of software development experience, I specialize in leading technical teams and designing scalable cloud architectures. My focus is on transforming monolithic systems into efficient microservices, optimizing both performance and operational costs.',
      description2:
        "I've led distributed teams across multiple time zones, managing projects for international clients with English communication. My passion is driving technological innovation while building high-performance teams.",
      stats: {
        years: 'Years of experience',
        hired: 'Professionals hired',
        costs: 'Cost reduction',
        microservices: 'Microservices designed',
        projects: 'Projects delivered',
        integrations: 'Integrations & APIs',
      },
    },
    projects: {
      title: 'Projects',
      subtitle: "Some of the products I've contributed software solutions to",
      contribution: 'My contribution',
    },
    experience: {
      title: 'Experience',
      subtitle: 'My professional journey',
      present: 'Present',
    },
    skills: {
      title: 'Technologies',
      subtitle: 'Tools and technologies I work with',
      categories: {
        languages: 'Languages',
        frameworks: 'Frameworks',
        devops: 'DevOps & Cloud',
        databases: 'Databases',
        testing: 'Testing',
        ai: 'AI & Automation',
        integrations: 'Integrations',
        soft: 'Soft Skills',
      },
    },
    contact: {
      title: 'Contact',
      subtitle: "Have a project in mind? Let's talk!",
      email: 'Email',
      location: 'Location',
      cta: 'Send email',
      available:
        'Available for freelance projects, technical consulting, and leadership opportunities.',
      form: {
        name: 'Name',
        namePlaceholder: 'Your name',
        email: 'Email',
        emailPlaceholder: 'your@email.com',
        message: 'Message',
        messagePlaceholder: 'Tell me about your project...',
        send: 'Send Message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'Something went wrong. Please try again.',
        or: 'or',
        directEmail: 'Send direct email',
      },
    },
    footer: {
      rights: 'All rights reserved.',
      madeWith: 'Made with',
      using: 'using Astro',
    },
  },
  es: {
    nav: {
      about: 'Sobre mí',
      projects: 'Proyectos',
      experience: 'Experiencia',
      skills: 'Skills',
      contact: 'Contacto',
    },
    hero: {
      greeting: 'Hola, soy',
      available: 'Disponible para nuevos proyectos',
      bio: 'Lidero equipos y diseño arquitecturas escalables en la nube. Especializado en transformar sistemas monolíticos en microservicios eficientes mientras formo equipos de alto rendimiento.',
      cta: {
        projects: 'Ver proyectos',
        contact: 'Contactar',
      },
      scroll: 'Scroll',
    },
    about: {
      title: 'Sobre mí',
      subtitle: 'Conoce mi trayectoria y lo que me apasiona',
      description1:
        'Con más de {years} años de experiencia en desarrollo de software, me especializo en liderar equipos técnicos y diseñar arquitecturas escalables en la nube. Mi enfoque está en transformar sistemas monolíticos en microservicios eficientes, optimizando tanto el rendimiento como los costos operativos.',
      description2:
        'He liderado equipos distribuidos en múltiples zonas horarias, gestionando proyectos para clientes internacionales con comunicación en inglés. Mi pasión es impulsar la innovación tecnológica mientras formo equipos de alto rendimiento.',
      stats: {
        years: 'Años de experiencia',
        hired: 'Profesionales contratados',
        costs: 'Reducción de costos',
        microservices: 'Microservicios diseñados',
        projects: 'Proyectos entregados',
        integrations: 'Integraciones & APIs',
      },
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Algunos de los productos en los que he aportado soluciones de software',
      contribution: 'Mi aporte',
    },
    experience: {
      title: 'Experiencia',
      subtitle: 'Mi trayectoria profesional',
      present: 'Presente',
    },
    skills: {
      title: 'Tecnologías',
      subtitle: 'Herramientas y tecnologías con las que trabajo',
      categories: {
        languages: 'Lenguajes',
        frameworks: 'Frameworks',
        devops: 'DevOps & Cloud',
        databases: 'Bases de Datos',
        testing: 'Testing',
        ai: 'IA & Automatización',
        integrations: 'Integraciones',
        soft: 'Soft Skills',
      },
    },
    contact: {
      title: 'Contacto',
      subtitle: '¿Tienes un proyecto en mente? ¡Hablemos!',
      email: 'Email',
      location: 'Ubicación',
      cta: 'Enviar email',
      available:
        'Disponible para proyectos freelance, consultoría técnica y oportunidades de liderazgo.',
      form: {
        name: 'Nombre',
        namePlaceholder: 'Tu nombre',
        email: 'Email',
        emailPlaceholder: 'tu@email.com',
        message: 'Mensaje',
        messagePlaceholder: 'Cuéntame sobre tu proyecto...',
        send: 'Enviar Mensaje',
        sending: 'Enviando...',
        success: '¡Mensaje enviado con éxito!',
        error: 'Algo salió mal. Por favor intenta de nuevo.',
        or: 'o',
        directEmail: 'Enviar email directo',
      },
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      madeWith: 'Hecho con',
      using: 'usando Astro',
    },
  },
} as const;

export type Locale = keyof typeof translations;
export type TranslationKey = keyof (typeof translations)['en'];
