export const profile = {
  name: "Sunny Verma",

  role: "AI/ML Developer",

  tagline: "B.Tech CS — AI & Machine Learning · Delhi, India",

  intro:
    "I build practical AI-powered and web applications with Python, Flask, OpenCV and modern web technology.",

  email: "vermasunny012005@gmail.com",

  phone: "+91 88820 68739",

  location: "Delhi, IN",

  availability: "Open to opportunities",

  links: [
    {
      label: "GitHub",
      href: "https://github.com/sunnyv-in",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/sunny-verma-034807270",
    },
    {
      label: "Email",
      href: "mailto:vermasunny012005@gmail.com",
    },
  ],
};


/* =========================================================
   PROJECTS
========================================================= */

export const projects = [
  {
    id: "medilens",
    name: "MediLens",
    category: "AI MEDICINE ANALYSIS",
    description:
      "AI-powered medicine analysis platform using computer vision, OCR and Gemini AI to identify medicines and provide structured information and safety insights.",
    image: "/projects/medilens.png",
    year: "2026",
    role: "Developer",
    tech: ["Python", "Flask", "OpenCV", "EasyOCR", "Gemini AI"],
    projectUrl: "",
    githubUrl: "",
  },

  {
    id: "best-control",
    name: "BEST CONTROL",
    category: "CMS & BUSINESS PLATFORM",
    description:
      "CMS and business website developed for a transformer manufacturing business with product management, galleries, company media and structured business content.",
    image: "/projects/best-control.png",
    year: "2026",
    role: "Developer",
    tech: ["React", "TypeScript", "Supabase", "Tailwind CSS", "CMS"],
    projectUrl: "",
    githubUrl: "",
  },

  {
    id: "scientific-calculator",
    name: "Scientific Calculator",
    category: "C CONSOLE APPLICATION",
    description:
      "Console-based scientific calculator built in C with mathematical and scientific operations using structured programming.",
    image: "/projects/scientific-calculator-c.png",
    year: "2025",
    role: "Developer",
    tech: ["C", "Functions", "Mathematics"],
    projectUrl: "",
    githubUrl:
      "https://github.com/sunnyv-in/Scientific_Calculators_in_C",
  },

  {
    id: "battle-cards",
    name: "Battle-Cards",
    category: "PYTHON GAME",
    description:
      "A small Python card battle game where players compare characters and stats in a simple turn-based battle system.",
    image: "/projects/battle-cards.png",
    year: "2026",
    role: "Developer",
    tech: ["Python"],
    projectUrl: "",
    githubUrl: "",
  },

  {
    id: "hero-diary",
    name: "Hero-Diary",
    category: "PYTHON APPLICATION",
    description:
      "A small Python application for managing and searching a collection of anime heroes and their information.",
    image: "/projects/hero-diary.png",
    year: "2026",
    role: "Developer",
    tech: ["Python"],
    projectUrl: "",
    githubUrl: "",
  },

  {
    id: "number-guessing-game",
    name: "Number Guessing Game",
    category: "PYTHON CONSOLE GAME",
    description:
      "A simple Python number guessing game with input handling, hints and attempt tracking.",
    image: "/projects/number-guessing-game.png",
    year: "2026",
    role: "Developer",
    tech: ["Python"],
    projectUrl: "",
    githubUrl: "",
  },

  {
    id: "student-grade-analyzer",
    name: "Student Grade Analyzer",
    category: "PYTHON APPLICATION",
    description:
      "A Python program that analyzes student marks and generates useful performance information and summaries.",
    image: "/projects/student-grade-analyzer.png",
    year: "2026",
    role: "Developer",
    tech: ["Python"],
    projectUrl: "",
    githubUrl: "",
  },

  {
    id: "user-login-system",
    name: "User Login System",
    category: "PYTHON APPLICATION",
    description:
      "A small Python authentication project demonstrating user registration, login handling and credential management.",
    image: "/projects/user-login-system.png",
    year: "2026",
    role: "Developer",
    tech: ["Python"],
    projectUrl: "",
    githubUrl: "",
  },
];


/* =========================================================
   PROJECT DETAILS
========================================================= */

export const projectDetails = [
  {
    name: "MediLens — AI Medicine Analysis Platform",
    points: [
      "End-to-end pipeline from upload or camera input to OCR extraction and structured medicine information.",
      "Image preprocessing with OpenCV and OCR via EasyOCR, with confidence-based filtering and cleaning.",
      "Gemini AI for structured extraction and plain-language medicine explanations.",
      "Standardised records, medicine history, reminders, expiry alerts and counterfeit-risk analysis.",
    ],
  },

  {
    name: "BEST CONTROL — CMS & Business Website",
    points: [
      "CMS for a transformer manufacturing business: products, galleries, company media and categories.",
      "Product creation and editing, image uploads, gallery presentation and structured product data.",
      "Practical UI, database and content-management concepts applied to a real business workflow.",
    ],
  },
];


/* =========================================================
   CERTIFICATIONS
========================================================= */

export const certifications = [
  {
    place: "01",
    date: "2026",
    event: "Writing, Running, and Fixing Code in C",
    where: "Duke University · Coursera",
    built: "C programming, debugging, testing and structured problem solving",
  },

  {
    place: "02",
    date: "2025",
    event: "Programming Fundamentals",
    where: "Duke University · Coursera",
    built: "Programming fundamentals, logic, functions and structured design",
  },

  {
    place: "03",
    date: "2025",
    event: "Using Python to Access Web Data",
    where: "University of Michigan · Coursera",
    built: "Python, web data, APIs and data extraction",
  },

  {
    place: "04",
    date: "2025",
    event: "Python Data Structures",
    where: "University of Michigan · Coursera",
    built: "Lists, dictionaries, tuples, sets and Python data structures",
  },

  {
    place: "05",
    date: "2025",
    event: "Programming for Everybody (Getting Started with Python)",
    where: "University of Michigan · Coursera",
    built: "Python fundamentals, variables, functions and programming basics",
  },

  {
    place: "06",
    date: "2025",
    event: "Introduction to Data Analysis using Microsoft Excel",
    where: "Coursera Project Network",
    built: "Data analysis and reporting using Microsoft Excel",
  },

  {
    place: "07",
    date: "2025",
    event: "Oracle Cloud Infrastructure AI Foundations Associate",
    where: "Oracle",
    built: "Foundational concepts in artificial intelligence and Oracle Cloud",
  },
];

/* =========================================================
   DYNAMIC STATS
   These automatically update when projects/certifications
   are added or removed.
========================================================= */

export const stats = [
  {
    value: String(projects.length).padStart(2, "0"),
    label: "Projects Built",
    detail: "AI, web and systems",
  },

  {
    value: String(certifications.length).padStart(2, "0"),
    label: "Certifications",
    detail: "Courses & credentials",
  },
];


/* =========================================================
   WORK SECTION
========================================================= */

export const workEyebrow = `${projects.length} projects · AI, web and C`;


/* =========================================================
   METHOD
   Kept in the data file for now, even if the section is
   removed from the visible portfolio.
========================================================= */

export const methodHeading =
  "I build with AI in the loop. Nothing ships that I haven't read, run, and understood.";

export const method = [
  {
    step: "1",
    title: "Brief",
    detail: "The problem, the user, the quality bar",
  },

  {
    step: "2",
    title: "Spec",
    detail: "Architecture, data model, constraints",
  },

  {
    step: "3",
    title: "Build",
    detail: "Python, Flask, APIs — AI-assisted",
  },

  {
    step: "4",
    title: "Review",
    detail: "Read the diff, run it, fix it",
  },

  {
    step: "5",
    title: "Document",
    detail: "Structured project documentation",
  },
];


/* =========================================================
   SKILLS
========================================================= */

export const skillGroups = [
  {
    title: "AI & ML",
    items: [
      "AI/ML fundamentals",
      "Gemini / Generative AI",
      "OpenCV",
      "EasyOCR",
      "AI-assisted workflows",
    ],
  },

  {
    title: "Languages",
    items: [
      "Python",
      "C",
      "JavaScript",
      "HTML",
      "CSS",
      "SQL",
    ],
  },

  {
    title: "Backend & Data",
    items: [
      "Flask",
      "REST APIs",
      "SQLAlchemy",
      "SQL databases",
      "Git & GitHub",
    ],
  },

  {
    title: "Problem Solving",
    items: [
      "Problem solving",
      "Research",
      "Debugging",
      "Project development",
    ],
  },
];


export const stackIntro =
  "Python and Flask behind, HTML/CSS/JavaScript in front, SQL underneath. On the AI side I integrate and orchestrate models — OCR, vision and Gemini — rather than train them.";


/* =========================================================
   MARQUEE
========================================================= */

export const marqueeItems = [
  "B.Tech CS — AI & ML",
  "Python · Flask · OpenCV",
  "Delhi, India",
  "Open to opportunities",
];


/* =========================================================
   EDUCATION
========================================================= */

export const timeline = [
  {
    title: "B.Tech — Computer Science (AI & ML)",
    meta: "IIMT University, Greater Noida",
    when: "Current",
  },

  {
    title: "Class XII — CBSE",
    meta: "Sarvodaya Bal Vidyalaya",
    when: "Completed",
  },

  {
    title: "Class X — CBSE",
    meta: "Sarvodaya Bal Vidyalaya",
    when: "Completed",
  },
];


/* =========================================================
   ABOUT
========================================================= */

export const aboutText =
  "B.Tech CS-AIML student from Delhi focused on building practical AI-powered and web-based applications. I enjoy turning ideas into working software using Python, Flask, computer vision and modern web technologies.";


/* =========================================================
   WHAT I WORK ON
========================================================= */

export const services = [
  "AI & computer-vision applications",
  "Flask APIs & web applications",
  "Full-stack web projects",
];


/* =========================================================
   INTERESTS
========================================================= */

export const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Computer Vision",
  "Web Development",
  "Developer Tools",
  "Technology Research",
];