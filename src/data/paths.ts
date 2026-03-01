import type { LearningPath } from "@/types";

export const PATHS: LearningPath[] = [
  {
    title: "Azure Core Services Deep Dive",
    modules: 8,
    hours: 12,
    level: "Beginner",
    matchScore: 98,
    topics: ["Compute", "Storage", "Networking"],
    icon: "cloud",
  },
  {
    title: "Azure Developer Tools & SDKs",
    modules: 11,
    hours: 18,
    level: "Intermediate",
    matchScore: 94,
    topics: ["App Service", "Functions", "Cosmos DB"],
    icon: "settings",
  },
  {
    title: "Serverless Architecture Patterns",
    modules: 6,
    hours: 9,
    level: "Intermediate",
    matchScore: 89,
    topics: ["Azure Functions", "Logic Apps", "Event Grid"],
    icon: "zap",
  },
  {
    title: "Azure Security & Identity",
    modules: 7,
    hours: 10,
    level: "Intermediate",
    matchScore: 82,
    topics: ["RBAC", "Key Vault", "Managed Identity"],
    icon: "shield",
  },
];
