export type Locale = "en" | "es";

export interface Service {
  title: string;
  description: string;
}

export interface Project {
  slug: string; /*Add*/
  client: string;
  title: string;
  description: string;
  url: string;
  image?: string;
  detailImage?: string;
}

export interface StudyCase {
  slug: string; //add
  client: string;
  title: string;
  description: string;
  url: string;
  image?: string; //add
  detailImage?: string;
}

export interface AboutMeContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  experienceTitle: string;
  skillsTitle: string;
  facts: { label: string; value: string }[];
  experience: { period: string; role: string; organization: string }[];
  skills: string[];
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  description: string;
  linkedIn: string;
  linkedInUrl: string;
  behance: string;
  behanceUrl: string;
}

export interface Labels {
  home: string;
  selectedWork: string;
  about: string;
  email: string;
  portfolio: string;
  portfolioOverview: string;
  viewSelectedWork: string;
  yearsExperience: string;
  projects: string;
  featuredProjects: string;
  caseStudies: string;
  caseStudiesTitle: string;
  viewMore: string;
  viewCaseStudy: string;
  profileDetails: string;
  downloadCv: string;
  portraitAlt: string;
  languageSwitch: string;
}

export interface Homepage {
  locale: Locale;
  name: string;
  role: string;
  introduction: string;
  availability: string;
  email: string;
  location: string;
  aboutTitle: string;
  aboutBody: string;
  services: Service[];
  experienceStartYear: number;
  projectCount: string;
  featuredProject: Project;
  projects: Project[];
  featuredStudyCase: StudyCase;
  studyCases: StudyCase[];
  resumeUrl: string;
  aboutMe: AboutMeContent;
  contact: ContactContent;
  labels: Labels;
}

const shared = {
  name: "Aurora Alvarez",
  email: "aurora.alvarezbarriga@gmail.com",
  experienceStartYear: 2024,
  projectCount: "03",
  resumeUrl: "/Yanela_Alvarez_UX_Designer_Resume.pdf",
};

export const homepages: Record<Locale, Homepage> = {
  en: {
    ...shared,
    locale: "en",
    role: "Product & UX Designer",
    introduction:
      "I turn complex products into clear, useful experiences — from the first sketch to the final interaction.",
    availability: "Available for select projects · 2026",
    location: "Peru",
    aboutTitle: "Designing with curiosity, clarity, and care.",
    aboutBody:
      "I partner with ambitious teams to understand their users, sharpen the product story, and design experiences that feel inevitable.",
    services: [
      {
        title: "Product strategy",
        description:
          "Research, discovery, and a practical direction for what to build next.",
      },
      {
        title: "UX & interaction",
        description:
          "Flows, prototypes, and thoughtful interaction patterns for complex products.",
      },
      {
        title: "Visual systems",
        description:
          "Expressive, accessible interfaces built to stay coherent as products grow.",
      },
    ],
    // EDICION en Ingles - de cada proyecto o caso de estudio
    featuredProject: {
      slug: "SIGI",
      client: "REGIONAL GOVERNMENT OF CUSCO",
      title: "CUSCO REGIONAL GOVERNMENT MODERNIZATION PROJECT",
      description:
        "An initiative for the Regional Government of Cusco to modernize public management by improving internal processes.",
      url: "/projects/sigi-pre",
      image: "/images/projects/hero-preview.png",
      detailImage: "/images/projects/sigi-pre.png",
    },
    projects: [
      {
        slug: "investment-management",
        client: "QOSQOMPOSTA",
        title: "INFORMATION ARCHITECTURE & WEB DESIGN",
        description:
          "A project for Qosqomposta focused on structuring its information and designing a web experience aligned with its workflow.",
        url: "/projects/investment-management",
        image: "/images/projects/sigi-pre.png",
      },
    ],
    featuredStudyCase: {
      slug: "sigi-pre-modernizing",
      client: "CONECTO",
      title: "MENTORSHIP & CAREER GUIDANCE APP",
      description:
        "A case study on an app built to connect people with mentors and guide their professional career growth.",
      url: "/study-cases/sigi-pre-modernizing",
      image: "/images/study-cases/hero-preview.png",
      detailImage: "/images/study-cases/sigi-pre.png",
    },
    studyCases: [
      {
        slug: "sigi-pre-onboarding",
        client: "TOURISM WEB",
        title: "INFORMATION ARCHITECTURE & DESIGN",
        description:
          "A case study on researching, structuring information, and designing a web experience tailored to tourism in the city of Cusco.",
        url: "/study-cases/sigi-pre-onboarding",
        image: "/images/study-cases/sigi-pre.png",
      },
    ],
    aboutMe: {
      eyebrow: "About me",
      title: "My professional journey",
      paragraphs: [
        "My journey began in Systems Engineering, where I learned about logic, structure, and problem-solving. Over time, I discovered a special interest in designing digital experiences and began specializing in UX/UI design.",
        "My technical background became one of my greatest strengths: a bridge between analytical engineering thinking and the creativity of design.",
      ],
      experienceTitle: "Experience",
      skillsTitle: "Skills",
      facts: [
        { label: "Profession", value: "Systems Engineer · UAC" },
        {
          label: "Languages",
          value: "Spanish (native) · English · Portuguese",
        },
      ],
      experience: [
        {
          period: "2025 · Present",
          role: "UX/UI Designer",
          organization: "CUSCO REGIONAL GOVERNMENT",
        },
        { period: "2024 · 25", role: "Programmer", organization: "CAJA CUSCO" },
        {
          period: "2022 · 23",
          role: "UX/UI Designer",
          organization: "QOSOQMPOSTA",
        },
        {
          period: "2021 · 22",
          role: "Programmer",
          organization: "VALENCIA TRAVEL",
        },
      ],
      skills: [
        "Figma",
        "Systems design",
        "User research",
        "Wireframing",
        "Prototyping",
        "Accessibility",
        "Teamwork",
        "Communication",
        "Scrum",
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Start a conversation",
      description:
        "Always open to conversations about design, technology, and new opportunities.",
      linkedIn: "/in/yanela-alvarez",
      linkedInUrl: "https://www.linkedin.com/in/yanela-alvarez",
      behance: "/yanelaalvarez",
      behanceUrl: "https://www.behance.net/yanelaalvarez",
    },
    labels: {
      home: "Home",
      selectedWork: "Selected work",
      about: "About",
      email: "Email",
      portfolio: "Portfolio",
      portfolioOverview: "Portfolio overview",
      viewSelectedWork: "View selected work",
      yearsExperience: "Years of experience",
      projects: "Projects",
      featuredProjects: "Selected projects",
      caseStudies: "Case studies",
      caseStudiesTitle: "From research to the final product",
      viewMore: "View more",
      viewCaseStudy: "View case study",
      profileDetails: "Profile details",
      downloadCv: "Download Resume",
      portraitAlt: "Portrait of Yanela Alvarez",
      languageSwitch: "Cambiar a español",
    },
  },
  es: {
    ...shared,
    locale: "es",
    role: "Diseñadora de Producto y UX",
    introduction:
      "Convierto productos complejos en experiencias claras y útiles, desde el primer boceto hasta la interacción final.",
    availability: "Disponible para proyectos seleccionados · 2026",
    location: "Peru",
    aboutTitle: "Diseñando con curiosidad, claridad y cuidado.",
    aboutBody:
      "Colaboro con equipos ambiciosos para comprender a sus usuarios, definir la historia del producto y diseñar experiencias que se sientan inevitables.",
    services: [
      {
        title: "Estrategia de producto",
        description:
          "Investigación, descubrimiento y una dirección práctica sobre qué construir después.",
      },
      {
        title: "UX e interacción",
        description:
          "Flujos, prototipos y patrones de interacción pensados para productos complejos.",
      },
      {
        title: "Sistemas visuales",
        description:
          "Interfaces expresivas y accesibles que mantienen su coherencia al crecer.",
      },
    ],

    // EDICION en Español - de cada proyecto o caso de estudio
    // 1. TARJETA GRANDE DE ARRIBA (1 proyecto)
    featuredProject: {
      slug: "sigi-pre",
      client: "Gobierno Regional del Cusco",
      title: "PROYECTO DE MODERNIZACIÓN DEL GOBIERNO REGIONAL DEL CUSCO",
      description: "Una iniciativa para el Gobierno Regional del Cusco orientada a modernizar la gestión pública mediante la mejora de los procesos internos.",
      url: "/es/projects/sigi-pre",
      image: "/images/projects/hero-preview.png",
      detailImage: "/images/projects/sigi-pre.png",
    },

    // 2. TARJETAS BLANCAS DE ABAJO (2 proyectos separados por coma)
    projects: [
      {
        slug: "investment-management", // <--- Proyecto #2
        client: "QOSQOMPOSTA",
        title: "ARQUITECTURA DE INFORMACIÓN Y DISEÑO WEB",
        description: "Un proyecto para Qosqomposta enfocado en estructurar su información y diseñar una experiencia web alineada con su dinámica de trabajo.",
        url: "/es/projects/investment-management",
        image: "/images/projects/sigi-pre.png",
      },
    ],
    featuredStudyCase: {
      slug: "sigi-pre-modernizing",
      client: "CONECTO",
      title: "CONEXIÓN CON MENTORES Y GUÍA PROFESIONAL",
      description:
        "Un caso de estudio sobre una aplicación diseñada para conectar personas con mentores y acompañar la orientación y crecimiento de su carrera profesional.",
      url: "/es/study-cases/sigi-pre-modernizing",
      image: "/images/study-cases/hero-preview.png",
      detailImage: "/images/study-cases/sigi-pre.png",
    },
    studyCases: [
      {
        slug: "sigi-pre-onboarding",
        client: "WEB TURISTICA",
        title: "ARQUITECTURA DE INFORMACIÓN Y DISEÑO",
        description:
          "Un caso de estudio sobre el análisis, estructuración de información y diseño web enfocado en experiencias turísticas en la ciudad del Cusco.",
        url: "/es/study-cases/sigi-pre-onboarding",
        image: "/images/study-cases/sigi-pre.png",
      },
    ],
    aboutMe: {
      eyebrow: "Sobre mí",
      title: "Mi desarrollo profesional",
      paragraphs: [
        "Mi camino comenzó en la Ingeniería de Sistemas, donde aprendí sobre la lógica, la estructura y la resolución de problemas. Con el tiempo, descubrí un especial interés por el diseño de experiencias digitales y comencé a especializarme en UX/UI Design.",
        "Mi base tecnológica no se quedaba atrás, sino que se convertía en mi mayor fortaleza: el puente perfecto entre el pensamiento analítico de la ingeniería y la creatividad del diseño. Hoy me dedico a transformar procesos y necesidades de negocio en interfaces digitales funcionales e intuitivas que realmente facilitan la vida de los usuarios.",
      ],
      experienceTitle: "Experiencia",
      skillsTitle: "Habilidades",
      facts: [
        { label: "Profesión", value: "Ingeniera de Sistemas · UAC" },
        { label: "Especialidad", value: "Diseño UX/UI · Toulouse Lautrec" },
        { label: "Idiomas", value: "Español (nativo) · Inglés · Portugués" },
      ],
      experience: [
        {
          period: "2025 · actualidad",
          role: "Diseñadora UX/UI",
          organization: "GOBIERNO REGIONAL CUSCO",
        },
        {
          period: "2024 · 25",
          role: "Programadora",
          organization: "CAJA CUSCO",
        },
        {
          period: "2022 · 23",
          role: "Diseñadora UX/UI",
          organization: "QOSOQMPOSTA",
        },
        {
          period: "2021 · 22",
          role: "Programadora",
          organization: "VALENCIA TRAVEL",
        },
      ],
      skills: [
        "Figma",
        "Diseño de sistemas",
        "Investigación de usuarios",
        "Wireframing",
        "Prototipado",
        "Gestión de proyectos",
        "Accesibilidad",
        "Trabajo en equipo",
        "Comunicación",
        "Planificación",
        "HTML/CSS",
        "SCRUM",
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "Inicia la conversación",
      description:
        "Siempre abierta a conversar sobre diseño, tecnología y nuevas oportunidades.",
      linkedIn: "/in/yanela-alvarez",
      linkedInUrl: "https://www.linkedin.com/in/yanela-alvarez",
      behance: "/yanelaalvarez",
      behanceUrl: "https://www.behance.net/yanelaalvarez",
    },
    labels: {
      home: "Inicio",
      selectedWork: "Trabajo seleccionado",
      about: "Acerca de mí",
      email: "Correo",
      portfolio: "Portafolio",
      portfolioOverview: "Resumen del portafolio",
      viewSelectedWork: "Ver trabajo seleccionado",
      yearsExperience: "Años de experiencia",
      projects: "Proyectos",
      featuredProjects: "Trabajos Seleccionados",
      caseStudies: "Casos de estudio",
      caseStudiesTitle: "De la investigación al producto final",
      viewMore: "Ver más",
      viewCaseStudy: "Ver caso completo",
      profileDetails: "Detalles del perfil",
      downloadCv: "Descargar CV",
      portraitAlt: "Retrato de Yanela Aurora Alvarez",
      languageSwitch: "Switch to English",
    },
  },
};

export const homepage = homepages.en;