/**
 * ALL the content of the portfolio lives in this file.
 * Anything marked  // EDIT  is a placeholder: replace it with your real information.
 */
import bmiImage from "./assets/Bmi.png";
import mlImage from "./assets/ML.png";
import peopleImage from "./assets/people.png";

export const profile = {
  name: "Celestin Munyaneza",
  firstName: "Celestin",
  location: "Kigali, Rwanda",
  email: "munezacelestin@gmail.com",
  github: "Celestinmunyaneza22",
  githubUrl: "https://github.com/Celestinmunyaneza22",
  linkedinUrl: "https://www.linkedin.com/in/munyaneza-celestin-7b34b5123/",
  cv: "/CelestinCV.pdf",
  available: true, // EDIT: set to false to hide the "Open to opportunities" badge
  roles: [
    "Full Stack Developer",
    "React & TypeScript Specialist",
    "Node.js Engineer",
    "Trainer & Mentor",
  ],
  tagline:
    "I build scalable, user-friendly web applications that solve real-world problems.",
  goal:
    "My goal is to become a top-level, innovative full-stack developer, building impactful digital solutions that improve people's lives and strengthen tech ecosystems.",
  about: [
    "I am a passionate software developer who enjoys building modern, scalable and efficient web applications with React, Next.js, Node.js and TypeScript.",
    "I also combine web development with machine learning, from BMI and health prediction tools to full MERN management systems, and I enjoy teaching what I learn to other developers.",
  ],
  facts: [
    { label: "Based in", value: "Kigali, Rwanda" },
    { label: "Focus", value: "Full-stack web apps and ML-powered tools" },
    { label: "Main stack", value: "React, TypeScript, Node.js, FastAPI, MongoDB, Kubernetes" },
    { label: "Also", value: "Trainer and mentor for new developers" },
  ],
};

export const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* Certificates                                                        */
/* EDIT: replace the titles, issuers, years and add real links.        */
/* ------------------------------------------------------------------ */
export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  url?: string;
}

export const certificates: Certificate[] = [
  { title: "Artificial Intelligence Fundamentals", issuer: "RTB", year: "2025" }, // EDIT
  { title: "Kubernetes", issuer: "Linux Foundation", year: "2026" }, // EDIT
  { title: "Linux", issuer: "Linux Foundation", year: "2026" }, // EDIT
  { title: "Responsive Web Design", issuer: "FreeCodeCamp", year: "2025" }, // EDIT
  { title: "Full-Stack Web Development", issuer: "FreeCodeCamp", year: "2025" }, // EDIT
  { title: "Machine Learning Fundamentals", issuer: "IBM", year: "2026" }, // EDIT
  { title: "Python Programming", issuer: "Cisco", year: "2024" }, // EDIT
  { title: "React & TypeScript", issuer: "FreeCodeCamp", year: "2025" }, // EDIT
];

/* ------------------------------------------------------------------ */
/* Impact numbers shown as animated counters.                          */
/* EDIT: put your real numbers.                                        */
/* ------------------------------------------------------------------ */
export type StatIcon = "trainees" | "mentees" | "projects" | "certificates";

export interface Stat {
  icon: StatIcon;
  label: string;
  value: number;
  suffix?: string;
}

export const stats: Stat[] = [
  { icon: "trainees", label: "Trainees trained", value: 300, suffix: "+" }, // EDIT
  { icon: "mentees", label: "Developers mentored", value: 15, suffix: "+" }, // EDIT
  { icon: "projects", label: "Projects built", value: 12, suffix: "+" }, // EDIT
  { icon: "certificates", label: "Certificates earned", value: certificates.length },
];

/* ------------------------------------------------------------------ */
/* Experience and education                                            */
/* ------------------------------------------------------------------ */
export interface Experience {
  role: string;
  org: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export const experience: Experience[] = [
  {
    role: "Software Developer",
    org: "Projects & Training",
    period: "Ongoing", // EDIT: e.g. "2023 - Present"
    description:
      "Designing and building full-stack applications from database to user interface.",
    highlights: [
      "Built MERN and FastAPI applications backed by MongoDB.",
      "Integrated machine-learning models into BMI and disease-prediction web apps.",
      "Shipped projects with Git, GitHub and continuous deployment.",
    ],
    tags: ["React", "TypeScript", "Node.js", "FastAPI", "MongoDB"],
  },
  {
    role: "Trainer & Mentor",
    org: "Web development training",
    period: "Ongoing", // EDIT
    description:
      "Teaching and coaching aspiring developers, from first lines of HTML to full-stack projects.",
    highlights: [
      "Guided trainees through HTML, CSS, JavaScript, React and Node.js.",
      "Mentored developers with code reviews and project feedback.",
    ],
    tags: ["Training", "Mentoring", "Code review"],
  },
];

export const education = [
  { title: "Computer Science", place: "University of Rwanda ", period: "2017" }, // EDIT
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */
export const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 96 },
      { name: "CSS", level: 95 },
      { name: "JavaScript", level: 93 },
      { name: "React", level: 90 },
      { name: "Next.js", level: 70 },
      { name: "TypeScript", level: 80 },
      { name: "TailwindCSS", level: 90 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 88 },
      { name: "Python", level: 80 },
      { name: "Java", level: 70 },
      { name: "PHP", level: 86 },
    ],
  },
  {
    title: "Database & Tools",
    skills: [
      { name: "MongoDB", level: 82 },
      { name: "SQL", level: 90 },
      { name: "PostgreSQL", level: 71 },
      { name: "Machine Learning", level: 73 },
      { name: "Git", level: 90 },
      { name: "Docker", level: 60 },
      { name: "Kubernetes", level: 65 }, // EDIT: set your real level
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Featured projects                                                   */
/* ------------------------------------------------------------------ */
export interface Project {
  title: string;
  description: string;
  image: string;
  github: string;
  demo: string;
  technologies: string[];
}

export const projects: Project[] = [
  {
    title: "Better health through BMI",
    description:
      "Calculates BMI, gives advice and food-category information, and predicts future BMI from the current situation.",
    image: bmiImage,
    github: "https://github.com/Celestinmunyaneza22/BMI2",
    demo: "https://BMI2.vercel.app",
    technologies: ["Python", "Machine Learning", "FastAPI", "React", "MongoDB", "TailwindCSS"],
  },
  {
    title: "Multiple Disease Prediction System",
    description:
      "Machine-learning disease prediction system with a FastAPI backend and a React frontend.",
    image: mlImage,
    github:
      "https://github.com/Celestinmunyaneza22/multiple-disease-prediction-in-Machine-Learning-fastapi-and-react.js-frontend",
    demo: "https://multiple_disease-demo.com", // EDIT: replace with the real live link
    technologies: ["Python", "Machine Learning", "MongoDB", "FastAPI", "React", "TailwindCSS"],
  },
  {
    title: "In-Out People Management System",
    description: "Full MERN stack system to manage people entering and leaving a village.",
    image: peopleImage,
    github: "https://github.com/Celestinmunyaneza22/full-stack-Application-project-with-MERN",
    demo: "https://village-demo.com", // EDIT: replace with the real live link
    technologies: ["React", "JavaScript", "TailwindCSS", "Vite", "Node.js", "MongoDB"],
  },
];

export const projectFilters = ["All", "React", "Python", "Machine Learning", "Node.js", "MongoDB"];
