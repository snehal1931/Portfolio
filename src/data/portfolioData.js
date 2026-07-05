import { Code2, Brain, Database, Globe, Cpu, Server, Terminal, Wrench } from 'lucide-react';

export const HERO_DATA = {
  name: "Snehal Patil",
  title: "AI & Machine Learning Student | Java Developer | Open Source Contributor",
  intro: "AI & Machine Learning student passionate about designing intelligent systems and solving real-world challenges through data-driven solutions. Skilled in Java, Python, Machine Learning, and Data Structures & Algorithms, with a strong interest in deep learning, computer vision, and software engineering.",
};


export const ABOUT_DATA = {
  intro:
    "I am an AI & Machine Learning student with a strong interest in building intelligent applications and solving real-world problems through technology. I enjoy combining machine learning with software engineering to create impactful, scalable solutions while continuously expanding my technical knowledge.",

  objective:
    "Seeking internship opportunities in Artificial Intelligence, Machine Learning, and Software Engineering where I can apply my technical skills, contribute to meaningful projects, learn from experienced engineers, and grow as a future AI Engineer.",

  highlights: [
    "Artificial Intelligence",
    "Machine Learning",
    "Java Development",
    "Data Structures & Algorithms",
    "Software Engineering",
    "Open Source",
    "Problem Solving",
    "Leadership",
    "Continuous Learning"
  ]
};

export const SKILLS_DATA = [
  {
    category: "Programming Languages",
    icon: Code2,
    skills: [
      "Java",
      "Python",
      "C",
      "JavaScript"
    ]
  },

  {
    category: "AI & Machine Learning",
    icon: Brain,
    skills: [
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Matplotlib"
    ]
  },

  {
    category: "Web Development",
    icon: Globe,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Tailwind CSS"
    ]
  },

  {
    category: "Database",
    icon: Database,
    skills: [
      "MySQL"
    ]
  },

  {
    category: "Developer Tools",
    icon: Terminal,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook"
    ]
  }
];
export const PROJECTS_DATA = [
  {
    id: 1,
    title: "ResQNet",
    category: "Artificial Intelligence",
    image: "/images/resqnet.png",
    description:
      "An AI-powered disaster management platform that provides real-time disaster alerts, risk prediction, emergency resources, and interactive maps to improve emergency response and public safety.",
    techStack: [
      "React",
      "Python",
      "Flask",
      "Scikit-learn",
      "Tailwind CSS",
      "Leaflet.js",
      "Firebase"
    ],
    features: [
      "AI Disaster Risk Prediction",
      "Interactive Disaster Map",
      "Real-time Alerts",
      "Emergency Resource Locator"
    ],
    githubUrl: "https://github.com/snehal1931/ResQNet",
    liveUrl: "#"
  },

  {
    id: 2,
    title: "SkillLens",
    category: "Artificial Intelligence",
    image: "/images/skilllens.png",
    description:
      "An AI-powered platform for resume analysis and skill assessment that helps users identify skill gaps and receive personalized learning recommendations.",
    techStack: [
      "React",
      "Python",
      "Flask",
      "Machine Learning"
    ],
    features: [
      "Resume Analysis",
      "Skill Gap Detection",
      "Learning Recommendations",
      "Interactive Dashboard"
    ],
    githubUrl: "https://github.com/snehal1931/SkillLens",
    liveUrl: "#"
  },

  {
    id: 3,
    title: "Phishing Detection Website",
    category: "Cybersecurity & Machine Learning",
    image: "/images/phishing.png",
    description:
      "A machine learning-powered web application that detects phishing websites by analyzing URLs and predicting whether they are legitimate or malicious through an intuitive web interface.",
    techStack: [
      "Python",
      "Flask",
      "Scikit-learn",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    features: [
      "URL Analysis",
      "Machine Learning Prediction",
      "Real-time Detection",
      "Responsive Web Interface"
    ],
    githubUrl: "https://github.com/snehal1931/Phishing-website--Mini-project",
    liveUrl: "#"
  }
];
export const EXPERIENCE_DATA = [
  {
    id: 1,
    title: "Data Analytics Intern",
    company: "Unessa Foundation",
    date: "May 2026 - June 2026",
    description:
      "Completed a 4-week Data Analytics internship involving data cleaning, exploratory data analysis (EDA), data visualization, and extracting actionable insights using Python and analytics tools.",
    type: "Internship"
  },

  {
    id: 2,
    title: "Open Source Contributor",
    company: "Hacktoberfest 2025",
    date: "October 2025",
    description:
      "Participated in Hacktoberfest 2025 by contributing to open-source repositories through GitHub. Collaborated with maintainers, submitted pull requests, improved project code and documentation, and strengthened Git, GitHub, and collaborative software development skills.",
    type: "Open Source"
  },

  {
    id: 3,
    title: "Open Source Contributor",
    company: "ECSoC 2026",
    date: "2026 - Present",
    description:
      "Contributing to open-source projects by fixing issues, improving documentation, and collaborating with mentors and contributors using Git and GitHub.",
    type: "Open Source"
  },

  {
    id: 4,
    title: "AI & Machine Learning Student",
    company: "Walchand College of Engineering",
    date: "2024 - Present",
    description:
      "Pursuing a Bachelor's degree in Artificial Intelligence & Machine Learning while building projects in Machine Learning, Java, Data Structures & Algorithms, and Web Development.",
    type: "Education"
  }
];
export const ACHIEVEMENTS_DATA = [
  {
    label: "AI/ML Projects",
    value: "3+"
  },
  {
    label: "Open Source Programs",
    value: "2"
  },
  {
    label: "Internships",
    value: "1"
  },
  {
    label: "MHT-CET",
    value: "97.85%"
  }
];

export const CERTIFICATIONS_DATA = [
  {
    id: 1,
    name: "AI & Machine Learning Bootcamp",
    organization: "Krish Naik",
    date: "2026 (Ongoing)",
    link: "#"
  },
  {
    id: 2,
    name: "Data Analytics Job Simulation",
    organization: "Deloitte Australia (Forage)",
    date: "2026",
    link: "#"
  },
  {
    id: 3,
    name: "Data Visualisation: Empowering Business with Effective Insights",
    organization: "Tata Group (Forage)",
    date: "2026",
    link: "#"
  }
];

