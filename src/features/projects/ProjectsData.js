import {
  FaExternalLinkAlt,
  FaReact,
  FaNodeJs,
  FaCode,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiHtml5,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiFlutter,
  SiMysql,
  SiJavascript,
  SiVite,
  SiFramer,
  SiThreedotjs,
  SiBootstrap,
  SiPostgresql
} from "react-icons/si";

export const PROJECT_CATEGORIES = ["All", "Web", "Mobile", "Full Stack"];

export const PROJECTS_DATA = [
  {
    id: 1,
    title: "PaintPro Management System",
    shortTitle: "PaintPro",
    category: "Full Stack",
    featured: true,

    description:
      "A complete paint business management platform designed to manage products, inventory, sales, customers, staff, shelves, and business operations from a centralized dashboard.",

    image: "/projects/paintpro.png",

    technologies: [
      {
        name: "React",
        icon: FaReact,
      },
      {
        name: "Node.js",
        icon: FaNodeJs,
      },
      {
        name: "Express",
        icon: SiExpress,
      },
      {
        name: "MySQL",
        icon: SiMysql,
      },
      {
        name: "Tailwind",
        icon: SiTailwindcss,
      },
    ],

    features: [
      "Role-based authentication",
      "Inventory management",
      "Sales & billing",
      "Staff management",
      "Shelf management",
      "Business dashboard",
    ],

    stats: {
      type: "Full Stack",
      status: "In Development",
    },

    links: {
      github: "#",
      live: "#",
    },
  },

  {
    id: 2,
    title: "Afridi Student Hostel",
    shortTitle: "Hostel Management",
    category: "Full Stack",
    featured: false,

    description:
      "A modern hostel management platform for managing student registration, profiles, rooms, facilities, wardens, and administrative operations.",

    image: "/projects/hostel.png",

    technologies: [
      {
        name: "React",
        icon: FaReact,
      },
      {
        name: "Node.js",
        icon: FaNodeJs,
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
      },
      {
        name: "Tailwind",
        icon: SiTailwindcss,
      },
    ],

    features: [
      "Student registration",
      "Authentication",
      "Student dashboard",
      "Warden management",
      "Public facilities",
      "Admin management",
    ],

    stats: {
      type: "MERN Stack",
      status: "Development",
    },

    links: {
      github: "#",
      live: "#",
    },
  },

  {
    id: 3,
    title: "School Management System",
    shortTitle: "School CMS",
    category: "Full Stack",
    featured: false,

    description:
      "An enterprise-style school management system with role-based access for administrators, teachers, students, accountants, and management.",

    image: "/projects/school.png",

    technologies: [
      {
        name: "React",
        icon: FaReact,
      },
      {
        name: "Node.js",
        icon: FaNodeJs,
      },
      {
        name: "MySQL",
        icon: SiMysql,
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
      },
    ],

    features: [
      "Role-based access",
      "Student management",
      "Teacher management",
      "Fee management",
      "Admissions",
      "Admin dashboard",
    ],

    stats: {
      type: "Web Application",
      status: "Development",
    },

    links: {
      github: "#",
      live: "#",
    },
  },

  {
    id: 4,
    title: "Flutter Mobile Application",
    shortTitle: "Mobile App",
    category: "Mobile",
    featured: false,

    description:
      "A modern Flutter mobile application focused on clean UI, responsive layouts, reusable widgets, application state, and API integration.",

    image: "/projects/flutter-app.png",

    technologies: [
      {
        name: "Flutter",
        icon: SiFlutter,
      },
      {
        name: "Dart",
        icon: FaCode,
      },
      {
        name: "API",
        icon: FaExternalLinkAlt,
      },
    ],

    features: [
      "Responsive UI",
      "Reusable widgets",
      "API integration",
      "Navigation",
      "State management",
      "Modern UX",
    ],

    stats: {
      type: "Mobile",
      status: "Development",
    },

    links: {
      github: "#",
      live: "#",
    },
  },

  {
    id: 5,
    title: "3D Design Portfolio",
    shortTitle: "3D Web Portfolio",
    category: "Web",
    featured: false,

    description:
      "An interactive 3D web portfolio built with React, Three.js, and React Three Fiber, featuring immersive 3D visuals, smooth animations, responsive layouts, and a modern user experience.",

    video: "/portPolio3D_Vedio.mp4",

    technologies: [
      {
        name: "React",
        icon: FaReact,
      },
      {
        name: "JavaScript (JSX)",
        icon: SiJavascript,
      },
      {
        name: "CSS",
        icon: FaCss3Alt,
      },
      {
        name: "Three.js / React Three Fiber",
        icon: SiThreedotjs,
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
      },
      {
        name: "Framer Motion",
        icon: SiFramer,
      },
      {
        name: "Vite",
        icon: SiVite,
      },
    ],

    features: [
      "Interactive 3D visuals",
      "Responsive web design",
      "Smooth animations",
      "React component architecture",
      "Modern UI/UX",
      "Optimized 3D rendering",
    ],

    stats: {
      type: "Web Application",
      status: "Completed",
    },

    links: {
      github: "https://github.com/codewithkashif17/3D-design-portfolio",
      live: "https://3-d-design-portfolio.vercel.app/",
    },
  },

  {
    id: 6,
    title: "ShapeCraft - Object-Oriented Graphics Editor",
    shortTitle: "ShapeCraft",
    category: "Web",
    featured: true,

    description:
      "A lightweight object-oriented graphics editor built with React, JavaScript, Vite, and SVG. It provides an interactive canvas for creating, selecting, moving, resizing, and styling shapes with a clean and responsive dark interface.",

    image: "./shapeCrapt_Pic.png",

    technologies: [
      {
        name: "JavaScript (ES6+)",
        icon: SiJavascript,
      },
      {
        name: "React 18",
        icon: FaReact,
      },
      {
        name: "Vite 6",
        icon: SiVite,
      },
      {
        name: "HTML5",
        icon: SiHtml5,
      },
      {
        name: "CSS3",
        icon: FaCss3Alt,
      },
      {
        name: "SVG",
        icon: FaCode,
      },
    ],

    features: [
      "Create circles, rectangles, lines, and triangles",
      "Select and drag shapes on the SVG canvas",
      "Resize shapes using canvas handles",
      "Edit fill and stroke colors",
      "Adjust stroke width and dimensions",
      "Delete selected shapes and reset canvas",
      "Keyboard shortcuts for editor controls",
      "Responsive dark interface",
      "Object-oriented architecture with inheritance and polymorphism",
      "Unit testing with Node.js built-in test runner",
    ],

    stats: {
      type: "Web Application",
      status: "Completed",
    },

    links: {
      github: "https://github.com/codewithkashif17/ShapeCraft",
      live: "https://shapecraft-8hid4u63q-code-with-kashi.vercel.app/",
    },
  },

  {
    id: 7,
    title: "Product Catalog Management System",
    shortTitle: "Product Catalog",
    category: "Full Stack",
    featured: true,

    description:
      "A responsive full-stack product catalog management system designed to organize products, categories, suppliers, and inventory. It includes product search and filtering, complete CRUD operations, and an analytics dashboard for monitoring stock levels and inventory value.",

    image: "/productCatalog.png",

    technologies: [
      {
        name: "HTML5",
        icon: SiHtml5,
      },
      {
        name: "CSS3",
        icon: FaCss3Alt,
      },
      {
        name: "JavaScript ES6+",
        icon: SiJavascript,
      },
      {
        name: "Bootstrap 5",
        icon: SiBootstrap,
      },
      {
        name: "Node.js",
        icon: FaNodeJs,
      },
      {
        name: "Express.js",
        icon: SiExpress,
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
      },
    ],

    features: [
      "Complete Product CRUD Operations",
      "Category Management",
      "Supplier Management",
      "Product Search and Filtering",
      "Product Details and Inventory Tracking",
      "Stock Level Monitoring",
      "Low-Stock Alerts",
      "Inventory Value Analytics",
      "Products per Category Statistics",
      "Responsive Dashboard",
      "RESTful API Architecture",
      "Centralized Error Handling and Validation",
    ],

    stats: {
      type: "Full Stack",
      status: "Completed",
    },

    links: {
      github: "https://github.com/codewithkashif17/product-catalog",
      live: "https://product-catalog-eight-pearl.vercel.app/",
    },
  },
];
