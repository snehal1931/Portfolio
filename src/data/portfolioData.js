import { Code2, Brain, Database, Globe, Cpu, Server, Terminal, Wrench } from 'lucide-react';

export const HERO_DATA = {
  name: 'Snehal Patil',
  title: 'Building intelligent systems and reliable software.',
  intro:
    'B.Tech AIML student at Walchand College of Engineering, Sangli. I am an aspiring Software Engineer interested in Java backend development, Spring Boot, and AI/ML engineering, with a focus on building practical and reliable applications.'
};

export const ABOUT_DATA = {
  intro:
    'I am a third-year B.Tech student in Artificial Intelligence and Machine Learning at Walchand College of Engineering, Sangli. My academic foundation is in AI/ML, software engineering, and problem solving, and I am actively building practical projects that connect intelligent systems with real-world engineering needs.',

  objective:
    'I am interested in software engineering, backend development, and AI/ML engineering opportunities where I can work on scalable systems, learn from real-world problem solving, and contribute to product-oriented development.',

  highlights: [
    'AI/ML',
    'Java Backend',
    'Spring Boot',
    'Software Engineering',
    'DSA',
    'DBMS',
    'Problem Solving',
    'Backend Architecture',
    'Continuous Learning'
  ]
};

export const SKILLS_DATA = [
  {
    category: 'Programming',
    icon: Code2,
    skills: ['Java', 'Python', 'JavaScript']
  },
  {
    category: 'Backend',
    icon: Globe,
    skills: ['Spring Boot', 'REST APIs', 'Java Backend', 'Maven']
  },
  {
    category: 'AI/ML',
    icon: Brain,
    skills: ['Machine Learning', 'Scikit-learn', 'NumPy', 'Pandas']
  },
  {
    category: 'Databases',
    icon: Database,
    skills: ['PostgreSQL', 'MySQL', 'MongoDB']
  },
  {
    category: 'Tools',
    icon: Terminal,
    skills: ['Git', 'GitHub', 'Docker', 'IntelliJ IDEA']
  },
  {
    category: 'Fundamentals',
    icon: Cpu,
    skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks']
  }
];

export const EDUCATION_DATA = [
  {
    institution: 'Walchand College of Engineering, Sangli',
    degree: 'B.Tech',
    branch: 'Artificial Intelligence and Machine Learning',
    start: '2023',
    end: '2028',
    cgpa: '8.16',
    description: 'Focused on AI/ML fundamentals, software engineering, and practical project development.'
  }
];

export const EXPERIENCE_DATA = [
  {
    type: 'Project Experience',
    title: 'Backend and AI-enabled application development',
    period: '2024 - Present',
    details: [
      'Building backend-heavy projects with REST APIs, schema validation, and data processing workflows.',
      'Exploring AI/ML integration in practical systems involving decision support, anomaly detection, and data quality checks.',
      'Working on structured projects that combine software engineering fundamentals with applied machine learning.'
    ]
  },
  {
    type: 'Collaboration',
    title: 'Team-based technical development',
    period: '2024 - Present',
    details: [
      'Participating in project work that requires clear technical discussion, implementation planning, and iterative improvement.',
      'Collaborating on backend, database, and model-driven features while learning through direct project execution.',
      'Using GitHub and project-based workflows to maintain code quality and share progress with collaborators.'
    ]
  }
];

export const OPEN_SOURCE_DATA = [
  {
    title: 'GitHub profile',
    description: 'Active project work, learning-oriented repositories, and open-source participation through GitHub.',
    link: 'https://github.com/snehal1931',
    repositories: ['SchemaSentinel', 'Cognilend', 'mern-employee-records', 'Portfolio']
  }
];

export const PROJECTS_DATA = [
  {
    id: 1,
    title: 'SchemaSentinel',
    category: 'Backend & Data Quality',
    image: null,
    description:
      'A backend-focused project for dataset management, schema validation, data pipelines, and anomaly detection in structured data workflows.',
    problem:
      'Managing and validating incoming datasets requires consistent schema checks, quality validation, and better visibility into data irregularities.',
    contribution:
      'Working on the backend architecture, API layer, data handling flow, and the overall validation logic for dataset quality and schema checking.',
    techStack: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'Machine Learning'],
    features: [
      'Dataset management workflows',
      'Schema validation and consistency checks',
      'Data pipeline orchestration',
      'Anomaly and quality detection',
      'Backend API-driven architecture'
    ],
    githubUrl: 'https://github.com/snehal1931/SchemaSentinel',
    liveUrl: null,
    status: 'In development'
  },
  {
    id: 2,
    title: 'Cognilend',
    category: 'AI + Fintech',
    image: null,
    description:
      'An explainable loan decisioning system that combines rule-based validation with machine learning to support decision making in a structured lending workflow.',
    problem:
      'Loan eligibility decisions need to balance business rules, model-driven prediction, and transparent review for better auditability and human oversight.',
    contribution:
      'Contributed to the design and implementation of the decisioning workflow, validation logic, explainability considerations, and risk-oriented model integration as part of a team project.',
    techStack: ['Python', 'Machine Learning', 'Scikit-learn', 'PostgreSQL', 'REST APIs'],
    features: [
      'Hybrid rule-based and ML decisioning',
      'Loan eligibility validation',
      'Explainable decision support',
      'Human review process',
      'Fairness auditing and audit logging',
      'Monte Carlo stress testing'
    ],
    githubUrl: 'https://github.com/snehal1931/Cognilend',
    liveUrl: null,
    status: 'Project-based implementation'
  },
  {
    id: 3,
    title: 'MERN Employee Records',
    category: 'Full-Stack Application',
    image: null,
    description:
      'A full-stack employee record management application built using MongoDB, Express, React, and Node.js to manage employee information and records efficiently.',
    problem:
      'Organizations need a simple and reliable way to maintain employee data and provide smooth interaction between frontend and backend layers.',
    contribution:
      'Implemented the employee records workflow with database integration and interaction between the frontend and backend layers in a full-stack application.',
    techStack: ['MongoDB', 'Express', 'React', 'Node.js', 'JavaScript'],
    features: [
      'Employee record management',
      'Database integration',
      'Frontend and backend interaction',
      'CRUD-based record handling',
      'Full-stack application flow'
    ],
    githubUrl: 'https://github.com/snehal1931/mern-employee-records',
    liveUrl: null,
    status: 'Completed'
  }
];

export const ACHIEVEMENTS_DATA = [
  {
    label: 'Code Vision Competition',
    value: '2nd Prize',
    detail: 'IMPETUS 2K26 | Sharad Institute of Technology, Yadrav | 15 October 2026'
  },
  {
    label: 'DSA Practice',
    value: '500+',
    detail: 'Problems solved across competitive programming practice.'
  },
  {
    label: 'Open Source Participation',
    value: 'Hacktoberfest 2025',
    detail: 'Participated in project-based contribution and learning.'
  }
];

export const LEARNING_DATA = [
  {
    id: 1,
    name: 'AI/ML learning track',
    organization: 'Self-directed and project-based learning',
    status: 'Active',
    description: 'Continuing to strengthen practical understanding in machine learning, backend engineering, and software design through projects and applied learning.'
  }
];

