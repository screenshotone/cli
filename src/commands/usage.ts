import type { ArgumentsCamelCase, Argv } from "yargs";
import { getConfig } from "../config";
import { globalOptions } from "../options";

interface UsageCommandArgs {
    json?: boolean;
    accessKey?: string;
    secretKey?: string;
}

interface UsageResponse {
    total: number;
    available: number;
    used: number;
    concurrency: {
        limit: number;
        remaining: number;
        reset: number;
    };
}

export function usageCommand(yargs: Argv) {
    return yargs.command(
        "usage",
        "Get current API usage and limits",
        (yargs) => {
            return yargs
                .option("json", {
                    type: "boolean",
                    description: "Output as JSON",
                    default: false,
                })
                .options(globalOptions);
        },
        async (argv: ArgumentsCamelCase<UsageCommandArgs>) => {
            await executeUsage(argv);
        }
    );
}

async function executeUsage(argv: ArgumentsCamelCase<UsageCommandArgs>) {
    try {
        const config = await getConfig({
            accessKey: argv.accessKey,
            secretKey: argv.secretKey,
        });

        const response = await fetch(
            `https://api.screenshotone.com/usage?access_key=${config.accessKey}`
        );

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error_message || "Failed to get usage");
        }

        const usage: UsageResponse = await response.json();

        if (argv.json) {
            console.log(JSON.stringify(usage, null, 2));
            return;
        }

        console.log("ScreenshotOne API Usage");
        console.log("=======================");
        console.log(`Total:     ${usage.total.toLocaleString()} screenshots`);
        console.log(`Used:      ${usage.used.toLocaleString()} screenshots`);
        console.log(`Available: ${usage.available.toLocaleString()} screenshots`);
        console.log("");
        console.log("Concurrency");
        console.log("-----------");
        console.log(`Limit:     ${usage.concurrency.limit}`);
        console.log(`Remaining: ${usage.concurrency.remaining}`);
        console.log(`Reset:     ${new Date(usage.concurrency.reset / 1000000).toISOString()}`);
    } catch (error) {
        console.error("Error:", error instanceof Error ? error.message : error);
        process.exit(1);
    }
}

