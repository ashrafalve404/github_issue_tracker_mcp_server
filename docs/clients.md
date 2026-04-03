# Client Integration Guide

This server speaks the [Model Context Protocol](https://modelcontextprotocol.io) over HTTP. Any MCP-compatible client can connect to it.

---

## MCP Inspector (quickest way to test)

MCP Inspector is a browser-based tool for exploring and invoking MCP tools interactively.

```bash
npx @modelcontextprotocol/inspector
```

In the Inspector UI:

1. Set **Transport** to `Streamable HTTP`.
2. Set **URL** to `http://localhost:8080/mcp`.
3. Click **Connect**.
4. Browse the **Tools** tab — you should see all 5 tools.

---

## Cursor

Cursor supports MCP servers via its settings JSON.

1. Open Cursor settings (`Cmd+Shift+P` → "Open Settings JSON" or `~/.cursor/mcp.json`).
2. Add the server under `mcpServers`:

```json
{
  "mcpServers": {
    "github-issue-tracker": {
      "url": "http://localhost:8080/mcp"
    }
  }
}
```

3. Restart Cursor or reload the window.
4. Open Cursor chat and ask it to use tools like:
   > "List the open issues in owner/repo"

Cursor will automatically discover and invoke `list_issues`.

---

## Claude Desktop

Claude Desktop supports MCP tool servers via its config file.

### Config location

- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

### Config entry

```json
{
  "mcpServers": {
    "github-issue-tracker": {
      "url": "http://localhost:8080/mcp"
    }
  }
}
```

Restart Claude Desktop after editing. The tools will appear in the tool panel.

---

## ChatGPT / OpenAI (via plugin or custom GPT)

ChatGPT does not natively support MCP, but you can expose the server as an OpenAPI endpoint or via a proxy adapter. For most use cases, use Cursor or Claude Desktop instead.

---

## Available Tools

| Tool | Description |
|------|-------------|
| `list_issues` | List open/closed issues for a repo |
| `triage_issue` | Auto-label an issue as `bug` or `enhancement` |
| `weekly_digest` | Summarize last 7 days of issue activity |
| `release_notes` | Generate release notes from merged PRs |
| `add_comment` | Post a comment on an issue or PR |

---

## Verifying Connection

Once connected in any client, you can verify connectivity by invoking `list_issues` with a public repository:

```json
{
  "owner": "octocat",
  "repo": "Hello-World",
  "state": "open"
}
```

Expected: a numbered list of open issues.
