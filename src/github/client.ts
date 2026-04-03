import { Octokit } from "@octokit/rest";
import { getEnv } from "../config/env.js";

let octokit: Octokit | null = null;

export function getOctokit(): Octokit {
    if (octokit) {
        return octokit;
    }

    const { GITHUB_TOKEN } = getEnv();
    octokit = new Octokit({
        auth: GITHUB_TOKEN,
    });

    return octokit;
}
