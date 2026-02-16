export const personalInfo = {
  name: "Sivaprasad K M",
  role: "Full Stack Developer|Tech Enthusiast",
  intro: `Crafting digital excellence through the MERN stack. I build robust full-stack applications with a focus on performance, scalability, and seamless user experiences.`,
  resumeUrl: "/resume.pdf"
};

export const contactInfo = {
  email: "sivaprasadkm01@gmail.com",
  location: "Kerala, India",
  github: {
    label: "github.com/sivaprasadkm",
    url: "https://github.com/sivaprasadkm"
  },
  Linkedin: {
    label: "sivaprasadkm",
    url: "https://linkedin.com/sivaprasad-k-m-0417352b6"
  }
};

export const skills = [
  "React.js",
  "HTML5",
  "CSS",
  "Bootstrap",
  "Tailwind CSS",
  "SCSS",
  "JavaScript",
  "TypeScript",
  "MongoDB",
  "MySQL",
  "Express.js",
  "Node.js",
  "JWT",
  "Axios",
  "Git",
  "Github",
  "REST API",
  "VS Code",
  "Postman",
  "Docker",
  "Vercel",
  "Firebase",
  "Claude ai"
];

/**
 * Array of portfolio projects containing details about completed projects.
 * Each project object includes metadata for displaying in a portfolio showcase.
 * 
 * @type {Array<Object>}
 * @property {string} title - The name of the project
 * @property {string} description - A brief description of the project and its features
 * @property {string} image - Path to the project's preview/thumbnail image
 * @property {string[]} stack - Array of technologies and frameworks used in the project
 * @property {string} liveUrl - URL to the deployed/live version of the project
 * @property {string} repoUrl - URL to the GitHub repository of the project
 * 
 * @example
 * // Access a project
 * const firstProject = projects[0];
 * console.log(firstProject.title); // "E-commerce App"
 */
export const projects = [
  {
    title: "E-commerce App",
    description: "Full stack MERN application with authentication and payment integration.",
    image: "/images/ecommerce.svg",
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    liveUrl: "https://example.com/ecommerce",
    repoUrl: "https://github.com/sivaprasadkm/ecommerce-app"
  },
  {
    title: "Task Manager",
    description: "CRUD application using MERN stack with JWT authentication.",
    image: "/images/task-manager.svg",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    liveUrl: "https://example.com/task-manager",
    repoUrl: "https://github.com/sivaprasadkm/task-manager"
  }
];
