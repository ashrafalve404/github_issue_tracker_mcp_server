import z from "zod";
import { getOctokit } from "../github/client.js";
import { formatToolError, logError } from "../logic/errors.js";
import { formatToolOutput } from "../logic/formatters.js";

export const triageIssueToolName = "triage_issue";

export const triageIssueToolConfig = {
    title: "Triage Issue",
    description: "Automatically label an issue as 'bug' or 'enhancement'",
    inputSchema: {
        owner: z.string().describe("Repository owner"),
        repo: z.string().describe("Repository name"),
        issue_number: z.number().describe("The issue number to triage"),
    },
};

export async function triageIssueHandler({
    owner,
    repo,
    issue_number,
}: {
    owner: string;
    repo: string;
    issue_number: number;
}) {
    try {
        const octokit = getOctokit();
        const { data: issue } = await octokit.issues.get({
            owner,
            repo,
            issue_number,
        });

        const label = (issue.title + (issue.body || ""))
            .toLowerCase()
            .includes("bug")
            ? "bug"
            : "enhancement";

        await octokit.issues.addLabels({
            owner,
            repo,
            issue_number,
            labels: [label],
        });

        const output = {
            message: `Issue #${issue_number} labeled as: ${label}`,
            label,
        };

        return formatToolOutput(output.message, output);
    } catch (error) {
        logError(triageIssueToolName, error);
        return formatToolError(triageIssueToolName, error);
    }
}
