export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
  url: string;
  current?: boolean;
}

export const experiences: Experience[] = [
  {
    id: "lily-finance",
    company: "Lily Finance",
    position: "Lead Frontend Developer",
    location: "Lagos, Nigeria",
    description: "Building and maintaining the mobile side of a live investment platform.",
    highlights: ["Own iOS and Android releases from development to the stores.", "Build investment, savings, and update experiences in React Native."],
    technologies: ["React Native", "Expo", "TypeScript", "EAS"],
    url: "https://www.lily.com.ng/",
    current: true,
  },
  {
    id: "consonas",
    company: "Consonas",
    position: "Lead Frontend Developer",
    location: "London, England · Remote",
    description: "Developed responsive web applications and interactive experiences for clients across industries.",
    highlights: [
      "Built a component library shared across multiple products.",
      "Led a migration from a legacy codebase to Next.js.",
      "Worked with design and product teams on intuitive user experiences.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native", "Jest"],
    url: "https://cosonas.com/",
  },
  {
    id: "loger",
    company: "Loger Limited",
    position: "Frontend Developer",
    location: "Lagos, Nigeria · Remote",
    description: "Built and maintained SaaS applications with a focus on performance, accessibility, and responsive design.",
    highlights: [
      "Implemented responsive interfaces across browsers and devices.",
      "Improved application speed and usability.",
      "Collaborated with backend developers and designers.",
    ],
    technologies: ["React", "JavaScript", "Next.js", "Figma"],
    url: "https://loger.africa/",
  },
  {
    id: "swiftvia",
    company: "Swiftvia Tech",
    position: "Frontend Web Developer",
    location: "Lagos, Nigeria · Remote",
    description: "Developed and maintained web applications with a focus on performance and user experience.",
    highlights: ["Implemented responsive layouts.", "Worked with designers to create clear, engaging interfaces."],
    technologies: ["HTML", "CSS", "JavaScript", "jQuery", "React"],
    url: "https://swiftvia.com/",
  },
];
