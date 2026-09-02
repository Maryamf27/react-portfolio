export const PROFILE = {
  name: "Maryam Fatima",
  role: "MERN Stack Developer",
  location: "Remote · GMT+5",
  blurb:
    "I build full-stack web apps end to end with MongoDB, Express, React, and Node.js — from schema design to the last pixel of the UI. I care about clean APIs, fast UIs, and code that's easy for the next person to pick up.",
  email: "maryam.fatima@example.com",
  github: "https://github.com/maryamfatima",
  linkedin: "https://linkedin.com/in/maryamfatima",
};

export const PROJECTS = [
  {
    name: "shopcart",
    desc: "Full-featured e-commerce platform with cart, Stripe checkout, and an admin dashboard for inventory.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    stat: "+2,410 −310",
    link: "#",
  },
  {
    name: "taskflow",
    desc: "Team task manager with real-time updates via Socket.IO, drag-and-drop boards, and role-based access.",
    stack: ["React", "Express", "MongoDB", "Socket.IO"],
    stat: "+1,960 −180",
    link: "#",
  },
  {
    name: "connectly",
    desc: "Social app with JWT auth, image uploads, and a feed that paginates with infinite scroll.",
    stack: ["React", "Node.js", "MongoDB", "Cloudinary"],
    stat: "+2,780 −420",
    link: "#",
  },
  {
    name: "recipe-hub",
    desc: "Recipe-sharing app with search, filtering by ingredients, and user-submitted ratings.",
    stack: ["MERN", "Redux", "Tailwind"],
    stat: "+1,320 −96",
    link: "#",
  },
];

export const SKILL_GROUPS = [
  { path: "./maryam/frontend", items: ["React", "Redux", "Next.js", "Tailwind CSS"] },
  { path: "./maryam/backend", items: ["Node.js", "Express", "REST APIs", "JWT Auth"] },
  { path: "./maryam/database", items: ["MongoDB", "Mongoose", "MySQL"] },
  { path: "./maryam/tools", items: ["Git", "Postman", "Docker", "Vercel"] },
];

export const TABS = [
  { id: "hero", label: "hero" },
  { id: "about", label: "about" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "contact", label: "contact" },
];

export const HERO_LINES = [
  "const developer = {",
  `  name: "${PROFILE.name}",`,
  `  role: "${PROFILE.role}",`,
  `  stack: ["MongoDB", "Express", "React", "Node.js"],`,
  "};",
];
