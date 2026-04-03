type ErrorWithStatus = {
    status?: number;
    message?: string;
};

function getErrorStatus(error: unknown): number | null {
    if (!error || typeof error !== "object") {
        return null;
    }

    const candidate = error as ErrorWithStatus;
    if (typeof candidate.status === "number") {
        return candidate.status;
    }

    return null;
}

export function toSafeErrorMessage(error: unknown): string {
    const status = getErrorStatus(error);

    if (status === 401) {
        return "GitHub authentication failed. Check GITHUB_TOKEN.";
    }

    if (status === 403) {
        return "GitHub access denied. Verify token scopes and repository permissions.";
    }

    if (status === 404) {
        return "GitHub resource not found. Check owner, repo, and issue number.";
    }

    if (status === 422) {
        return "GitHub rejected the request due to validation constraints.";
    }

    if (status === 429) {
        return "GitHub rate limit exceeded. Try again shortly.";
    }

    return "Unexpected error while calling GitHub API.";
}

export function formatToolError(toolName: string, error: unknown) {
    const status = getErrorStatus(error) ?? 500;
    const message = toSafeErrorMessage(error);

    return {
        content: [{ type: "text" as const, text: `${toolName} failed: ${message}` }],
        structuredContent: {
            error: true,
            tool: toolName,
            status,
            message,
        },
    };
}

export function logError(context: string, error: unknown): void {
    console.error(`[${context}]`, error);
}
