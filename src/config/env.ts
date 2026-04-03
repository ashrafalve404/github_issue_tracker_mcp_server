import "dotenv/config";
import z from "zod";

const envSchema = z.object({
    GITHUB_TOKEN: z.string().min(1, "GITHUB_TOKEN is required"),
    PORT: z.coerce.number().int().positive().default(8080),
});

export type Env = z.infer<typeof envSchema>;

let cachedEnv: Env | null = null;

export function getEnv(): Env {
    if (cachedEnv) {
        return cachedEnv;
    }

    const parsed = envSchema.safeParse(process.env);

    if (!parsed.success) {
        const details = parsed.error.issues
            .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
            .join("; ");
        throw new Error(`Invalid environment configuration: ${details}`);
    }

    cachedEnv = parsed.data;
    return cachedEnv;
}
