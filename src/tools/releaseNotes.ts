import z from "zod";
import { getOctokit } from "../github/client.js";
import { formatToolError, logError } from "../logic/errors.js";
import { formatToolOutput } from "../logic/formatters.js";

export const releaseNotesToolName = "release_notes";

export const releaseNotesToolConfig = {
    title: "Release Notes Generator",
    description: "Generate markdown release notes from recently merged pull requests",
    inputSchema: {
        owner: z.string().describe("Repository owner"),
        repo: z.string().describe("Repository name"),
    },
};

export async function releaseNotesHandler({
    owner,
    repo,
}: {
    owner: string;
    repo: string;
}) {
    try {
        const octokit = getOctokit();
        const { data: prs } = await octokit.pulls.list({
            owner,
            repo,
            state: "closed",
            per_page: 10,
        });

        const notes = prs
            .filter((pr) => pr.merged_at)
            .map((pr) => `- ${pr.title} (#${pr.number}) by @${pr.user?.login}`)
            .join("\n");

        const output = {
            notes: notes || "No recent merged PRs found.",
        };

        return formatToolOutput(`## Proposed Release Notes\n${output.notes}`, output);
    } catch (error) {
        logError(releaseNotesToolName, error);
        return formatToolError(releaseNotesToolName, error);
    }
}
