import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import {
    addCommentHandler,
    addCommentToolConfig,
    addCommentToolName,
} from "../tools/addComment.js";
import {
    listIssuesHandler,
    listIssuesToolConfig,
    listIssuesToolName,
} from "../tools/listIssues.js";
import {
    releaseNotesHandler,
    releaseNotesToolConfig,
    releaseNotesToolName,
} from "../tools/releaseNotes.js";
import {
    triageIssueHandler,
    triageIssueToolConfig,
    triageIssueToolName,
} from "../tools/triageIssue.js";
import {
    weeklyDigestHandler,
    weeklyDigestToolConfig,
    weeklyDigestToolName,
} from "../tools/weeklyDigest.js";

export function registerTools(server: McpServer): void {
    server.registerTool(listIssuesToolName, listIssuesToolConfig, listIssuesHandler);
    server.registerTool(triageIssueToolName, triageIssueToolConfig, triageIssueHandler);
    server.registerTool(
        weeklyDigestToolName,
        weeklyDigestToolConfig,
        weeklyDigestHandler,
    );
    server.registerTool(
        releaseNotesToolName,
        releaseNotesToolConfig,
        releaseNotesHandler,
    );
    server.registerTool(addCommentToolName, addCommentToolConfig, addCommentHandler);
}
