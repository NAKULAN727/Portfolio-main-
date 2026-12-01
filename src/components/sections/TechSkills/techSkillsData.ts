export type CategoryId =
  | "Languages"
  | "Frameworks"
  | "Databases"
  | "Tools"
  | "Concepts";

export type SkillItem = {
  name: string;
  icon: string;
  note?: string;
  description: string;
};

export type SkillCategory = {
  id: CategoryId;
  label: string;
  accent: string;
  glowRgba: string;
  folderCode: string;
  skills: SkillItem[];
};

export const FORCE_WHITE_ICONS = new Set([
  "simple-icons:github",
  "devicon:express",
  "devicon:nextjs",
  "simple-icons:vercel",
]);

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "Languages",
    label: "Languages",
    accent: "#8B5CF6",
    glowRgba: "rgba(139, 92, 246, 0.28)",
    folderCode: "DIR_01",
    skills: [
      { name: "C", icon: "devicon:c", description: "Low-level structures and system ops." },
      { name: "C++", icon: "devicon:cplusplus", note: "Basics", description: "OOP and fast algorithmic solving." },
      { name: "JavaScript", icon: "devicon:javascript", description: "Dynamic high-level web scripting." },
      { name: "Java", icon: "devicon:java", description: "Enterprise backend and logic." },
      { name: "HTML", icon: "devicon:html5", description: "Semantic web page structure." },
      { name: "CSS", icon: "devicon:css3", description: "Modern responsive web styling." },
      { name: "PHP", icon: "devicon:php", note: "Basics", description: "Server-side scripting legacy." },
      { name: "jQuery", icon: "devicon:jquery", note: "Basics", description: "DOM manipulation and Ajax interactions." },
      { name: "Python", icon: "devicon:python", note: "Basics", description: "Data parsing & automation scripts." },
    ],
  },
  {
    id: "Frameworks",
    label: "Frameworks",
    accent: "#00D6B8",
    glowRgba: "rgba(0, 214, 184, 0.28)",
    folderCode: "DIR_02",
    skills: [
      { name: "Spring Boot", icon: "devicon:spring", description: "Robust enterprise REST APIs." },
      { name: "Node.js", icon: "devicon:nodejs", description: "Scalable backend JavaScript engine." },
      { name: "Express", icon: "devicon:express", description: "Fast, unopinionated server routing." },
      { name: "React.js", icon: "devicon:react", description: "Interactive component-based UIs." },
      { name: "Next.js", icon: "devicon:nextjs", description: "Server-rendered optimized React apps." },
      { name: "Ajax", icon: "simple-icons:jquery", description: "Asynchronous client-server fetches." },
      { name: "Tailwind", icon: "devicon:tailwindcss", description: "Utility-first design systems." },
    ],
  },
  {
    id: "Databases",
    label: "Databases",
    accent: "#10B981",
    glowRgba: "rgba(16, 185, 129, 0.28)",
    folderCode: "DIR_03",
    skills: [
      { name: "SQL", icon: "devicon:mysql", description: "Relational table management & queries." },
      { name: "MongoDB", icon: "devicon:mongodb", description: "NoSQL JSON document store models." },
      { name: "Redis", icon: "devicon:redis", description: "In-memory caching and messaging." },
    ],
  },
  {
    id: "Tools",
    label: "Tools",
    accent: "#EC4899",
    glowRgba: "rgba(236, 72, 153, 0.28)",
    folderCode: "DIR_04",
    skills: [
      { name: "Git", icon: "devicon:git", description: "Distributed version control system." },
      { name: "GitHub", icon: "simple-icons:github", description: "Cloud collaboration and CI/CD pipelines." },
      { name: "Postman", icon: "devicon:postman", description: "API testing and endpoint design." },
      { name: "Vercel", icon: "simple-icons:vercel", description: "Edge deployments and hosting operations." },
      { name: "MetaMask", icon: "logos:metamask-icon", description: "Web3 wallet and dapp integration." },
    ],
  },
  {
    id: "Concepts",
    label: "Concepts",
    accent: "#8B5CF6",
    glowRgba: "rgba(139, 92, 246, 0.28)",
    folderCode: "DIR_05",
    skills: [
      { name: "DSA", icon: "ph:tree-structure-bold", note: "Basics", description: "Optimal algorithm solving strategies." },
      { name: "OOP", icon: "ph:cube-bold", note: "Basics", description: "Object-oriented systemic models." },
      { name: "NoSQL", icon: "ph:database-bold", note: "Basics", description: "Complex relational querying capabilities." },
    ],
  },
];
