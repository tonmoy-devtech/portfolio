import { FaCode, FaLayerGroup, FaMobileScreen } from "react-icons/fa6";

export const PROFILE = {
  name: "Mehedi Hasan Tonmoy",
  shortName: "Tonmoy",
  role: "Front-End Developer",
  location: "Dhaka, Bangladesh",
  email: "meheditonmoy917@gmail.com",
  phone: "+8801966527486",
  resume: "https://drive.google.com/file/d/1zcZKRubGnHBuL99YN0CMROOfXXYUYuKZ/view?usp=drive_link",
};

export const SOCIALS = {
  github: "https://github.com/tonmoy-devtech",
  linkedin: "https://www.linkedin.com/in/mehedi-hasan-tonmoy/",
  facebook: "https://www.facebook.com/mehedihasan.tonmoy.7161/",
};

export const NAV_ITEMS = ["home", "about", "services", "projects", "contact"];

export const STATS = [
  { value: "3.5+", label: "Years of experience" },
  { value: "25+", label: "Projects completed" },
  { value: "5+", label: "Happy clients" },
];

export const SKILLS = [
  { name: "HTML & CSS", level: 60 },
  { name: "Tailwind CSS", level: 70 },
  { name: "Bootstrap", level: 90 },
  { name: "JavaScript", level: 70 },
  { name: "Next JS", level: 80 },
  { name: "React JS", level: 80 },
  { name: "Node JS", level: 50 },
  { name: "Express JS", level: 50 },
  { name: "MongoDB", level: 40 },
];

export const TOOLS = [
  "Redux",
  "GraphQL",
  "shadcn/ui",
  "Git & GitHub",
  "Firebase",
  "Vercel",
  "REST APIs",
  "JWT",
  "Figma",
  "Vite",
  "daisyUI",
];

export const SERVICES = [
  {
    icon: FaCode,
    title: "Front-End Development",
    description:
      "Pixel-accurate, accessible interfaces in React and Next.js, built from your Figma design or from scratch.",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    icon: FaLayerGroup,
    title: "Full-Stack Web Apps",
    description:
      "End-to-end MERN applications with authentication, REST APIs, dashboards and a MongoDB database.",
    tags: ["Node.js", "Express", "MongoDB"],
  },
  {
    icon: FaMobileScreen,
    title: "Responsive & Fast Websites",
    description:
      "Business and landing pages that look sharp on every screen, load quickly and are easy to maintain.",
    tags: ["Responsive", "Performance", "SEO basics"],
  },
];

export const PROJECTS = [
  {
    title: "National Anti-Human Trafficking Authority",
    description:
      "Official website of Bangladesh's National Initiative to Combat Human Trafficking and Smuggling of Migrants, under the Ministry of Home Affairs.",
    image: "/assets/images/nata-moha-gov-bd.webp",
    url: "https://nata.moha.gov.bd/",
    tags: ["Next.js", "Redux", "GraphQL", "shadcn/ui"],
  },
  {
    title: "RH Construction",
    description: "Business website for a US-based construction company, showcasing its services and past work.",
    image: "/assets/images/rhconstructionusa.webp",
    url: "https://www.rhconstructionusa.com/",
    tags: ["Next.js", "Client work", "Responsive"],
  },
  {
    title: "Book-Berry",
    description: "Online bookstore with a cart, Firebase login, admin dashboard and a MongoDB-backed API.",
    image: "/assets/images/book-berry-vercel-app.webp",
    url: "https://book-berry.vercel.app/",
    tags: ["React", "Express", "MongoDB", "Firebase"],
  },
  {
    title: "Health Coach",
    description: "Fitness coaching site presenting programs, trainers and class bookings.",
    image: "https://portfolio-56f42.web.app/static/media/gym.de16c5d40500af89f7a9.png",
    url: "https://health-coach-4ecad.web.app/",
    tags: ["React", "Firebase"],
  },
  {
    title: "Car Dealer",
    description: "Car showroom site for browsing inventory and contacting the dealer.",
    image: "https://portfolio-56f42.web.app/static/media/car.b55f6daa3a6018dcbcfb.png",
    url: "https://car-dealer-42617.web.app/",
    tags: ["React", "Firebase"],
  },
  {
    title: "Code Academy",
    description: "Learning platform landing page listing courses and instructors.",
    image: "https://portfolio-56f42.web.app/static/media/coder.676cb55225e92cd18f28.png",
    url: "https://code-academy-906db.web.app/",
    tags: ["React", "Firebase"],
  },
];
