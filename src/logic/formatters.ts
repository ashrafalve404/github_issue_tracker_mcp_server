type ToolStructuredContent = Record<string, unknown>;

export function formatToolOutput<T extends ToolStructuredContent>(
    text: string,
    structuredContent: T,
) {
    return {
        content: [{ type: "text" as const, text }],
        structuredContent,
    };
}
