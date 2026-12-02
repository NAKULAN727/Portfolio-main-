export type TechItem = {
  name: string;
  icon: string;
  color?: string;
};

export type InternshipModule = {
  id: string;
  code: string;
  title: string;
  icon: string;
  description: string;
};

export type InternshipRecord = {
  id: string;
  fileCode: string;
  company: string;
  role: string;
  year: string;
  status: string;
  client: string;
  projectTitle: string;
  description: string;
  highlights: string;
  modules: InternshipModule[];
  frontend: TechItem[];
  backend: TechItem[];
  githubUrl?: string;
};

export const INTERNSHIPS: InternshipRecord[] = [
  {
    id: "zenisys-2026",
    fileCode: "FILE_01",
    company: "ZENISYS INFOTECH PVT LTD",
    role: "Software Development Intern",
    year: "2026",
    status: "Completed",
    client: "Maram Milk",
    projectTitle: "Full-stack CRM and ERP Platform",
    description:
      "Developed a full-stack CRM and ERP platform to streamline milk delivery operations, customer subscriptions, inventory management, delivery person tracking, route intelligence, empty bottle management, payment collection, and business reporting.",
    highlights:
      "Features included centralized operational monitoring, real-time synchronization between the web CRM and delivery management app, and interactive geofencing.",
    modules: [
      {
        id: "milk-delivery",
        code: "MOD_01",
        title: "Milk Delivery Operations",
        icon: "ph:truck-duotone",
        description:
          "Streamlines daily milk delivery operations within the unified CRM and ERP platform, supporting structured administrative oversight across day-to-day workflows.",
      },
      {
        id: "subscriptions",
        code: "MOD_02",
        title: "Customer Subscriptions",
        icon: "ph:users-three-duotone",
        description:
          "Manages customer subscriptions and recurring delivery records centrally within the platform for Maram Milk operations.",
      },
      {
        id: "inventory",
        code: "MOD_03",
        title: "Inventory Management",
        icon: "ph:package-duotone",
        description:
          "Tracks and organizes stock and operational inventory inside the ERP workspace to keep daily distribution aligned with demand.",
      },
      {
        id: "delivery-tracking",
        code: "MOD_04",
        title: "Delivery Person Tracking",
        icon: "ph:navigation-arrow-duotone",
        description:
          "Provides centralized visibility into delivery personnel activity and field operations connected to the delivery management app.",
      },
      {
        id: "route-intelligence",
        code: "MOD_05",
        title: "Route Intelligence",
        icon: "ph:path-duotone",
        description:
          "Supports route intelligence and structured delivery path planning to improve overall delivery efficiency across service areas.",
      },
      {
        id: "geofencing",
        code: "MOD_06",
        title: "Interactive Geofencing",
        icon: "ph:map-pin-area-duotone",
        description:
          "Delivers interactive geofencing capabilities to strengthen administrative control and geographic oversight across delivery zones.",
      },
      {
        id: "empty-bottles",
        code: "MOD_07",
        title: "Empty Bottle Management",
        icon: "ph:arrows-clockwise-duotone",
        description:
          "Handles tracking and operational accounting of empty bottle returns alongside ongoing milk delivery cycles.",
      },
      {
        id: "payments-reporting",
        code: "MOD_08",
        title: "Payment Collection & Reporting",
        icon: "ph:chart-line-up-duotone",
        description:
          "Streamlines payment collection workflows and structured business reporting for centralized administrative review.",
      },
      {
        id: "realtime-sync",
        code: "MOD_09",
        title: "Real-Time Web & App Sync",
        icon: "ph:cloud-check-duotone",
        description:
          "Synchronizes operational data in real time between the web CRM interface and the delivery management mobile application.",
      },
    ],
    frontend: [
      { name: "React", icon: "devicon:react" },
      { name: "HTML", icon: "devicon:html5" },
      { name: "Tailwind CSS", icon: "devicon:tailwindcss" },
    ],
    backend: [
      { name: "Node.js", icon: "devicon:nodejs" },
      { name: "Express.js", icon: "devicon:express", color: "#ffffff" },
      { name: "PostgreSQL", icon: "devicon:postgresql" },
      { name: "REST API", icon: "mdi:api", color: "#00f5d4" },
      { name: "Cloudinary", icon: "logos:cloudinary-icon" },
      { name: "Excel", icon: "vscode-icons:file-type-excel" },
    ],
    githubUrl: "https://github.com/CodeNeticZ2006/CRM_Maram_Milk",
  },
];
