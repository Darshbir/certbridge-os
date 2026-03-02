/**
 * Initialize CertBridge Agents in Microsoft Foundry
 * 
 * Run once to register all 6 agents in your Azure AI Foundry project.
 * Agent IDs are saved to .foundry-agents.json for orchestrator use.
 * 
 * Usage:
 *   node scripts/init-agents.js
 */

import { initializeAllAgents } from "../src/lib/foundry-agents.js";
import { writeFileSync } from "fs";

async function main() {
  console.log("🚀 Initializing CertBridge agents in Microsoft Foundry...\n");

  try {
    const results = await initializeAllAgents();

    // Save agent IDs to file
    const agentMap = {};
    results.forEach((result) => {
      if (result.status === "success") {
        agentMap[result.agent] = result.id;
      }
    });

    writeFileSync(
      ".foundry-agents.json",
      JSON.stringify(agentMap, null, 2)
    );

    console.log("\n✅ Agent initialization complete!");
    console.log("📝 Agent IDs saved to .foundry-agents.json\n");

    const successCount = results.filter((r) => r.status === "success").length;
    const failCount = results.filter((r) => r.status === "failed").length;

    if (failCount > 0) {
      console.error(`⚠️  ${failCount} agents failed to initialize`);
      process.exit(1);
    } else {
      console.log(`🎉 All ${successCount} agents successfully registered!`);
    }
  } catch (error) {
    console.error("\n❌ Initialization failed:", error);
    console.error("\nTroubleshooting:");
    console.error("1. Check that AZURE_AI_PROJECT_CONNECTION_STRING is set in .env");
    console.error("2. Verify your Azure subscription has access to Azure AI Foundry");
    console.error("3. Ensure the model deployment name is correct");
    process.exit(1);
  }
}

main();
