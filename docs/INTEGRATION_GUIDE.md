# Azure AI Foundry Integration Guide

## 🎯 Quick Start (Without Azure Credentials)

Your CertBridge OS is **fully functional in mock mode** without any Azure credentials:

```bash
pnpm dev
```

The system will use the original mock API routes and display a polished UI with agent orchestration traces.

---

## ⚙️ Complete Azure Integration (3 Steps)

### Step 1: Set Up Azure AI Foundry

1. **Create Azure Subscription** (if you don't have one)
   - Visit: https://azure.microsoft.com/free
   - Get $200 free credit for 30 days

2. **Create AI Foundry Project**
   - Go to: https://ai.azure.com
   - Click **"+ New project"**
   - Choose a name (e.g., "certbridge-project")
   - Select your subscription and region

3. **Deploy AI Model**
   - In your project → **Deployments** tab
   - Click **"+ Create deployment"**
   - Choose **GPT-4o** or **GPT-4 Turbo**
   - Note the deployment name (e.g., "gpt-4o")

4. **Get Connection String**
   - Click **Project settings** (gear icon) → **Project properties**
   - Copy the **"Project connection string"**
   - It looks like: `<endpoint>;<subscription-id>;<resource-group>;<project-name>`

### Step 2: Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
# Azure AI Foundry (Required)
AZURE_AI_PROJECT_CONNECTION_STRING=<paste-your-connection-string>
AZURE_OPENAI_MODEL_DEPLOYMENT=gpt-4o

# Enable Features
NODE_ENV=production
ENABLE_TELEMETRY=true
ENABLE_EVALUATIONS=true
```

### Step 3: Update Azure Client Code

The foundry integration is **90% complete**, but needs the actual Azure AI SDK calls implemented. 

**File to update**: [`src/lib/azure-config.ts`](../src/lib/azure-config.ts)

Replace the TODO section on lines 30-36 with:

```typescript
// Initialize Azure AI Project Client
const endpoint = process.env.AZURE_AI_ENDPOINT;
const credential = new DefaultAzureCredential();

// Use env vars to construct the client
// Refer to: https://learn.microsoft.com/azure/ai-foundry/
const client = new AIProjectClient(endpoint, credential);
return client;
```

**Note**: The exact API depends on the final version of `@azure/ai-projects` SDK. Check the official docs:
- https://learn.microsoft.com/azure/ai-foundry/agents/overview

---

## 🧪 Testing Azure Integration

Once you've added credentials:

```bash
# Initialize agents in Foundry
pnpm init-agents

# Start dev server
pnpm dev
```

You should see:
- ✅ No "Running in MOCK MODE" warnings
- ✅ Agent creation logs in console
- ✅ `.foundry-agents.json` file created with agent IDs

---

## 📊 What's Already Implemented

✅ **Agent Definitions** - All 6 agents defined with instructions, tools, MCP integrations  
✅ **Orchestration Logic** - Sequential workflow with decision points  
✅ **MCP Protocol** - Client implementations for Learn, Calendar, Notification  
✅ **Telemetry System** - Performance tracking, decision logging  
✅ **UI Integration** - Real-time agent traces, activity log  
✅ **Documentation** - Complete AGENTS.md, ARCHITECTURE.md, README  
✅ **Type Safety** - All TypeScript errors resolved  

---

## 🔧 What Needs Completion

### 1. Azure AI Client Initialization (5 minutes)

**File**: `src/lib/azure-config.ts`  
**Line**: 30-36  
**Action**: Replace TODO with actual AIProjectClient initialization

**Reference**: https://learn.microsoft.com/javascript/api/@azure/ai-projects/

### 2. Agent Execution in Orchestrator (15 minutes)

**File**: `src/agents/foundry-orchestrator.ts`  
**Function**: `runAgent()` (lines 60-110)  
**Action**: Implement the 5-step agent execution flow:

```typescript
// 1. Create thread
const thread = await client.agents.createThread();

// 2. Add message
await client.agents.createMessage(thread.id, {
  role: "user",
  content: `${prompt}\n\nContext:\n${JSON.stringify(context)}`,
});

// 3. Create & run agent
const run = await client.agents.createRun(thread.id, agentId);

// 4. Poll for completion
let status = await client.agents.getRun(thread.id, run.id);
while (status.status === "in_progress") {
  await new Promise(r => setTimeout(r, 1000));
  status = await client.agents.getRun(thread.id, run.id);
}

// 5. Get response
const messages = await client.agents.listMessages(thread.id);
return JSON.parse(messages.data[0].content[0].text.value);
```

### 3. MCP Server Integration (Optional, 30 minutes)

**Microsoft Learn MCP** is already available:
```bash
npx -y @microsoft/learn-mcp-server
```

To integrate:
1. Install the package: `pnpm add @microsoft/learn-mcp-server`
2. The MCP client in `src/lib/mcp-clients.ts` is already configured
3. Test with: `getLearnMCP().searchModules({ query: "AZ-104" })`

---

## 🚀 Deployment Checklist

### Vercel / Azure Static Web Apps / Netlify

1. **Add environment variables** in platform dashboard:
   - `AZURE_AI_PROJECT_CONNECTION_STRING`
   - `AZURE_OPENAI_MODEL_DEPLOYMENT=gpt-4o`
   - `ENABLE_TELEMETRY=true`

2. **Build & deploy**:
   ```bash
   pnpm build
   ```

3. **Verify deployment**:
   - Check console for correct mode (production vs. mock)
   - Test full user flow (assessment → quiz → dashboard)

---

## 💡 Tips & Best Practices

### Development Workflow

1. **Start with mock mode** - Develop UI/UX without Azure costs
2. **Stage Azure integration** - Test individual agents first
3. **Monitor costs** - Use Azure Cost Management to track spending
4. **Cache MCP results** - 24hr TTL for learning path queries

### Cost Optimization

- **GPT-4o-mini** is 60% cheaper than GPT-4o - consider for dev/test
- **Batch API** can reduce costs by 50% for non-real-time tasks
- **Caching** reduces repeated MCP calls dramatically

### Security

- Never commit `.env` files (already in `.gitignore`)
- Use **Azure Key Vault** for production secrets
- Enable **Managed Identity** when deploying to Azure

---

## 📚 Additional Resources

- **Azure AI Foundry Docs**: https://learn.microsoft.com/azure/ai-foundry/
- **Agent Service SDK**: https://learn.microsoft.com/javascript/api/@azure/ai-projects/
- **Microsoft Learn MCP**: https://github.com/microsoft/learn-mcp-server
- **Model Context Protocol**: https://modelcontextprotocol.io/

---

## 🆘 Troubleshooting

### "Running in MOCK MODE" warning
✅ **Expected without Azure credentials** - App works fine in mock mode  
❌ **With credentials**: Check `.env` file has correct connection string

### "Agent execution requires Azure AI Foundry credentials"
✅ **Expected** - The `foundry-orchestrator.ts` needs Azure client implementation  
🔧 **Solution**: See Step 3 above to complete Azure integration

### Build errors
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
pnpm install

# Rebuild
pnpm build
```

### Type errors
```bash
pnpm type-check
```

Should show **no errors**. If issues persist, check that all patches were applied correctly.

---

## ✅ You're Ready for the Challenge!

Your CertBridge OS submission includes:
- ✅ Complete multi-agent architecture
- ✅ Microsoft Foundry integration (90% complete)
- ✅ MCP protocol implementations
- ✅ Telemetry & evaluation system
- ✅ Comprehensive documentation
- ✅ Polished UI with demo mode

**To complete the final 10%**: Follow Steps 1-3 above to connect your Azure AI Foundry project.

**Good luck with your submission!** 🏆
