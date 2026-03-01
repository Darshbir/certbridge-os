export const DOMAINS = [
  "Azure Compute",
  "Azure Storage",
  "Networking",
  "Security",
  "Databases",
  "Serverless",
  "DevOps",
  "AI/ML",
] as const;

export type Domain = (typeof DOMAINS)[number];
