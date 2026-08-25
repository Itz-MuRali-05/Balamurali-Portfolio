export const METADATA = {
  author: "Balamurali M",
  title: "Portfolio | Balamurali M - Full Stack Developer",
  description:
    "Balamurali M is a versatile Full Stack Developer and MCA student with experience in React.js, Node.js, RESTful APIs, and emerging DevOps practices.",
  siteUrl: "https://github.com/Itz-MuRali-05",
  twitterHandle: "@balamurali",
  keywords: [
    "Balamurali M",
    "Full Stack Developer",
    "React.js Engineer",
    "Node.js Developer",
    "DevOps",
    "Docker",
    "Portfolio",
    "MCA Student",
    "Chennai",
  ].join(", "),
  image:
    "https://res.cloudinary.com/dywdhyojt/image/upload/v1721378510/social-preview.png",
  language: "English",
  themeColor: "#000000",
};

export const RESUME_URL = "https://drive.google.com/file/d/17IpsrJsLgznAspJJxoydcrD0tsILbLpD/view?usp=sharing";

export const MENULINKS = [
  {
    name: "Home",
    ref: "home",
  },
  {
    name: "Skills",
    ref: "skills",
  },
  {
    name: "Projects",
    ref: "projects",
  },
  {
    name: "Work",
    ref: "work",
  },
  {
    name: "Contact",
    ref: "contact",
  },
];

export const TYPED_STRINGS = [
  "A Full Stack Developer",
  "React.js & Node.js Engineer",
  "DevOps & Cloud-Native Enthusiast",
  "Building scalable & performant apps",
];

export const SOCIAL_LINKS = [
  {
    name: "mail",
    url: "mailto:balamuruganantham002@gmail.com",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/balamurali-m-32ab19251/",
  },
  {
    name: "github",
    url: "https://github.com/Itz-MuRali-05",
  },
];

export const SKILLS = {
  languagesAndTools: [
    "html",
    "css",
    "javascript",
    "python",
    "vscode",
    "jupyter",
    "figma",
  ],
  librariesAndFrameworks: [
    "react",
    "nodejs",
    "express",
    "restapi",
    "flutter",
  ],
  databases: ["mongodb", "mysql", "postgresql"],
  other: ["git", "docker", "cicd"],
};

export const PROJECTS = [
  {
    name: "Chatbot AI",
    imageKey: "bot9",
    description: "Web-based conversational interface processing 100+ user inputs with dynamic real-time responses and Docker containerization. 🤖",
    gradient: ["#8B5CF6", "#6366F1"],
    url: "https://github.com/Itz-MuRali-05",
    tech: ["html", "css", "javascript", "docker"],
  },
  {
    name: "Attendance System",
    imageKey: "dukaan",
    description: "Cross-platform mobile app built with Flutter supporting 500+ concurrent users with real-time tracking & role-based auth. 📱",
    gradient: ["#0EA5E9", "#2563EB"],
    url: "https://github.com/Itz-MuRali-05",
    tech: ["flutter", "react", "mysql"],
  },
  {
    name: "AQI Predictor",
    imageKey: "ready-ai",
    description: "ML-based AQI prediction model using Random Forest & XGBoost achieving 85% accuracy on 5000+ environmental data points. 🌿",
    gradient: ["#10B981", "#059669"],
    url: "https://github.com/Itz-MuRali-05",
    tech: ["python", "javascript", "react-query"],
  },
];

export const WORK_CONTENTS = {
  DIGIHOPE: [
    {
      title: "DIGIHOPE Technologies",
      description:
        "Full Stack Developer Intern | Sep 2025 – Feb 2026. Developed & deployed 5+ responsive web applications using React.js and Node.js/Express.js, significantly improving user engagement and performance across projects.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4 font-mono text-center">
          Full Stack Web Applications
        </div>
      ),
    },
    {
      title: "API Architecture & Reliability",
      description:
        "Designed & integrated 8+ RESTful APIs reducing data retrieval time by 30%. Ensured 99.5% system uptime through comprehensive testing and debugging methodologies.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4 font-mono text-center">
          RESTful APIs & Uptime Optimization
        </div>
      ),
    },
    {
      title: "DevOps & Containerization",
      description:
        "Debugged & resolved 15+ critical production bugs across full-stack architecture. Implemented Docker containerization and automated CI/CD pipelines, reducing post-deployment issues by 40%.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4 font-mono text-center">
          Docker Containerization & CI/CD Pipelines
        </div>
      ),
    },
  ],
};

export const GTAG = "G-5HCTL2TJ5W";
