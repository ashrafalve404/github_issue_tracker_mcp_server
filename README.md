# GitHub Issue Tracker MCP Server

A production-oriented Model Context Protocol (MCP) server built with TypeScript and Octokit. It exposes GitHub issue management tools over HTTP so AI clients such as Cursor, Claude-compatible MCP clients, and MCP Inspector can discover and invoke them.

## Architecture

The code follows the same layered architecture as your project diagram:

- **HTTP Layer**: Express app with `GET /health` and `POST /mcp`
- **MCP Layer**: Tool registration and MCP server composition
- **Logic Layer**: Shared formatting and error normalization
- **GitHub Layer**: Octokit client authenticated via `GITHUB_TOKEN`
- **Client Layer**: Cursor / Claude-compatible clients / MCP Inspector

Project structure:

```text
src/
  config/
    env.ts
  github/
    client.ts
  logic/
    errors.ts
    formatters.ts
  mcp/
    server.ts
    registerTools.ts
  tools/
    listIssues.ts
    triageIssue.ts
    weeklyDigest.ts
    releaseNotes.ts
    addComment.ts
  index.ts
```

## Implemented MCP Tools

- `list_issues` — list issues for a repository
- `triage_issue` — auto-label issue as `bug` or `enhancement`
- `weekly_digest` — summarize last 7 days of issue updates
- `release_notes` — generate release notes from recently merged PRs
- `add_comment` — add comment to issue or PR

## Requirements

- Node.js 20+
- A GitHub Personal Access Token with repository permissions

## Environment Setup

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Set values:

- `GITHUB_TOKEN` (required)
- `PORT` (optional, default `8080`)

## Local Development

Install dependencies:

```bash
npm install
```

Run in development mode:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Run compiled server:

```bash
npm start
```

## Endpoints

- Health: `http://localhost:8080/health`
- MCP transport: `http://localhost:8080/mcp`

## MCP Inspector

```bash
npx @anthropic-ai/mcp-inspector
```

Then connect Inspector to:

- `http://localhost:8080/mcp`

## Client Integration

See detailed setup instructions:

- [`docs/clients.md`](docs/clients.md)

## MCPize Deployment

See deployment guide:

- [`docs/deployment-mcpize.md`](docs/deployment-mcpize.md)

