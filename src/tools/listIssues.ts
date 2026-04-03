import z from "zod";
import { getOctokit } from "../github/client.js";
import { formatToolError, logError } from "../logic/errors.js";
import { formatToolOutput } from "../logic/formatters.js";

export const listIssuesToolName = "list_issues";

export const listIssuesToolConfig = {
    title: "List Issues",
    description: "Fetch a list of issues from a GitHub repository",
    inputSchema: {
        owner: z.string().describe("Repository owner"),
        repo: z.string().describe("Repository name"),
        state: z
            .enum(["open", "closed", "all"])
            .default("open")
            .describe("Status of issues"),
    },
};

export async function listIssuesHandler({
    owner,
    repo,
    state,
}: {
    owner: string;
    repo: string;
    state: "open" | "closed" | "all";
}) {
    try {
        const octokit = getOctokit();
        const { data: issues } = await octokit.issues.listForRepo({
            owner,
            repo,
            state,
            per_page: 10,
        });

        const list = issues
            .filter((issue) => !issue.pull_request)
            .map((issue) => `#${issue.number}: ${issue.title}`)
            .join("\n");

        const output = { issues: list || "No issues found." };
        return formatToolOutput(output.issues, output);
    } catch (error) {
        logError(listIssuesToolName, error);
        return formatToolError(listIssuesToolName, error);
    }
}
