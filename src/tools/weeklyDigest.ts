import z from "zod";
import { getOctokit } from "../github/client.js";
import { formatToolError, logError } from "../logic/errors.js";
import { formatToolOutput } from "../logic/formatters.js";

export const weeklyDigestToolName = "weekly_digest";

export const weeklyDigestToolConfig = {
    title: "Weekly Digest",
    description: "Get a summary of repository activity from the last 7 days",
    inputSchema: {
        owner: z.string().describe("Repository owner"),
        repo: z.string().describe("Repository name"),
    },
};

export async function weeklyDigestHandler({
    owner,
    repo,
}: {
    owner: string;
    repo: string;
}) {
    try {
        const octokit = getOctokit();
        const sevenDaysAgo = new Date(
            Date.now() - 7 * 24 * 60 * 60 * 1000,
        ).toISOString();

        const { data: issues } = await octokit.issues.listForRepo({
            owner,
            repo,
            state: "all",
            since: sevenDaysAgo,
        });

        const output = {
            count: issues.length,
            summary: `Last 7 days: ${issues.length} updates in ${owner}/${repo}.`,
        };

        return formatToolOutput(output.summary, output);
    } catch (error) {
        logError(weeklyDigestToolName, error);
        return formatToolError(weeklyDigestToolName, error);
    }
}
