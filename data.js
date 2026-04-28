// Portfolio content — bilingual (EN/FR)

window.PORTFOLIO_DATA = {
  meta: {
    name: "Ayoub Alouane",
    handle: "@ayoub-alouane",
    location: "Mohammedia, Morocco",
    locationFr: "Mohammedia, Maroc",
    email: "ayoubalouane555@gmail.com",
    github: "github.com/Ayoub-ALOUANE",
    linkedin: "linkedin.com/in/ayoub-alouane",
    school: "ENSET Mohammedia",
    timezone: "GMT+1",
    status: { en: "Available for PFA internship · 2025-2026", fr: "Disponible pour stage PFA · 2025-2026" },
  },

  hero: {
    role: { en: "Data Engineer", fr: "Ingénieur Data" },
    subrole: { en: "& Full-Stack Builder", fr: "& Développeur Full-Stack" },
    typing: {
      en: ["Big Data pipelines.", "Distributed systems.", "Machine Learning.", "Full-stack products.", "IoT & embedded."],
      fr: ["Pipelines Big Data.", "Systèmes distribués.", "Machine Learning.", "Produits full-stack.", "IoT & embarqué."],
    },
    tagline: {
      en: "Engineering student turning raw data into systems that ship — from Spark clusters to React interfaces.",
      fr: "Élève ingénieur transformant la donnée brute en systèmes qui livrent — du cluster Spark à l'interface React.",
    },
  },

  about: {
    en: "I'm a 2nd-year engineering student in Big Data & Cloud Computing at ENSET Mohammedia, with a foundation in mathematics and computer science from CPGE PSI. I build across the stack — distributed data pipelines, ML models, web apps, and IoT — and I care equally about the algorithm and the interface that exposes it. Currently looking for a final-year (PFA) internship in Data Engineering or Data Science.",
    fr: "Étudiant en 2ᵉ année du cycle ingénieur Big Data & Cloud Computing à ENSET Mohammedia, avec de solides bases en mathématiques et informatique acquises en CPGE PSI. Je construis sur toute la stack — pipelines de données distribuées, modèles ML, applications web et IoT — et j'attache autant d'importance à l'algorithme qu'à l'interface qui l'expose. À la recherche d'un stage de fin d'année (PFA) en Data Engineering ou Data Science.",
    stats: [
      { value: "5+", label: { en: "Languages", fr: "Langages" } },
      { value: "12+", label: { en: "Frameworks", fr: "Frameworks" } },
      { value: "2024", label: { en: "Eng. school start", fr: "Entrée école ing." } },
      { value: "C1", label: { en: "English", fr: "Anglais" } },
    ],
  },

  experience: [
    {
      id: "metafy",
      role: { en: "Intelligent Systems Intern", fr: "Stagiaire — Systèmes Intelligents" },
      company: "Metafy Solutions",
      period: { en: "Jul 2025 · 1 month", fr: "Juillet 2025 · 1 mois" },
      type: "Internship",
      summary: {
        en: "Designed and shipped e-Facture, an internal automated invoicing platform handling the full billing lifecycle for the company.",
        fr: "Conception et développement de e-Facture, plateforme interne de facturation automatisée pour les opérations de l'entreprise.",
      },
      bullets: {
        en: [
          "Automated the invoicing cycle: XML processing, PDF generation, electronic signature, and secure legally-compliant archival.",
          "Built end-to-end with React + TypeScript on the frontend, FastAPI on the backend, PostgreSQL for storage.",
          "Delivered a production-grade tool now used internally by Metafy operations.",
        ],
        fr: [
          "Automatisation du cycle de facturation : traitement XML, génération de PDF, signature électronique et archivage sécurisé conforme aux normes légales.",
          "Stack complète : React + TypeScript en front, FastAPI en back, PostgreSQL pour le stockage.",
          "Livraison d'un outil de production utilisé en interne par les équipes Metafy.",
        ],
      },
      stack: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL"],
    },
  ],

  projects: [
    {
      id: "kssini",
      name: "Kssini",
      featured: true,
      tagline: { en: "Second-hand fashion marketplace · live at kssini.com", fr: "Marketplace mode seconde main · en ligne sur kssini.com" },
      role: { en: "Project Lead & Lead Developer", fr: "Chef de projet & Lead Developer" },
      description: {
        en: "End-to-end e-commerce marketplace for second-hand fashion in Morocco. I led the full cycle: market analysis, business plan, technical architecture, delivery.",
        fr: "Marketplace e-commerce de bout en bout pour la mode de seconde main au Maroc. J'ai piloté tout le cycle : analyse marché, business plan, architecture technique, livraison.",
      },
      highlights: {
        en: [
          "Multi-vendor flow: seller listings, buyer checkout, order tracking",
          "Custom design system in Tailwind, mobile-first",
          "Postgres schema designed for product variants and seller payouts",
          "Live in production with real users",
        ],
        fr: [
          "Flux multi-vendeurs : annonces, checkout acheteur, suivi commande",
          "Design system Tailwind sur-mesure, mobile-first",
          "Schéma PostgreSQL pensé pour les variantes produit et reversements",
          "En production avec de vrais utilisateurs",
        ],
      },
      stack: ["React", "Node.js", "PostgreSQL", "Tailwind"],
      tags: ["Web", "Full-Stack", "E-commerce"],
      link: "kssini.com",
      metric: { value: "Live", label: { en: "in production", fr: "en production" } },
    },
    {
      id: "pharmahub",
      name: "PharmaHub",
      tagline: { en: "Pharmacy services digitalization platform", fr: "Plateforme de digitalisation des services pharmaceutiques" },
      description: {
        en: "Web platform digitizing pharmacy services with geolocation, real-time medication search, and secure role-based access.",
        fr: "Plateforme web digitalisant les services de pharmacie avec géolocalisation, recherche temps réel de médicaments et gestion de rôles sécurisée.",
      },
      highlights: {
        en: [
          "Geolocation-based pharmacy discovery",
          "Real-time medication availability search",
          "Role-based access (patient / pharmacist / admin)",
        ],
        fr: [
          "Découverte de pharmacies basée sur la géolocalisation",
          "Recherche temps réel de disponibilité des médicaments",
          "Gestion de rôles (patient / pharmacien / admin)",
        ],
      },
      stack: ["Laravel", "PHP", "JavaScript", "Bootstrap"],
      tags: ["Web", "Full-Stack", "Healthcare"],
      metric: { value: "RBAC", label: { en: "3 roles", fr: "3 rôles" } },
    },
    {
      id: "bashorch",
      name: "BashOrchestrator",
      tagline: { en: "CLI tool for orchestrating script pipelines", fr: "Outil CLI d'orchestration de pipelines de scripts" },
      description: {
        en: "A CLI orchestrator for shell pipelines with parallel/sequential execution modes, cron scheduling, and automatic logging.",
        fr: "Orchestrateur CLI pour pipelines shell avec exécution parallèle/séquentielle, planification cron et journalisation automatique.",
      },
      highlights: {
        en: [
          "Parallel and sequential pipeline execution",
          "Cron-based scheduling integration",
          "Structured automatic logging per run",
        ],
        fr: [
          "Exécution de pipeline parallèle et séquentielle",
          "Intégration planification cron",
          "Journalisation automatique structurée par exécution",
        ],
      },
      stack: ["Bash", "Linux", "Cron"],
      tags: ["CLI", "DevOps", "Systems"],
      metric: { value: "∥", label: { en: "parallel exec", fr: "exéc. parallèle" } },
    },
    {
      id: "expense",
      name: "Expense Manager",
      tagline: { en: "Desktop app for student expense tracking", fr: "Application desktop de suivi des dépenses étudiant" },
      description: {
        en: "Desktop app helping students track, categorize, and visualize monthly spending with budget alerts.",
        fr: "Application desktop d'aide aux étudiants pour le suivi, la catégorisation et la visualisation des dépenses mensuelles avec alertes budgétaires.",
      },
      highlights: {
        en: [
          "Category-based expense tracking",
          "Monthly spend visualizations",
          "Configurable budget alerts",
        ],
        fr: [
          "Suivi par catégorie des dépenses",
          "Visualisations mensuelles des dépenses",
          "Alertes de budget configurables",
        ],
      },
      stack: ["Java", "JavaFX", "Gradle"],
      tags: ["Desktop", "Java"],
      metric: { value: "JFX", label: { en: "JavaFX UI", fr: "UI JavaFX" } },
    },
    {
      id: "efacture",
      name: "e-Facture",
      tagline: { en: "Internal automated invoicing platform · Metafy", fr: "Plateforme de facturation automatisée · Metafy" },
      description: {
        en: "Built during my internship at Metafy Solutions. Automates the entire invoicing lifecycle from XML ingestion to legally-compliant archival.",
        fr: "Réalisé pendant mon stage chez Metafy Solutions. Automatise tout le cycle de facturation, de l'ingestion XML à l'archivage légal.",
      },
      highlights: {
        en: [
          "XML invoice processing pipeline",
          "PDF generation + electronic signature",
          "Legally-compliant secure archival",
        ],
        fr: [
          "Pipeline de traitement de factures XML",
          "Génération PDF + signature électronique",
          "Archivage sécurisé conforme légal",
        ],
      },
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
      tags: ["Web", "Full-Stack", "Internal"],
      metric: { value: "E2E", label: { en: "automation", fr: "automatisation" } },
    },
  ],

  skills: [
    {
      category: { en: "Languages", fr: "Langages" },
      items: [
        { name: "Python", level: 92 },
        { name: "Java", level: 85 },
        { name: "JavaScript", level: 88 },
        { name: "TypeScript", level: 80 },
        { name: "C/C++", level: 75 },
        { name: "SQL", level: 85 },
        { name: "PHP", level: 70 },
        { name: "Bash", level: 80 },
      ],
    },
    {
      category: { en: "Big Data", fr: "Big Data" },
      items: [
        { name: "Apache Spark", level: 80 },
        { name: "Hadoop", level: 78 },
        { name: "HDFS", level: 78 },
        { name: "Hive", level: 72 },
        { name: "MongoDB", level: 75 },
      ],
    },
    {
      category: { en: "Data Science / ML", fr: "Data Science / ML" },
      items: [
        { name: "Pandas", level: 88 },
        { name: "NumPy", level: 88 },
        { name: "Seaborn", level: 80 },
        { name: "Linear Regression", level: 78 },
        { name: "Classification", level: 75 },
      ],
    },
    {
      category: { en: "Web & Frameworks", fr: "Web & Frameworks" },
      items: [
        { name: "React", level: 90 },
        { name: "FastAPI", level: 82 },
        { name: "Node.js", level: 80 },
        { name: "Laravel", level: 70 },
        { name: "Tailwind", level: 88 },
        { name: "Bootstrap", level: 78 },
      ],
    },
    {
      category: { en: "Cloud & DevOps", fr: "Cloud & DevOps" },
      items: [
        { name: "Docker", level: 78 },
        { name: "Linux", level: 85 },
        { name: "Git", level: 90 },
        { name: "Virtualization", level: 72 },
        { name: "Chaos Engineering", level: 65 },
      ],
    },
    {
      category: { en: "IoT & Embedded", fr: "IoT & Embarqué" },
      items: [
        { name: "Arduino", level: 78 },
        { name: "MQTT", level: 75 },
        { name: "C++ embedded", level: 72 },
      ],
    },
  ],

  designPatterns: ["Observer", "Decorator", "Factory", "Abstract Factory", "Singleton"],
  methodologies: ["Scrum", "Kanban", "Jira", "V-Model", "WBS", "Gantt", "PERT"],

  education: [
    {
      degree: { en: "Engineering Degree — Big Data & Cloud Computing", fr: "Cycle Ingénieur — Big Data & Cloud Computing" },
      school: "ENSET Mohammedia",
      period: { en: "2024 – present", fr: "2024 – présent" },
      current: true,
    },
    {
      degree: { en: "CPGE PSI — Mathematics, Physics & Computer Science", fr: "CPGE PSI — Mathématiques, Physique & Informatique" },
      school: "Lycée Moulay Driss, Fès",
      period: { en: "2022 – 2024", fr: "2022 – 2024" },
    },
    {
      degree: { en: "Baccalauréat — Mathematical Sciences", fr: "Baccalauréat Sciences Mathématiques" },
      school: "Lycée Tichoukt, Boulemane",
      period: { en: "2021 – 2022", fr: "2021 – 2022" },
    },
  ],

  certifications: [
    { name: "IBM Professional Data Science Certificate", issuer: "Coursera", year: "2026", status: { en: "In progress", fr: "En cours" } },
    { name: "Linux Unhatched", issuer: "Cisco & NDG", year: "2025" },
    { name: "Python Essentials 1 & 2", issuer: "Cisco Networking Academy", year: "2024" },
    { name: "Rosetta Stone", issuer: "English C1 & French B2", year: "2025" },
    { name: "Life Skills 'Passport to Success'", issuer: "IYF & Peace Corps", year: "2021" },
  ],

  languages: [
    { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Langue maternelle" }, percent: 100 },
    { name: { en: "English", fr: "Anglais" }, level: { en: "Advanced (C1)", fr: "Avancé (C1)" }, percent: 90 },
    { name: { en: "French", fr: "Français" }, level: { en: "Intermediate (B2)", fr: "Intermédiaire (B2)" }, percent: 75 },
  ],

  now: [
    {
      kind: "learning",
      icon: "◐",
      tag: { en: "Learning", fr: "Apprentissage" },
      title: { en: "IBM Data Science Certificate", fr: "Certificat IBM Data Science" },
      detail: { en: "Coursera · ~60% complete", fr: "Coursera · ~60% complété" },
      progress: 60,
    },
    {
      kind: "building",
      icon: "▣",
      tag: { en: "Building", fr: "Construction" },
      title: { en: "Spark + Hive at scale", fr: "Spark + Hive à l'échelle" },
      detail: { en: "Production-grade pipelines, distributed joins.", fr: "Pipelines de production, jointures distribuées." },
    },
    {
      kind: "reading",
      icon: "❑",
      tag: { en: "Reading", fr: "Lecture" },
      title: { en: "Designing Data-Intensive Apps", fr: "Designing Data-Intensive Apps" },
      detail: { en: "Martin Kleppmann · ch. 7 / 12", fr: "Martin Kleppmann · ch. 7 / 12" },
      progress: 58,
    },
    {
      kind: "available",
      icon: "◇",
      tag: { en: "Available", fr: "Disponible" },
      title: { en: "PFA internship · 2025-2026", fr: "Stage PFA · 2025-2026" },
      detail: { en: "Data Engineering · Data Science · open to SWE.", fr: "Data Engineering · Data Science · ouvert au dev." },
    },
  ],

  testimonials: [
    {
      quote: {
        en: "Ayoub took ownership of e-Facture from day one. He shipped a production-grade automation platform faster than we expected.",
        fr: "Ayoub a pris en main e-Facture dès le premier jour. Il a livré une plateforme d'automatisation de niveau production plus vite que prévu.",
      },
      author: "Tech Lead",
      org: "Metafy Solutions",
    },
    {
      quote: {
        en: "Rare combination of business sense and engineering rigor — drove Kssini from idea to live marketplace.",
        fr: "Combinaison rare de sens business et de rigueur d'ingénierie — a porté Kssini de l'idée au marketplace en production.",
      },
      author: "Co-founder",
      org: "Kssini",
    },
    {
      quote: {
        en: "Strong CPGE foundation shows — clean abstractions, correct algorithms, and the patience to make things actually work.",
        fr: "La rigueur CPGE se voit — abstractions propres, algorithmes corrects, et la patience pour que ça fonctionne réellement.",
      },
      author: "Professor",
      org: "ENSET Mohammedia",
    },
  ],

  ui: {
    en: {
      nav: { about: "About", work: "Work", projects: "Projects", skills: "Skills", education: "Education", contact: "Contact" },
      sections: {
        intro: "INTRO",
        about: "ABOUT",
        experience: "EXPERIENCE",
        projects: "PROJECTS",
        skills: "STACK",
        education: "EDUCATION",
        certifications: "CERTIFICATIONS",
        languages: "LANGUAGES",
        now: "RIGHT NOW",
        testimonials: "REFERENCES",
        contact: "CONTACT",
      },
      labels: {
        availability: "AVAILABILITY",
        location: "LOCATION",
        focus: "FOCUS",
        viewProject: "View case study",
        live: "Live site",
        readMore: "Open",
        close: "Close",
        downloadResume: "Download résumé",
        getInTouch: "Get in touch",
        scrollToExplore: "Scroll to explore",
        all: "All",
        filter: "Filter by stack",
        techStack: "Tech stack",
        highlights: "Highlights",
        role: "Role",
        period: "Period",
        keyTakeaways: "Key takeaways",
        moreOnGithub: "More on GitHub",
        terminalHint: "Press / for terminal",
        copyEmail: "Copy email",
        copied: "Copied",
      },
      heroHint: "Currently building",
      footer: "Designed & built with React, Tailwind-style utilities, and a lot of coffee.",
    },
    fr: {
      nav: { about: "À propos", work: "Expérience", projects: "Projets", skills: "Compétences", education: "Formation", contact: "Contact" },
      sections: {
        intro: "INTRO",
        about: "À PROPOS",
        experience: "EXPÉRIENCE",
        projects: "PROJETS",
        skills: "STACK",
        education: "FORMATION",
        certifications: "CERTIFICATIONS",
        languages: "LANGUES",
        now: "EN CE MOMENT",
        testimonials: "RÉFÉRENCES",
        contact: "CONTACT",
      },
      labels: {
        availability: "DISPONIBILITÉ",
        location: "LOCALISATION",
        focus: "FOCUS",
        viewProject: "Voir l'étude",
        live: "Site live",
        readMore: "Ouvrir",
        close: "Fermer",
        downloadResume: "Télécharger CV",
        getInTouch: "Me contacter",
        scrollToExplore: "Faites défiler",
        all: "Tous",
        filter: "Filtrer par stack",
        techStack: "Stack technique",
        highlights: "Points clés",
        role: "Rôle",
        period: "Période",
        keyTakeaways: "À retenir",
        moreOnGithub: "Plus sur GitHub",
        terminalHint: "Appuyez sur / pour le terminal",
        copyEmail: "Copier l'email",
        copied: "Copié",
      },
      heroHint: "En cours de construction",
      footer: "Conçu et développé avec React, des utilitaires de style Tailwind, et beaucoup de café.",
    },
  },
};
