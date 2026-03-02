# 🔑 API Keys & Credentials Quick Reference

## Required for Full Azure Integration

### 1. Azure AI Foundry Connection String

**Where to get it:**
1. Visit: https://ai.azure.com
2. Sign in with your Microsoft account
3. Create a new project (or select existing)
4. Click **Project settings** (⚙️ gear icon)
5. Go to **Project properties** tab
6. Copy **"Project connection string"**

**Format:**
```
<endpoint>;<subscription-id>;<resource-group>;<project-name>
```

**Add to `.env`:**
```env
AZURE_AI_PROJECT_CONNECTION_STRING=paste-here
```

---

### 2. Model Deployment Name

**Where to get it:**
1. In your AI Foundry project → **Deployments** tab
2. Click **"+ Create deployment"**
3. Select **GPT-4o** or **GPT-4 Turbo**
4. Give it a name (e.g., "gpt-4o")
5. Note the deployment name

**Add to `.env`:**
```env
AZURE_OPENAI_MODEL_DEPLOYMENT=gpt-4o
```

---

## Optional (for MCP Server Integrations)

### 3. Microsoft Learn MCP Server

**Status:** ✅ Public, no authentication required

**Package:** `@microsoft/learn-mcp-server`

**Already configured in:** `src/lib/mcp-clients.ts`

---

### 4. Calendar MCP Server (Custom)

**Status:** 📝 Placeholder implementation

To implement:
1. Create a Node.js MCP server for calendar operations
2. Deploy to a server or run locally
3. Add URL to `.env`:

```env
MCP_CALENDAR_SERVER_URL=http://localhost:3002
```

---

### 5. Notification MCP Server (Custom)

**Status:** 📝 Placeholder implementation

To implement:
1. Create a Node.js MCP server for email notifications
2. Configure SMTP credentials
3. Add URL to `.env`:

```env
MCP_NOTIFICATION_SERVER_URL=http://localhost:3003
```

---

## Cost Estimates

### Azure AI Foundry Free Tier
- **$200 credit** for 30 days
- **GPT-4o pricing:** ~$2.50 per 1M input tokens
- **Expected usage for demo:** $5-10 total

### Students & Startups
- **Azure for Students:** $100 credit, no credit card
- **Microsoft for Startups:** Up to $150k credits
- **GitHub Campus Program:** Additional benefits

**Sign up:**
- Students: https://azure.microsoft.com/free/students/
- Startups: https://www.microsoft.com/startups

---

## ⚡ Quick Setup

### Minimal (Mock Mode - No Credentials)

```bash
# Just run the app - no setup needed!
pnpm dev
```

App works perfectly with mock implementations. ✅

---

### Full Azure Integration (5 minutes)

```bash
# 1. Copy environment template
cp .env.example .env

# 2. Edit .env and add:
#    AZURE_AI_PROJECT_CONNECTION_STRING=<from-step-1-above>
#    AZURE_OPENAI_MODEL_DEPLOYMENT=gpt-4o

# 3. Run the app
pnpm dev
```

**Note:** The Azure SDK calls need to be implemented in:
- `src/lib/azure-config.ts`
- `src/agents/foundry-orchestrator.ts`

See [`docs/INTEGRATION_GUIDE.md`](INTEGRATION_GUIDE.md) for details.

---

## 🔒 Security Best Practices

### ✅ DO:
- Use `.env` files for secrets (already in `.gitignore`)
- Use Azure Key Vault for production
- Enable Managed Identity when deploying to Azure
- Rotate keys regularly
- Use least-privilege access

### ❌ DON'T:
- Commit `.env` files to Git
- Share connection strings publicly
- Use production credentials in development
- Hardcode API keys in source code

---

## 🆘 Troubleshooting

### "Running in MOCK MODE" warning
- ✅ **Expected** if no Azure credentials provided
- ✅ **App works fine** - uses mock API routes
- To fix: Add `AZURE_AI_PROJECT_CONNECTION_STRING` to `.env`

### "Failed to initialize Azure AI client"
- Check connection string format
- Verify project exists in https://ai.azure.com
- Ensure subscription is active
- Try: `az login` to authenticate Azure CLI

### Build errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
pnpm install
pnpm build
```

---

## 📚 Additional Resources

- **Azure AI Foundry Portal:** https://ai.azure.com
- **Get Azure Free Account:** https://azure.microsoft.com/free
- **Foundry Docs:** https://learn.microsoft.com/azure/ai-foundry/
- **Cost Calculator:** https://azure.microsoft.com/pricing/calculator/

---

## ✅ Checklist

Before running with Azure credentials:

- [ ] Created Azure subscription
- [ ] Created AI Foundry project
- [ ] Deployed GPT-4o model
- [ ] Copied connection string
- [ ] Created `.env` file
- [ ] Added `AZURE_AI_PROJECT_CONNECTION_STRING`
- [ ] Added `AZURE_OPENAI_MODEL_DEPLOYMENT`
- [ ] Tested with `pnpm dev`

---

**Your app is ready to run even without these credentials!**  
The mock mode provides a complete, demoable experience. 🎉
