import {
  FaReact,
  FaDatabase,
  FaServer,
  FaMobileAlt,
} from "react-icons/fa";

import profileImage from "../../assets/hero_pic.png";
import { PROJECTS_DATA } from "../projects/ProjectsData";

const expertise = [
  {
    title: "Frontend Development",
    icon: FaReact,
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Backend Development",
    icon: FaServer,
    technologies: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    title: "Mobile Development",
    icon: FaMobileAlt,
    technologies: ["Flutter", "Dart", "Responsive UI", "Cross Platform Apps"],
  },
  {
    title: "Database Systems",
    icon: FaDatabase,
    technologies: ["MongoDB", "MySQL", "Database Design", "Optimization"],
  },
];

const coreTechnologyCount = new Set(
  expertise.flatMap((area) => area.technologies),
).size;

export const ABOUT_DATA = {
  badge: "About Me",

  title: "Software Engineer Building Modern Digital Products",

  description:
    "Passionate Software Engineering student at KUST focused on Full Stack Web Development, Mobile Applications, Software Architecture, APIs, Databases, and scalable digital solutions.",

  profileImage: profileImage,

  role: "Software Engineer",

  story:
    "I am a Software Engineering student at Kohat University of Science and Technology (KUST) with a strong passion for building modern software solutions. My journey started with web development and gradually expanded into mobile applications, backend systems, databases, APIs, and software architecture. I enjoy transforming ideas into real products that solve practical problems and provide meaningful value to users.",

  mission:
    "My mission is to continuously improve my technical skills, contribute to impactful projects, and build software that combines performance, scalability, maintainability, and exceptional user experience.",

  expertise,

  stats: [
    {
      number: `${PROJECTS_DATA.length}+`,
      label: "Projects Built",
    },

    {
      number: `${coreTechnologyCount}+`,
      label: "Core Technologies",
    },

    {
      number: "2+",
      label: "Years Learning",
    },

    {
      number: "100%",
      label: "Passion",
    },
  ],

  timeline: [
    {
      year: "2024",
      title: "Started BS Software Engineering",
      description:
        "Began Software Engineering degree at KUST and explored programming fundamentals.",
    },

    {
      year: "2024",
      title: "Started Web Development",
      description:
        "Learned HTML, CSS, JavaScript and started building frontend projects.",
    },

    {
      year: "2026",
      title: "Full Stack Development",
      description:
        "Expanded into React, Node.js, Express.js, MongoDB, APIs and modern development workflows.",
    },

    {
      year: "2026",
      title: "Mobile & Architecture",
      description:
        "Focused on Flutter development, software design principles and scalable systems.",
    },
  ],

  currentFocus: [
    "React Architecture",
    "Flutter Development",
    "REST API Design",
    "Database Design",
    "Software Engineering Principles",
    "System Design",
    "Scalable Applications",
    "Real World Projects",
  ],

  availability: [
    "Internship Opportunities",
    "Freelance Projects",
    "Open Source Contributions",
    "Collaborations",
  ],
};


