import z from "zod";
import { getOctokit } from "../github/client.js";
import { formatToolError, logError } from "../logic/errors.js";
import { formatToolOutput } from "../logic/formatters.js";

export const addCommentToolName = "add_comment";

export const addCommentToolConfig = {
    title: "Add Comment",
    description: "Post a comment on a GitHub issue or pull request",
    inputSchema: {
        owner: z.string().describe("Repository owner"),
        repo: z.string().describe("Repository name"),
        issue_number: z.number().describe("Issue or PR number"),
        body: z.string().describe("The text of the comment"),
    },
};

export async function addCommentHandler({
    owner,
    repo,
    issue_number,
    body,
}: {
    owner: string;
    repo: string;
    issue_number: number;
    body: string;
}) {
    try {
        const octokit = getOctokit();
        await octokit.issues.createComment({
            owner,
            repo,
            issue_number,
            body,
        });

        const output = {
            status: "success",
            message: `Comment added to #${issue_number}`,
        };

        return formatToolOutput(output.message, output);
    } catch (error) {
        logError(addCommentToolName, error);
        return formatToolError(addCommentToolName, error);
    }
}
