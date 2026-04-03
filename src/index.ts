import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import chalk from "chalk";
import express, { NextFunction, Request, Response } from "express";
import { getEnv } from "./config/env.js";
import { logError } from "./logic/errors.js";
import { registerTools } from "./mcp/registerTools.js";
import { createMcpServer } from "./mcp/server.js";

const app = express();
const env = getEnv();
const server = createMcpServer();
registerTools(server);

app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({ status: "healthy" });
});

app.post("/mcp", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const transport = new StreamableHTTPServerTransport({
            sessionIdGenerator: undefined,
            enableJsonResponse: true,
        });

        res.on("close", () => {
            transport.close();
        });

        await server.connect(transport);
        await transport.handleRequest(req, res, req.body);
    } catch (error) {
        next(error);
    }
});

app.use(
    (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
        logError("http", error);
        res.status(500).json({
            error: "Internal server error",
        });
    },
);

app.listen(env.PORT, () => {
    console.log();
    console.log(
        chalk.bold("MCP Server running on"),
        chalk.cyan(`http://localhost:${env.PORT}`),
    );
    console.log(`  ${chalk.gray("Health:")} http://localhost:${env.PORT}/health`);
    console.log(`  ${chalk.gray("MCP:")}    http://localhost:${env.PORT}/mcp`);
});
