/**
 * Everything shown on the portfolio lives in this file.
 * A link or asset that is not available yet is `null`; the site then shows a
 * disabled "coming soon" control instead of a fake link.
 */

import { siCodechef, siGeeksforgeeks, siHackerrank, siLeetcode } from "simple-icons";

export type ProjectCategory = "Full Stack" | "AI/ML" | "IoT";

export const assets = {
  /** Profile photograph URL. */
  profilePhoto: "/profile-photo.png" as string | null,
  /** Resume PDF URL. */
  resume: "/resume.pdf" as string | null,
  /** File name the visitor gets when downloading the resume. */
  resumeFileName: "Varanasi-Yaswanth-Shiva-Resume.pdf",
  /** Project screenshots (16:9, 1600x900 recommended), keyed by project id. */
  projectScreenshots: {
    neuroforge: null,
    "krishi-mitra": null,
    "mini-crm": null,
    "smart-agriculture": null,
  } as Record<string, string | null>,
};

export const profile = {
  name: "Varanasi Yaswanth Shiva",
  initials: "YS",
  role: "Software Developer | Full Stack Developer",
  tagline: "Software Developer | Full Stack Developer | AI & IoT Enthusiast",
  availability: "Open to Opportunities",
  heroIntro:
    "Computer Science undergraduate building full-stack applications, enterprise software systems, AI-powered tools, and IoT solutions that solve real-world problems.",
  introduction:
    "I'm a Computer Science undergraduate with strong foundations in Data Structures, Algorithms, Java, Python, and SQL. I enjoy designing, building, and debugging practical applications. My experience includes full-stack development, enterprise software systems, AI-powered applications, and IoT solutions. I'm passionate about solving real-world problems through technology and continuously improving my engineering skills.",
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    college: "Aditya Engineering College, Surampalem",
    cgpa: "8.37",
    graduation: "Expected 2027",
  },
  location: "Andhra Pradesh, India",
  email: "yaswanthshivavaranasi@gmail.com",
  github: "https://github.com/yaswanthshiva",
  linkedin: "https://www.linkedin.com/in/yaswanth-shiva-varanasi/",
};

export const highlights = [
  "Computer Science background",
  "Software development and problem-solving",
  "Full-stack application development",
  "Java and Spring Boot backend development",
  "AI-powered application development",
  "IoT and hardware integration",
  "Continuous learning and engineering mindset",
];

export const stats = [
  { label: "CGPA", value: "8.37" },
  { label: "Internships", value: "3" },
  { label: "Featured Projects", value: "4+" },
  { label: "Coding Problems", value: "250+" },
];

export type SkillIcon = "code" | "frontend" | "backend" | "database" | "tools" | "concepts";

export const skillGroups: { title: string; icon: SkillIcon; skills: string[] }[] = [
  {
    title: "Programming Languages",
    icon: "code",
    skills: ["Java", "C", "JavaScript", "Python", "SQL"],
  },
  { title: "Frontend", icon: "frontend", skills: ["HTML", "CSS", "JavaScript", "React.js"] },
  {
    title: "Backend",
    icon: "backend",
    skills: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Spring Security",
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },
  { title: "Databases", icon: "database", skills: ["MySQL", "MongoDB"] },
  {
    title: "Tools and Platforms",
    icon: "tools",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Arduino", "Blynk", "Tinkercad", "Wokwi"],
  },
  {
    title: "Core Concepts",
    icon: "concepts",
    skills: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "JWT Authentication",
      "Role-Based Access Control",
      "Problem Solving",
    ],
  },
];

export const internships = [
  {
    company: "Infosys Springboard",
    role: "Java Full Stack Intern",
    period: "July 2026 – September 2026",
    technologies: ["Java", "Spring Boot", "React.js", "MySQL", "REST APIs", "JWT"],
    points: [
      "Developed an Enterprise SDLC and DevOps Management System using Java, Spring Boot, React.js, and MySQL.",
      "Implemented REST APIs, JWT authentication, and role-based access control.",
      "Integrated project management workflows for requirements, user stories, sprint planning, and task tracking.",
    ],
    /** Certificate link: replace null with the URL. */
    certificateUrl:
      "https://drive.google.com/file/d/1vLuiHAF5JomIHT0ZzsPSskrIb9FRpIoL/view?usp=sharing" as
        string | null,
  },
  {
    company: "AIMTechnologies",
    role: "MERN Stack Intern",
    period: "May 2026 – June 2026",
    technologies: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "MongoDB", "REST APIs"],
    points: [
      "Developed responsive, cross-browser web applications using HTML, CSS, and JavaScript.",
      "Built dynamic, component-driven frontends using React.js, improving UI performance and reusability.",
      "Integrated RESTful backend services with Node.js and MongoDB for scalable and efficient data management.",
    ],
    certificateUrl:
      "https://drive.google.com/file/d/12TpKL05pGzOPT2QwarHGo3r6Pv6KgZjR/view?usp=drivesdk" as
        string | null,
  },
  {
    company: "1Stop.ai",
    role: "IoT Intern",
    period: "May 2025 – June 2025",
    technologies: ["IoT", "Arduino", "Blynk", "Tinkercad", "Wokwi"],
    points: [
      "Built IoT applications connecting soil moisture sensors to microcontrollers for real-time field monitoring.",
      "Simulated hardware circuits using Tinkercad and Wokwi to test designs before physical implementation, reducing prototyping costs.",
      "Created Blynk dashboards for remote monitoring and device control.",
    ],
    certificateUrl: null as string | null,
  },
];

export interface Project {
  id: string;
  title: string;
  subtitle: string | null;
  category: ProjectCategory;
  featured: boolean;
  description: string;
  technologies: string[];
  pointsTitle: string;
  points: string[];
  /** Repository link: replace null with the URL. */
  githubUrl: string | null;
  liveUrl: string | null;
  extraLinks: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    id: "neuroforge",
    title: "NeuroForge",
    subtitle: "Enterprise SDLC and DevOps Management System",
    category: "Full Stack",
    featured: true,
    description:
      "Built a full-stack enterprise SDLC and DevOps management platform with 10 modules covering requirements, user stories, sprints, tasks, testing, defects, releases, and administration.",
    technologies: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "Spring Data JPA",
      "Hibernate",
      "JWT",
      "Spring Security",
    ],
    pointsTitle: "Key Contributions",
    points: [
      "Developed 101 REST API endpoints across 15 Spring Boot controllers.",
      "Implemented MySQL database integration with 13 tables using JPA/Hibernate.",
      "Implemented JWT authentication and role-based access control with 6 user roles.",
      "Developed enterprise project management workflows.",
    ],
    githubUrl:
      "https://github.com/yaswanthshiva/Enterprise-Software-life-cycle-and-devops-management-system",
    liveUrl: null,
    extraLinks: [],
  },
  {
    id: "krishi-mitra",
    title: "AI Krishi Mitra",
    subtitle: "Krish-mitra",
    category: "AI/ML",
    featured: true,
    description:
      "A multilingual, voice-first agricultural assistant designed to help Indian farmers with crop health guidance, weather advisories, mandi market prices, and government schemes.",
    technologies: [
      "AI",
      "Multi-Agent Systems",
      "RAG",
      "Java/Spring Boot",
      "REST APIs",
      "JWT",
      "Multilingual Voice Processing",
      "Open-Meteo",
      "AGMARKNET",
    ],
    pointsTitle: "Key Features",
    points: [
      "Supports Telugu, Hindi, and English.",
      "Voice-based interaction with speech-to-text and translated voice playback.",
      "Multi-agent orchestration with CropAgent, WeatherAgent, MarketAgent, and SchemesAgent.",
      "Crop health photo analysis using multimodal AI.",
      "Agricultural knowledge retrieval using RAG.",
      "Weather forecasting and threshold warnings.",
      "Mandi market price retrieval with clearly labelled simulated fallback data.",
      "Government scheme information retrieval.",
      "Safety guardrails to prevent unsupported pesticide and fertilizer dosage recommendations.",
      "JWT authentication and security features.",
    ],
    githubUrl: "https://github.com/yaswanthshiva/Krish-mitra",
    liveUrl: "https://krish-mitra.onrender.com",
    extraLinks: [
      {
        label: "API Health Check",
        url: "https://krishi-mitra-api-c3rq.onrender.com/actuator/health",
      },
      {
        label: "API Documentation",
        url: "https://github.com/yaswanthshiva/Krish-mitra/blob/main/krishi-mitra/docs/API.md",
      },
    ],
  },
  {
    id: "mini-crm",
    title: "Client Lead Management System",
    subtitle: "Mini CRM",
    category: "Full Stack",
    featured: false,
    description:
      "Created a full-stack CRM with lead tracking, assignment, activity timelines, filtering, 3 KPIs, and 2 custom charts.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT"],
    pointsTitle: "Key Features",
    points: [
      "Lead tracking, assignment, activity timelines, filtering, 3 KPIs, and 2 custom charts.",
      "Engineered 9 REST APIs across 2 controllers and 2 MongoDB models.",
      "Secured 7 endpoints with JWT and bcrypt.",
    ],
    githubUrl: "https://github.com/yaswanthshiva/FUTURE_FS_02",
    liveUrl: null,
    extraLinks: [],
  },
  {
    id: "smart-agriculture",
    title: "Smart Agriculture System",
    subtitle: null,
    category: "IoT",
    featured: false,
    description:
      "Built an IoT-based smart irrigation system that decides when to water based on real-time soil moisture data, helping reduce water wastage.",
    technologies: ["IoT", "Arduino", "Blynk", "Tinkercad", "Wokwi"],
    pointsTitle: "Key Features",
    points: [
      "Connected soil moisture sensors to microcontrollers.",
      "Monitored real-time soil moisture data.",
      "Supported remote monitoring and device control using the Blynk IoT platform.",
      "Simulated hardware circuits using Tinkercad and Wokwi.",
      "Reduced the need for manual field monitoring.",
    ],
    githubUrl: "https://github.com/yaswanthshiva/IOT/tree/main/Smart%20irrigation%20system",
    liveUrl: null,
    extraLinks: [],
  },
];

export const projectFilters: ("All" | ProjectCategory)[] = ["All", "Full Stack", "AI/ML", "IoT"];

export const certifications = [
  {
    title: "Cambridge English Empower B2",
    issuer: "Cambridge University",
    /** Certificate image and verification link: replace null when available. */
    imageUrl: null as string | null,
    verifyUrl:
      "https://drive.google.com/file/d/1DSOKInjP-abJT7fMwAZHpmEcJHZUkUtI/view?usp=drive_link" as
        string | null,
  },
  {
    title: "AI Foundations Associate",
    issuer: "Oracle University",
    imageUrl: null as string | null,
    verifyUrl:
      "https://drive.google.com/file/d/1yb7pHJuhkUZTJI2u52_5-lp72ico7S6x/view?usp=drive_link" as
        string | null,
  },
  {
    title: "Java Programming",
    issuer: "GeeksforGeeks",
    imageUrl: null as string | null,
    verifyUrl:
      "https://media.geeksforgeeks.org/courses/certificates/1aecdf8a1083b5632da634b3289ce240.pdf" as
        string | null,
  },
  {
    title: "SQL (Basic)",
    issuer: "HackerRank",
    imageUrl: null as string | null,
    verifyUrl: "https://www.hackerrank.com/certificates/iframe/3f114ac08a94" as string | null,
  },
  {
    title: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    imageUrl: null as string | null,
    verifyUrl: "https://www.hackerrank.com/certificates/iframe/5aeb4b2536b3" as string | null,
  },
];

export const achievements = [
  { value: "4★", title: "Java", detail: "4-Star in Java on HackerRank" },
  { value: "5★", title: "Problem Solving", detail: "5-Star in Problem Solving on HackerRank" },
  { value: "1★", title: "CodeChef", detail: "1-Star Coder on CodeChef" },
  { value: "1335", title: "CodeChef Rating", detail: "Maximum CodeChef Rating: 1335" },
  { value: "100+", title: "LeetCode", detail: "Solved 100+ problems on LeetCode" },
  { value: "150+", title: "GeeksforGeeks", detail: "Solved 150+ problems on GeeksforGeeks" },
];

/** Coding profile links: replace null with the profile URL. */
export const codingProfiles: {
  name: string;
  url: string | null;
  iconPath: string | null;
  iconUrl: string | null;
}[] = [
  {
    name: "Codolio",
    url: "https://codolio.com/profile/yaswanth_06",
    iconPath: null,
    iconUrl: "/codolio-logo.svg",
  },
  {
    name: "HackerRank",
    url: "https://www.hackerrank.com/profile/yaswanthshivava1",
    iconPath: siHackerrank.path,
    iconUrl: null,
  },
  {
    name: "CodeChef",
    url: "https://www.codechef.com/users/yaswanth_shiva",
    iconPath: siCodechef.path,
    iconUrl: null,
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/Yaswanth_shiva",
    iconPath: siLeetcode.path,
    iconUrl: null,
  },
  {
    name: "GeeksforGeeks",
    url: "https://www.geeksforgeeks.org/profile/yaswanthshiva006",
    iconPath: siGeeksforgeeks.path,
    iconUrl: null,
  },
];

export const contact = {
  submissionUrl: "https://formspree.io/f/mzegbkgd",
  heading: "Let's Build Something Together.",
  description:
    "I'm always interested in connecting with developers, recruiters, and people working on exciting technology projects. Feel free to reach out!",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];
