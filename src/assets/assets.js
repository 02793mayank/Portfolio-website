import {
  FaLightbulb,
  FaPaintBrush,
  FaCode,
  FaReact,
  FaServer,
  FaMobileAlt,
  FaTools,
  FaNodeJs,
  FaStripe,
  FaVuejs,
  FaFire,
  FaBrain,
  FaDatabase,
  FaCloud,
  FaRobot,
} from "react-icons/fa";

import profileImg from "../assets/profile.avif";

// Cloudinary Optimized Project Images

const projectImg1 =
  "https://res.cloudinary.com/dxgf3mc0n/image/upload/f_auto,q_auto,w_800/v1797159905/project1.png";

const projectImg2 =
  "https://res.cloudinary.com/dxgf3mc0n/image/upload/f_auto,q_auto,w_800/v1797159905/project2.png";

const projectImg3 =
  "https://res.cloudinary.com/dxgf3mc0n/image/upload/f_auto,q_auto,w_800/v1797159904/project3.png";

const projectImg4 =
  "https://res.cloudinary.com/dxgf3mc0n/image/upload/f_auto,q_auto,w_800/v1797159905/project4.png";

const projectImg5 =
  "https://res.cloudinary.com/dxgf3mc0n/image/upload/f_auto,q_auto,w_800/v1797159906/project5.png";

const projectImg6 =
  "https://res.cloudinary.com/dxgf3mc0n/image/upload/f_auto,q_auto,w_800/v1797159906/project6.png";

// Assets

export const assets = {
  profileImg,
};

// About Information

export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: "Innovative",
    description:
      "I love creating unique solutions to complex problems with cutting-edge technologies.",
    color: "text-purple",
  },
  {
    icon: FaPaintBrush,
    title: "Design Oriented",
    description:
      "Beautiful design and user experience are at the heart of everything I create.",
    color: "text-pink",
  },
  {
    icon: FaCode,
    title: "DSA Problems",
    description: "I solved 400+ DSA problems across LeetCode, GFG, CodeForces.",
    color: "text-blue",
  },
];

// Skills

export const skills = [
  {
    title: "Web Development",
    icon: FaReact,
    description:
      "Building responsive, scalable, and user-focused web applications with modern frontend and backend technologies.",
    tags: [
      "React",
      "Next.js",
      "HTML",
      "CSS",
      "TypeScript",
      "Node.js",
      "Express",
    ],
  },
  {
    title: "Programming Languages",
    icon: FaCode,
    description:
      "Writing efficient, maintainable code and solving complex problems through strong programming and logical thinking.",
    tags: ["C++", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Database Management",
    icon: FaDatabase,
    description:
      "Designing, managing, and optimizing databases to build reliable, high-performance applications and data-driven systems.",
    tags: ["MongoDB", "MySQL", "Redis", "Vector Database"],
  },
  {
    title: "GenAI & LLMs",
    icon: FaBrain,
    description:
      "Developing intelligent AI-powered applications using LLMs, retrieval-augmented generation, and agentic workflows.",
    tags: ["LangChain", "LangGraph", "RAG"],
  },
  {
    title: "Cloud & DevOps",
    icon: FaCloud,
    description:
      "Building, containerizing, and deploying applications with cloud infrastructure and modern development workflows.",
    tags: ["AWS", "Docker", "CI/CD"],
  },
  {
    title: "Tools & Technologies",
    icon: FaTools,
    description:
      "Leveraging modern development and design tools to streamline collaboration, version control, and product development.",
    tags: ["Git & GitHub", "Figma", "Excel", "PowerBi"],
  },
];

// Projects

export const projects = [
  {
    title: "Social Fitness",
    description:
      "Developed a social fitness platform where users can find friends, explore 6,500+ exercises, create custom workout plans, and train together. Built features for secure login, friend requests, workout tracking, and group workout sessions with individual progress tracking.",
    image: projectImg5,
    tech: ["Socket.IO", "React", "Node.js", "MongoDB", "Express.js"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "#",
    code: "https://github.com/02793mayank/social-fitness",
  },

  {
    title: "NexMind",
    description:
      "Developed an AI-powered mental wellness assistant using Llama 3.2 and RAG to generate relevant responses from 3,500+ therapy conversations. Built a three-stage AI pipeline for topic classification, similarity-based response retrieval, and LLM-generated replies. Also integrated a daily journal and mood tracker to help users record their thoughts and monitor emotional patterns.",
    image: projectImg1,
    tech: [
      "Python",
      "Flask",
      "RAG",
      "Next.js",
      "SQLite",
      "Llama 3.2",
      "TF-IDF",
    ],
    icons: [FaReact, FaNodeJs, FaDatabase, FaStripe],
    demo: "#",
    code: "https://github.com/02793mayank/NexMind",
  },

  {
    title: "GymBro",
    description:
      "Developed a self-hosted workout tracking application to help users create routines, log workouts, and monitor their progress. Includes a library of 1,300+ exercises with images and video demonstrations, interactive progress charts, and rest timers. Added passkey authentication, multi-device data synchronization.",
    image: projectImg3,
    tech: ["React", "Node.js", "Express.js", "Js", "Vite"],
    icons: [FaReact, FaDatabase],
    demo: "#",
    code: "https://github.com/02793mayank/GYMBROS",
  },

  {
    title: "Portfolio Website",
    description:
      "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg4,
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Markdown"],
    icons: [FaReact, FaCloud],
    demo: "https://portfolio-website-one-blond-lvfircy8n4.vercel.app/",
    code: "https://github.com/02793mayank/Portfolio-website",
  },

  {
    title: "Josh Talks – User Moderation & Speaker Diarization Benchmarking",
    description:
      "Built an automated user-blocking system to identify users who failed to transcribe audio accurately, along with a benchmarking platform to evaluate and rank 10 open-source speaker diarization models.",
    image: projectImg2,
    tech: ["Python", "Panda", "Dscore", "RTTM", "React", "Tailwind css"],
    icons: [FaVuejs, FaFire, FaCloud, FaDatabase],
    demo: "#",
    code: "https://github.com/02793mayank/Josh_talk_diarization_model_leaderboard",
  },

  {
    title: "TravellingBuddy",
    description:
      "Built an AI-powered trip planner that creates personalized itineraries, recommends hotels, and displays destinations on interactive maps.",
    image: projectImg6,
    tech: ["React", "Gemini Ai", "Firebase", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "#",
    code: "https://github.com/02793mayank/TravellingBuddy",
  },
];

// Work Experience

export const workData = [
  {
    role: "Data Analyst",
    company: "Fibe.",
    duration: "July/2026 - Aug/2026",
    description:
      "Analyzed data from 120K+ loan customers to uncover risk patterns and customer segments using app usage, income, employment, and borrowing behavior. Developed an automated application categorization pipeline integrating Google Play Store data with Groq API, transforming large-scale customer data into actionable insights for risk assessment and data-driven business decisions.",
    color: "purple",
  },

  {
    role: "GET-Intern",
    company: "Jindal Steel",
    duration: "May/2026 - July/2026",
    description:
      "Engineered a full-stack industrial water monitoring platform to streamline water-quality reporting and chemical dosing operations. Implemented a dosing calculation engine, daily test-report logging, and interactive visualizations to monitor water chemistry, chemical consumption, and treatment performance. Tech Stack: React.js, Node.js, Express.js, MongoDB, REST APIs, Chart.js.",
    color: "pink",
  },
];
