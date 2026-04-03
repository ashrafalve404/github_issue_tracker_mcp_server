# Deploying on MCPize

[MCPize](https://mcpize.dev) is a managed platform for hosting and publishing MCP servers. This guide covers deploying this server on MCPize.

---

## Prerequisites

- MCPize account (sign up at [mcpize.dev](https://mcpize.dev))
- MCPize CLI installed: `npm install -g mcpize`
- `GITHUB_TOKEN` ready

---

## Project Configuration

The `mcpize.yaml` in the project root configures the deployment:

```yaml
version: 1
runtime: typescript
entry: src/index.ts

build:
  install: npm ci
  command: npm run build

startCommand:
  type: http
  command: node dist/index.js

configSchema:
  source: code
```

MCPize reads this file to understand how to build and run the server.

---

## Deploy Steps

### 1. Log in to MCPize

```bash
mcpize login
```

### 2. Set secrets

Set your GitHub token as a secret (never commit it):

```bash
mcpize secrets set GITHUB_TOKEN ghp_your_token_here
```

### 3. Deploy

From the project root:

```bash
mcpize deploy
```

MCPize will:
1. Build the TypeScript source.
2. Package and upload the artifact.
3. Start the server with `node dist/index.js`.
4. Assign a public HTTPS URL.

### 4. Get your server URL

```bash
mcpize status
```

Your MCP endpoint will be at: `https://<your-app>.mcpize.dev/mcp`

---

## Monitoring

**View logs:**

```bash
mcpize logs --tail
```

**Check deployment status:**

```bash
mcpize status
```

---

## MCPize Playground

Once deployed, MCPize provides a built-in playground to test tools interactively:

1. Go to your project dashboard on [mcpize.dev](https://mcpize.dev).
2. Open the **Playground** tab.
3. Select a tool (e.g., `list_issues`), fill in parameters, and run it.

---

## Publishing (Optional)

To make your MCP server discoverable in the MCPize marketplace:

```bash
mcpize publish
```

Fill in the prompted metadata (name, description, categories). Published servers can be connected by other users without running them locally.

---

## Monetization (Optional)

MCPize supports usage-based monetization. After publishing:

1. Open **Monetize** in your project dashboard.
2. Configure a pricing tier (per-call or subscription).
3. MCPize handles billing and key distribution automatically.

---

## Environment Variables Summary

| Variable | Required | Description |
|----------|----------|-------------|
| `GITHUB_TOKEN` | ✅ Yes | GitHub PAT with `repo` or `public_repo` scope |
| `PORT` | ❌ No | HTTP port (MCPize sets this automatically) |

---

## Health Check

MCPize (and Docker) use the `/health` endpoint:

```
GET /health → 200 { "status": "healthy" }
```

The Dockerfile already includes a health check pointing to this route.
