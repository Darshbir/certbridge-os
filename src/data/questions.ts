import type { QuizQuestion } from "@/types";

export const QUESTIONS: QuizQuestion[] = [
  {
    question:
      "Which Azure service provides fully managed, serverless, event-driven compute?",
    options: [
      "Azure App Service",
      "Azure Functions",
      "Azure Container Instances",
      "Azure Kubernetes Service",
    ],
    correctIndex: 1,
    explanation:
      "Azure Functions is serverless and event-driven — runs on demand without managing infrastructure.",
  },
  {
    question:
      "You need session data accessible in under 1ms. Which service is best?",
    options: [
      "Azure Blob Storage",
      "Azure Cosmos DB",
      "Azure Cache for Redis",
      "Azure Table Storage",
    ],
    correctIndex: 2,
    explanation:
      "Azure Cache for Redis provides in-memory storage with sub-millisecond latency, perfect for session caching.",
  },
  {
    question:
      "In Cosmos DB, which consistency level always reflects the latest committed write?",
    options: ["Eventual", "Consistent Prefix", "Session", "Strong"],
    correctIndex: 3,
    explanation:
      "Strong consistency guarantees all reads reflect the most recent write — at the cost of higher latency.",
  },
];
