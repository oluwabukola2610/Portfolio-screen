export interface Project {
  id: string;
  name: string;
  category: "Mobile app" | "Web platform" | "Website";
  description: string;
  tags: string[];
  highlights: string[];
  liveUrl?: string;
  image: string;
  imageAlt: string;
}

export const projects: Project[] = [
  {
    id: "lily",
    name: "Lily Finance",
    category: "Mobile app",
    description: "An investment and savings app I help build and maintain as Lead Frontend Developer.",
    tags: ["React Native", "Expo", "TypeScript", "Redux Toolkit"],
    highlights: [
      "Secure authentication and biometric sign-in.",
      "Investment tracking, savings goals, and portfolio management.",
      "iOS and Android releases, OTA updates, and store-update prompts.",
    ],
    liveUrl: "https://www.lily.com.ng/",
    image: "/images/projects/lily.png",
    imageAlt: "Lily Finance website showing its investment app and portfolio overview",
  },
  {
    id: "jemras",
    name: "Jemras Homes",
    category: "Website",
    description: "A real estate website showcasing properties, their locations, and availability.",
    tags: [],
    highlights: ["Featured property listings.", "Location and availability details.", "Property detail pages."],
    image: "/images/projects/jemras.png",
    imageAlt: "Jemras Homes website featuring the Treasure Mall property in Lagos",
  },
  {
    id: "fenomeno",
    name: "Fenómeno",
    category: "Website",
    description: "A fashion storefront presenting the UNO collection and guiding visitors into the store.",
    tags: [],
    highlights: ["Collection-focused storefront.", "Store, account, and wishlist navigation.", "Product search and shopping cart access."],
    image: "/images/projects/fenomeno.png",
    imageAlt: "Fenómeno fashion storefront introducing the UNO collection",
  },
  {
    id: "swiftvia",
    name: "Swiftvia",
    category: "Website",
    description: "A logistics and delivery website built to explain services clearly and help visitors take the next step.",
    tags: ["React", "Next.js", "Tailwind CSS", "React Hook Form"],
    highlights: ["Interactive service showcases.", "Tracking demonstrations and business solutions.", "Responsive layouts with thoughtful motion."],
    liveUrl: "https://swiftvia.com/",
    image: "/images/projects/swiftvia.png",
    imageAlt: "Swiftvia logistics website showing delivery services and dispatch options",
  },
];
