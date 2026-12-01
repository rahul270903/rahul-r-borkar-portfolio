// ============================================================
// portfolioData.js — ALL content for the portfolio lives here.
// Components only read from this file.
// ============================================================

export const personalInfo = {
  name: "Rahul R Borkar",
  brandName: "Rahul R Borkar",       // used for the big hero / footer typography
  role: "Python Full Stack Developer", // first word = bold, rest = light italic in the hero
  city: "Bengaluru, India",
  phone: "+918123944611",
  email: "rahulborkar270903@gmail.com",
};

export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  instagram: "",
  youtube: "",
  linkedin: "https://www.linkedin.com/in/rahul-borkar001",
  github: "https://github.com/rahul270903",
};

export const heroContent = {
  finalWord: "PORTFOLIO",            // the word the big text scrambles into
  ctaLabel: "Contact",
};

export const aboutContent = {
  heading: "Intro",
  greeting: "Hey, I'm Rahul.",
  paragraph:
    "I build full-stack web applications as a Python Full Stack Developer using Python, Django, React, and FastAPI, supported by PostgreSQL and TypeScript. My background spans web development, enterprise systems, and software testing with a focus on practical, reliable solutions, and I am sharpening my skills through the placement training program at TAP Academy.",
  highlights: ["Python", "SQL", "Django", "FastAPI", "JavaScript", "React"],
};

export const skillRows = [
  {
    label: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript (ES6)", "TypeScript", "React", "Vite"],
  },
  {
    label: "Backend",
    items: ["Python", "Django", "Django REST Framework", "Flask", "FastAPI", "REST APIs", "SQL"],
  },
  {
    label: "Databases & Core",
    items: ["PostgreSQL", "MySQL", "SQLite", "OOPS", "DBMS", "Computer Networks", "Data Structures & Algorithms"],
  },
  {
    label: "Enterprise & Tools",
    items: [
      "ERP Systems",
      "CRM Platforms",
      "Business Process Management",
      "System Administration",
      "Workflow Configuration",
      "Incident Management",
      "Service Desk Operations",
      "SLA Management",
    ],
  },
];

export const servicesContent = {
  headingLines: ["WHAT I", "CAN DO"],
  items: [
    {
      title: "FULL STACK WEB DEVELOPMENT",
      description:
        "I build full-stack web applications and responsive user interfaces using Python, Django, FastAPI, React, and TypeScript.",
      capabilities: [
        "Responsive frontend interfaces with React and Vite",
        "Type-safe client logic using TypeScript and JavaScript (ES6)",
        "Backend services with Python, Django, and FastAPI",
        "End-to-end integration from database to UI",
        "Software testing for practical, reliable delivery",
      ],
      cta: { label: "VIEW PROJECTS", href: "#projects" },
    },
    {
      title: "API & BACKEND ENGINEERING",
      description:
        "I design and build REST APIs, authentication workflows, role-based access control, and transactional database systems with Django REST Framework, Flask, PostgreSQL, and MySQL.",
      capabilities: [
        "RESTful API design with Django REST Framework and Flask",
        "JWT authentication and multi-tier role-based access control",
        "Transactional database modeling in PostgreSQL and MySQL",
        "Clean SQL querying and schema optimization",
        "Reliable server-side validation and error handling",
      ],
    },
    {
      title: "ENTERPRISE & SAAS SOLUTIONS",
      description:
        "I develop and support business applications, ERP/CRM workflows, and management systems with attention to reliability, testing, and operational efficiency.",
      capabilities: [
        "ERP systems and CRM platform customization",
        "Business process management and workflow configuration",
        "System administration and incident management",
        "Service desk operations and SLA management",
        "Decoupled quote-to-cash and procure-to-pay workflows",
      ],
    },
    {
      title: "AI & COMPUTER VISION APPLICATIONS",
      description:
        "I build end-to-end web applications powered by machine learning and computer vision models using Python, TensorFlow, and OpenCV.",
      capabilities: [
        "Image classification pipelines with TensorFlow CNNs",
        "Image preprocessing and enhancement using OpenCV",
        "Serving ML models through Flask web applications",
        "Persisting prediction history in MySQL databases",
        "Localized, user-friendly result presentation",
      ],
    },
  ],
};

// Words wrapped in *asterisks* are shown as light italic serif in gray.
export const projectsContent = {
  headingMain: "Selected",
  headingAccent: "work",
  description:
    "Full-stack, enterprise, and AI-powered applications engineered for reliability, clean architecture, and real-world impact.",
  readMore: { label: "Read More", href: "#projects" },
  items: [
    {
      id: "project-1",
      number: "01",
      title: ["BIZFLOW: *enterprise*", "ERP & OPERATIONS"],
      description:
        "A decoupled enterprise ERP platform streamlining quote-to-cash and procure-to-pay workflows with JWT authentication, 5-tier role-based access control, and atomic inventory transactions. Built with Python, Django REST Framework, PostgreSQL, React, Vite, and Tailwind CSS.",
      liveUrl: "https://bizflow.vercel.app",
      githubUrl: "https://github.com/rahul270903/bizflow",
    },
    {
      id: "project-2",
      number: "02",
      title: ["AGRIDIAGNOSE: *cocoa*", "DISEASE DETECTION"],
      description:
        "A web application classifying cocoa plant diseases using a CNN model and OpenCV preprocessing at 92% accuracy, complete with user authentication, MySQL prediction history, and Kannada care guidance. Built with Python, TensorFlow, OpenCV, Flask, and MySQL.",
      liveUrl: "https://agridiagnose.vercel.app",
      githubUrl: "https://github.com/rahul270903/cocoa-disease-detection",
    },
  ],
};

export const contactContent = {
  heading: "Get in touch",
  followLabel: "Follow us",
};

export const footerContent = {
  connectLabel: "Connect with me",
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
  ],
  ctaHeading: "Let's build something",
  ctaText: "Open for full-stack roles, collaborations, and new opportunities.",
  ctaLabel: "Get in touch",
};

// EmailJS — values come from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
