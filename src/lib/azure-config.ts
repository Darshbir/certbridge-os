/**
 * Azure AI Foundry Configuration
 * 
 * Initializes Azure AI Project client for agent orchestration.
 * Supports both connection string and individual credential methods.
 */

import { AIProjectClient } from "@azure/ai-projects";
import { DefaultAzureCredential } from "@azure/identity";

// Type definitions for Azure AI client (adjust based on actual SDK)
export interface AzureAgentClient {
  createAgent: (config: { model: string; name: string; instructions: string }) => Promise<{ id: string }>;
  createThread: () => Promise<{ id: string }>;
  createMessage: (threadId: string, message: { role: string; content: string }) => Promise<void>;
  createRun: (threadId: string, agentId: string) => Promise<{ id: string }>;
  getRun: (threadId: string, runId: string) => Promise<{ status: string }>;
  listMessages: (threadId: string) => Promise<{ data: Array<{ role: string; content: Array<{ text?: { value: string } }> }> }>;
}

// Check if we're running in mock mode (development without Azure credentials)
const isMockMode = process.env.NODE_ENV === "development" && !process.env.AZURE_AI_PROJECT_CONNECTION_STRING;

/**
 * Initialize Azure AI Project Client
 * Uses connection string if available, otherwise falls back to individual settings
 */
export function getAzureAIClient(): any | null {
  if (isMockMode) {
    console.warn("⚠️  Running in MOCK MODE - Azure AI Foundry disabled. Set AZURE_AI_PROJECT_CONNECTION_STRING to enable.");
    return null;
  }

  try {
    // TODO: Initialize real Azure AI Project Client
    // When Azure credentials are available, initialize the client:
    // const client = new AIProjectClient(...);
    // return client;
    
    console.warn("⚠️  Azure client initialization pending. Using mock mode.");
    return null;
  } catch (error) {
    console.error("Failed to initialize Azure AI client:", error);
    throw error;
  }
}

/**
 * Azure Configuration
 */
export const azureConfig = {
  modelDeployment: process.env.AZURE_OPENAI_MODEL_DEPLOYMENT || "gpt-4o",
  enableTelemetry: process.env.ENABLE_TELEMETRY === "true",
  enableEvaluations: process.env.ENABLE_EVALUATIONS === "true",
  isMockMode,
} as const;

/**
 * Shared Azure AI client instance
 */
let clientInstance: any | null = null;

export function getAzureClient(): any | null {
  if (!clientInstance && !isMockMode) {
    clientInstance = getAzureAIClient();
  }
  return clientInstance;
}
