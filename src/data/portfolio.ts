export interface SocialLink {
  id: "linkedin" | "github" | "instagram";
  label: string;
  href: string;
}

export interface Portfolio {
  name: string;
  role: string;
  location: string;
  headline: readonly [string, string];
  introduction: string;
  availability: string;
  email: string;
  socialLinks: SocialLink[];
  cvPath: string;
}


export const portfolio: Portfolio = {
  name: "Rhoy",
  role: "Frontend & Mobile Engineer",
  location: "Lagos, Nigeria",
  headline: ["I turn ideas", "into experiences."],
  introduction:
    "I'm a software engineer focused on building thoughtful web and mobile experiences. I enjoy solving problems, exploring how things work under the hood, and turning ideas into products people can actually use.",
  availability:
    "Open to interesting engineering opportunities, collaborations, and conversations about building great products.",
  email: "roheemohmudashir@gmail.com",
  socialLinks: [
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/mudashir/" },
    { id: "github", label: "GitHub", href: "https://github.com/oluwabukola2610" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/the.roheemoh/" },
  ],
  cvPath: "/assets/MudashirCV.pdf",
};

export const featuredProject = {
  name: "Lily Finance",
  role: "Lead Frontend Developer",
  description:
    "Contributing to the development and maintenance of a fintech investment platform, building features that make financial products more accessible and easier to use.",
};

export const biography = [
  "I'm Rhoy, a software engineer based in Lagos, Nigeria, with over 3 years of experience building for the web and mobile. My journey started with WordPress and eCommerce before I moved into modern frontend development with React and Next.js, and later explored mobile development with React Native.",
  "I currently work in fintech, where I contribute to building and maintaining products that solve real-world problems. Along the way, I've worked across different product spaces, including real estate, marketplaces, logistics, and travel.",
  "I care about more than just making things work. I enjoy understanding why things work, making thoughtful technical decisions, and building solutions that are reliable, maintainable, and useful. I'm always looking to deepen my engineering skills and take on problems that challenge how I think.",
];

export const workingPrinciples = [
  {
    title: "Understand before building.",
    description:
      "I believe good engineering starts with understanding the problem, not immediately reaching for a solution.",
  },
  {
    title: "Keep things simple.",
    description:
      "I value clean, maintainable solutions over unnecessary complexity. Code should be easy to understand and evolve.",
  },
  {
    title: "Take ownership.",
    description:
      "I care about the entire process, from understanding requirements and implementation to testing, shipping, and maintaining what I build.",
  },
  {
    title: "Never stop learning.",
    description:
      "Technology keeps evolving, and so should I. I make room to explore, experiment, question assumptions, and improve.",
  },
];

export const beyondCode =
  "There's more to me than software. I enjoy storytelling and once wrote a short film screenplay, Agege Bread: Soft Heart, Hard Crust, inspired by everyday life in Lagos. I also run Outfit Diaries, an outfit content page where I explore personal style and creative expression. I enjoy finding ways to bring ideas to life, whether through code, stories, or other creative projects.";

export const stackGroups = [
  {
    title: "Mobile",
    tools: ["React Native", "Expo", "EAS Build", "EAS Update", "React Navigation"],
    color: "bg-[#ffcc75]",
  },
  { title: "Web", tools: ["React", "Next.js", "Tailwind CSS", "React Hook Form"], color: "bg-[#c5d8ff]" },
  { title: "Languages", tools: ["TypeScript", "JavaScript", "HTML", "CSS"], color: "bg-mint" },
  { title: "State & data", tools: ["Redux Toolkit", "Async Storage", "Axios", "Zustand"], color: "bg-[#ff99c0]" },
  { title: "Tools & more", tools: ["Figma", "Jest", "WordPress", "AWS Amplify"], color: "bg-[#e6d8ff]" },
] as const;

export const exploringTopics = [
  {
    title: "AI automation",
    description: "Exploring how AI can make everyday workflows more useful and less repetitive.",
    color: "bg-[#ff99c0]",
  },
  {
    title: "Cloud",
    description: "Getting closer to the infrastructure behind the products I build.",
    color: "bg-[#c5d8ff]",
  },
] as const;
