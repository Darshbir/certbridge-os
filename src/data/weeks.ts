import type { StudyWeek } from "@/types";

export const WEEKS: StudyWeek[] = [
  {
    title: "Foundations Sprint",
    hours: 10,
    milestone: "Core concepts solid",
    sessions: [
      "Azure Portal & CLI Basics",
      "Core Compute Services",
      "Storage Fundamentals",
    ],
  },
  {
    title: "Developer Deep Dive",
    hours: 12,
    milestone: "Build first integration",
    sessions: [
      "Azure App Service Mastery",
      "Azure Functions & Triggers",
      "Cosmos DB Integration",
    ],
  },
  {
    title: "Patterns & Architecture",
    hours: 10,
    milestone: "Architecture fluency",
    sessions: [
      "Messaging & Events",
      "Caching & CDN",
      "API Management",
    ],
  },
  {
    title: "Security & Exam Prep",
    hours: 14,
    milestone: "Exam ready — target 85%+",
    sessions: [
      "Auth & Authorization",
      "Security Best Practices",
      "Mock Exam × 3",
    ],
  },
];
