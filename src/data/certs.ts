import type { CertMeta } from "@/types";

export const CERTS: CertMeta[] = [
  { id: "az-900", name: "AZ-900: Azure Fundamentals", level: "fundamentals", prerequisites: [] },
  { id: "az-104", name: "AZ-104: Azure Administrator", level: "associate", prerequisites: ["az-900"] },
  { id: "az-204", name: "AZ-204: Azure Developer Associate", level: "associate", prerequisites: ["az-900"] },
  { id: "az-305", name: "AZ-305: Azure Solutions Architect", level: "expert", prerequisites: ["az-104"] },
  { id: "ai-900", name: "AI-900: Azure AI Fundamentals", level: "fundamentals", prerequisites: [] },
  { id: "ai-102", name: "AI-102: Azure AI Engineer", level: "associate", prerequisites: ["ai-900"] },
  { id: "dp-203", name: "DP-203: Azure Data Engineer", level: "associate", prerequisites: [] },
  { id: "sc-900", name: "SC-900: Security Fundamentals", level: "fundamentals", prerequisites: [] },
];
