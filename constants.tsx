
import { Experience, SkillCategory, Project, Achievement } from './types';

export const EXPERIENCES: Experience[] = [
  {
    company: "Millipixels Interactive LLP",
    role: "Senior Frontend Developer",
    period: "AUGUST 2023 - JANUARY 2026",
    location: "Remote",
    description: [
      "Works for ReachPLC as a Senior Frontend Developer for their huge range of regional and national news publications.",
      "Improving and creating new features with agile approach on multiple tech stacks.",
      "Migrated the legacy system of Javascript and Pug/Jade based multi repo to single monolithic system in NextJs.",
      "Worked on AWS to create a new URL shortener product completely made on cloud."
    ],
    highlights: ["Excellence Award 2023-2024"]
  },
  {
    company: "International Business Machine (IBM)",
    role: "Senior Web Developer",
    period: "JANUARY 2022 - JULY 2023",
    location: "Gurgaon",
    description: [
      "Works for Adani Digital Lab for their 'Adani One' application. Architecting system, leading developers team, maintaining agile scrum.",
      "Worked as full-stack developer wearing multiple hats. Lead successful alpha launch of Adani One.",
      "Replaced existing C# system with Nodejs on NestJs framework. Successfully lead 'Loyalty' system from scratch."
    ],
    highlights: ["Adani One Launch", "ADL Partner Catalyst Award"]
  },
  {
    company: "Invideo",
    role: "Frontend Developer",
    period: "JANUARY 2021 - DECEMBER 2021",
    location: "Mumbai (Remote)",
    description: [
      "Solely responsible developer for multiple sub projects in an online video creation platform with 500k+ users.",
      "Implemented A/B testing and cohort analysis to increase user click-through and activation rates.",
      "Worked at the top and bottom of the business funnel in the growth pod."
    ]
  },
  {
    company: "SecNinjaz Technologies LLP",
    role: "Frontend Developer",
    period: "FEBRUARY 2020 - JANUARY 2021",
    location: "New Delhi",
    description: [
      "Lead front-end developer on multiple tech stacks for a cyber security company.",
      "Delivered interactive and responsive templates with pixel-perfect implementation.",
      "Maintained tranquility between designers/testers and the final product."
    ]
  },
  {
    company: "GreenSparrow Solutions Pvt. Ltd.",
    role: "Frontend Developer",
    period: "AUGUST 2018 - FEBRUARY 2020",
    location: "Delhi",
    description: [
      "Subsidiary of WebEnertia (Silicon Valley agency). Expertise in delivering premium web and brand experiences.",
      "Worked on various projects using modern Web Technologies, delivering responsive templates with pixel-perfect implementation.",
      "Patching bugs, debugging and maintaining code for high-profile clients."
    ]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Javascript", "Typescript", "HTML", "CSS/SCSS", "NodeJs", "Python"]
  },
  {
    category: "Libraries & Frameworks",
    items: ["React", "Angular 9+", "Next Js", "Gatsby", "Express Js", "NestJs", "Redux Toolkit", "NgRx", "RxJs", "Tailwind", "Material UI", "Storybook", "Socket IO", "Bull MQ"]
  },
  {
    category: "Infrastructure & Tools",
    items: ["REST & SOAP Api", "AWS (Cognito, Lambda, DynamoDb)", "MongoDB", "Redis", "Docker", "Webpack", "Postman", "Swagger"]
  },
  {
    category: "Testing & Analytics",
    items: ["Jest", "Cypress", "Amplitude", "BrowserStack", "Screaming Frog"]
  },
  {
    category: "AI & Agents",
    items: ["Chat GPT", "Gemini", "Claude", "Ai Studio", "Github Copilot"]
  },
  {
    category: "Web & Others",
    items: ["Core Web Vitals", "WCAG", "Jira", "Notion", "Github/Gitlab/BitBucket"]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "CollabSpace",
    type: "Personal Project",
    description: "A flexible collaborative platform providing real-time solutions for teams.",
    techStack: ["ReactJS", "NextJs", "ExpressJs", "MongoDB", "Redux"],
    link: "https://n5-collab-space-n5-epsilon-liart.vercel.app/",
    links: [
      { label: "Design", url: "https://whimsical.com/wireframes-EVRYdVzr5fPVDpB4m5QG8y" },
      { label: "PRD", url: "https://docs.google.com/document/d/1ELpI-D5_aZNLaTXG1wwatD2SsHWRkWfOBEqfH1hKu6E/edit?usp=sharing" }
    ]
  },
  {
    title: "CypherChange",
    type: "Dashboards",
    description: "A cryptocurrency exchange platform for real-time trading and monitoring.",
    techStack: ["Angular 9", "Material UI", "Socket.IO", "RxJs", "Canvasjs"]
  },
  {
    title: "Rupeso",
    type: "Admin & Web",
    description: "Non-custodial crypto wallet and swap platform with a comprehensive admin panel.",
    techStack: ["Gatsby", "React", "Lottie Animations", "Material UI"],
     links: [
      { label: "Web Design", url: "https://www.behance.net/gallery/106958089/Rupeso-Website-design" },
      { label: "Dashboard Design", url: "https://www.behance.net/gallery/106958089/Rupeso-Website-design" }
    ]
  },
  {
    title: "Carbo-X",
    type: "Platform",
    description: "A revolutionary platform aimed at building the carbon economy of the future.",
    techStack: ["ReactJS", "NextJs", "Tailwind"],
    link: "https://carbox-landing-page.vercel.app/"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Millipixels Excellence Award",
    description: "Excellence award for consistently surpassing goals and setting new standards for the year 2023-2024.",
    award: "Excellence Award"
  },
  {
    title: "Adani One Launch",
    description: "Successfully lead the alpha launch and created the 'Loyalty' system from scratch on NestJs.",
    award: "Leadership"
  },
  {
    title: "ADL Partner Catalyst Award",
    description: "Best performer of the month award in January 2023 at Adani Digital Lab.",
    award: "Performance"
  }
];
