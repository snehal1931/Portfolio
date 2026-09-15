import { Code2, Brain, Database, Globe, Cpu, Server, Terminal, Wrench } from 'lucide-react';

export const HERO_DATA = {
  name: "Snehal Patil",
  title: "AI/ML Student | Software Developer | Continuous Learner",
  intro:
    "I’m an AI & Machine Learning student passionate about exploring intelligent technologies and building practical software solutions. I enjoy working across machine learning, data analytics, and software development while continuously learning and solving real-world problems.",
};


export const ABOUT_DATA = {
  intro:
    "I am an AI & Machine Learning student who enjoys exploring new technologies and turning ideas into practical solutions. My interests span machine learning, data analytics, software development, and problem solving. I believe in learning by building and continuously improving through projects, experimentation, and real-world challenges.",

  objective:
    "My goal is to grow as an AI/ML and software developer by building meaningful products, strengthening my technical skills, and continuously exploring emerging technologies.",

  highlights: [
    "Artificial Intelligence",
    "Machine Learning",
    "Data Analytics",
    "Software Development",
    "Problem Solving",
    "Continuous Learning",
    "Exploring New Technologies",
    "Leardership"
  ]
};

export const SKILLS_DATA = [
  {
    category: "Machine Learning & Data Science",
    icon: Brain,
    skills: [
      "Python",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Matplotlib",
      "Machine Learning"
    ]
  },
  {
    category: "Programming Languages",
    icon: Code2,
    skills: [
      "Python",
      "Java",

      "SQL"
    ]
  },
  {
    category: "Backend Development",
    icon: Globe,
    skills: [
      "Django",
      "SpringBoot",
      "REST API",
      "Flask"
    ]
  },
  {
    category: "Databases",
    icon: Database,
    skills: [
      "MySQL",
      "SQLite",
      "MongoDB"
    ]
  },
  {
    category: "Developer Tools",
    icon: Terminal,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Linux"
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
    label: "Total Problems Solved on Leetcode,Codeforces,CodeChef",
    value: "500+"
  },
  {
    label: "MHT-CET",
    value: "97.85%"
  }
];

export const CERTIFICATIONS_DATA = [

  {
    id: 1,
    name: "Data Analytics Job Simulation",
    organization: "Deloitte Australia (Forage)",
    date: "2026",
    link: "#"
  },
  {
    id: 2,
    name: "Data Visualisation: Empowering Business with Effective Insights",
    organization: "Tata Group (Forage)",
    date: "2026",
    link: "#"
  }
];

export const LEARNING_DATA = [
  {
    id: 1,
    name: "AI/ML Bootcamp",
    organization: "Krish Naik",
    status: "Currently Learning",
    description:
      "Currently strengthening practical knowledge in machine learning, deep learning, and AI through hands-on learning and projects."
  }
];

