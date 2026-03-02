/**
 * Model Context Protocol (MCP) Client Integration
 * 
 * Provides standardized connections to MCP servers:
 * - Microsoft Learn MCP: Official learning content retrieval
 * - Calendar MCP: Study session scheduling
 * - Notification MCP: Email reminders
 * 
 * @see https://modelcontextprotocol.io/
 * @see https://github.com/microsoft/learn-mcp-server
 */

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

/**
 * MCP Server Configuration
 */
interface MCPServerConfig {
  command: string;
  args?: string[];
  env?: Record<string, string | undefined>;
}

/**
 * MCP Learn Server Client
 * Connects to Microsoft Learn MCP server for content retrieval
 */
export class LearnMCPClient {
  private client: Client | null = null;
  private connected = false;

  async connect() {
    if (this.connected) return;

    try {
      const config: MCPServerConfig = {
        command: "npx",
        args: ["-y", "@microsoft/learn-mcp-server"],
        env: {
          // Add any required auth tokens
          ...process.env,
        },
      };

      const transport = new StdioClientTransport({
        command: config.command,
        args: config.args,
        env: config.env as any,
      });

      this.client = new Client({
        name: "certbridge-learn-client",
        version: "1.0.0",
      });

      await this.client.connect(transport);
      this.connected = true;
      console.log("✅ Connected to Microsoft Learn MCP server");
    } catch (error) {
      console.error("❌ Failed to connect to Learn MCP server:", error);
      throw error;
    }
  }

  /**
   * Search Microsoft Learn modules by query
   */
  async searchModules(options: {
    query: string;
    level?: "beginner" | "intermediate" | "advanced";
    limit?: number;
  }) {
    await this.connect();
    
    if (!this.client) {
      throw new Error("MCP client not initialized");
    }

    try {
      const result = await this.client.callTool({
        name: "search_modules",
        arguments: {
          query: options.query,
          level: options.level,
          limit: options.limit ?? 10,
        },
      });

      const content = result.content as any[];
      return content[0]?.text ? JSON.parse(content[0].text) : [];
    } catch (error) {
      console.error("MCP search_modules failed:", error);
      throw error;
    }
  }

  /**
   * Get learning path details by ID
   */
  async getLearningPath(pathId: string) {
    await this.connect();
    
    if (!this.client) {
      throw new Error("MCP client not initialized");
    }

    try {
      const result = await this.client.callTool({
        name: "get_learning_path",
        arguments: { pathId },
      });

      const content = result.content as any[];
      return content[0]?.text ? JSON.parse(content[0].text) : null;
    } catch (error) {
      console.error("MCP get_learning_path failed:", error);
      throw error;
    }
  }

  /**
   * Check certification prerequisites
   */
  async checkPrerequisites(certId: string) {
    await this.connect();
    
    if (!this.client) {
      throw new Error("MCP client not initialized");
    }

    try {
      const result = await this.client.callTool({
        name: "get_cert_prerequisites",
        arguments: { certId },
      });

      const content = result.content as any[];
      return content[0]?.text ? JSON.parse(content[0].text) : { prereqs: [] };
    } catch (error) {
      console.error("MCP get_cert_prerequisites failed:", error);
      throw error;
    }
  }

  async disconnect() {
    if (this.client && this.connected) {
      await this.client.close();
      this.connected = false;
    }
  }
}

/**
 * MCP Calendar Server Client
 * Schedules study sessions in user's calendar
 */
export class CalendarMCPClient {
  private client: Client | null = null;
  private connected = false;

  async connect() {
    if (this.connected) return;

    try {
      const config: MCPServerConfig = {
        command: "node",
        args: ["./mcp-servers/calendar/index.js"],
        env: process.env as Record<string, string>,
      };

      const transport = new StdioClientTransport({
        command: config.command,
        args: config.args,
        env: config.env as any,
      });

      this.client = new Client({
        name: "certbridge-calendar-client",
        version: "1.0.0",
      });

      await this.client.connect(transport);
      this.connected = true;
      console.log("✅ Connected to Calendar MCP server");
    } catch (error) {
      console.warn("⚠️ Calendar MCP server not available (optional):", error);
      // Calendar is optional, don't throw
    }
  }

  /**
   * Book a calendar event
   */
  async bookEvent(options: {
    title: string;
    startDate: string;
    endDate?: string;
    recurring?: boolean;
    frequency?: "daily" | "weekly";
    duration?: number; // minutes
  }) {
    await this.connect();
    
    if (!this.client || !this.connected) {
      console.warn("⚠️ Calendar booking skipped (server not connected)");
      return { success: false, message: "Calendar server unavailable" };
    }

    try {
      const result = await this.client.callTool({
        name: "create_event",
        arguments: options,
      });

      const content = result.content as any[];
      return { success: true, data: content[0]?.text };
    } catch (error) {
      console.error("MCP create_event failed:", error);
      return { success: false, message: String(error) };
    }
  }

  async disconnect() {
    if (this.client && this.connected) {
      await this.client.close();
      this.connected = false;
    }
  }
}

/**
 * MCP Notification Server Client
 * Sends email reminders to learners
 */
export class NotificationMCPClient {
  private client: Client | null = null;
  private connected = false;

  async connect() {
    if (this.connected) return;

    try {
      const config: MCPServerConfig = {
        command: "node",
        args: ["./mcp-servers/notification/index.js"],
        env: process.env as Record<string, string>,
      };

      const transport = new StdioClientTransport({
        command: config.command,
        args: config.args,
        env: config.env as any,
      });

      this.client = new Client({
        name: "certbridge-notification-client",
        version: "1.0.0",
      });

      await this.client.connect(transport);
      this.connected = true;
      console.log("✅ Connected to Notification MCP server");
    } catch (error) {
      console.warn("⚠️ Notification MCP server not available (optional):", error);
      // Notifications are optional
    }
  }

  /**
   * Send notification email
   */
  async sendEmail(options: {
    recipient: string;
    subject: string;
    body: string;
    scheduledAt?: string;
  }) {
    await this.connect();
    
    if (!this.client || !this.connected) {
      console.warn("⚠️ Notification skipped (server not connected)");
      return { success: false, message: "Notification server unavailable" };
    }

    try {
      const result = await this.client.callTool({
        name: "send_email",
        arguments: options,
      });

      const content = result.content as any[];
      return { success: true, data: content[0]?.text };
    } catch (error) {
      console.error("MCP send_email failed:", error);
      return { success: false, message: String(error) };
    }
  }

  async disconnect() {
    if (this.client && this.connected) {
      await this.client.close();
      this.connected = false;
    }
  }
}

/**
 * Singleton MCP clients
 */
let learnClient: LearnMCPClient | null = null;
let calendarClient: CalendarMCPClient | null = null;
let notificationClient: NotificationMCPClient | null = null;

export function getLearnMCP(): LearnMCPClient {
  if (!learnClient) {
    learnClient = new LearnMCPClient();
  }
  return learnClient;
}

export function getCalendarMCP(): CalendarMCPClient {
  if (!calendarClient) {
    calendarClient = new CalendarMCPClient();
  }
  return calendarClient;
}

export function getNotificationMCP(): NotificationMCPClient {
  if (!notificationClient) {
    notificationClient = new NotificationMCPClient();
  }
  return notificationClient;
}

/**
 * Cleanup all MCP connections
 */
export async function disconnectAllMCP() {
  await Promise.all([
    learnClient?.disconnect(),
    calendarClient?.disconnect(),
    notificationClient?.disconnect(),
  ]);
  
  learnClient = null;
  calendarClient = null;
  notificationClient = null;
}
