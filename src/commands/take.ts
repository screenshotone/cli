import { Client, TakeOptions } from "screenshotone-api-sdk";
import type { ArgumentsCamelCase, Argv } from "yargs";
import { getConfig } from "../config";
import { takeOptions, outputOptions, globalOptions } from "../options";
import { applyTakeOptions, kebabToCamel, type TakeArgs } from "../apply-options";

interface TakeCommandArgs extends TakeArgs {
    source: string;
    html?: boolean;
    markdown?: boolean;
    output?: string;
    stdout?: boolean;
    json?: boolean;
    accessKey?: string;
    secretKey?: string;
}

export function takeCommand(yargs: Argv) {
    return yargs.command(
        "take <source>",
        "Take a screenshot of a URL, HTML, or Markdown",
        (yargs) => {
            return yargs
                .positional("source", {
                    description: "URL, HTML, or Markdown content",
                    type: "string",
                    demandOption: true,
                })
                .option("html", {
                    type: "boolean",
                    description: "Treat source as HTML",
                    default: false,
                })
                .option("markdown", {
                    type: "boolean",
                    description: "Treat source as Markdown",
                    default: false,
                })
                .options(outputOptions)
                .options(takeOptions)
                .options(globalOptions);
        },
        async (argv: ArgumentsCamelCase<TakeCommandArgs>) => {
            await executeTake(argv);
        }
    );
}

export async function executeTake(argv: ArgumentsCamelCase<TakeCommandArgs>) {
    try {
        const config = await getConfig({
            accessKey: argv.accessKey,
            secretKey: argv.secretKey,
        });

        const client = new Client(config.accessKey, config.secretKey, config.apiBaseUrl);

        let options: TakeOptions;
        if (argv.html) {
            options = TakeOptions.html(argv.source);
        } else if (argv.markdown) {
            options = TakeOptions.markdown(argv.source);
        } else {
            options = TakeOptions.url(argv.source);
        }

        const args = kebabToCamel(argv as unknown as Record<string, unknown>) as TakeArgs;
        applyTakeOptions(options, args);

        if (argv.json) {
            const url = await client.generateSignedTakeURL(options);
            console.log(JSON.stringify({ url }, null, 2));
            return;
        }

        const blob = await client.take(options);
        const buffer = Buffer.from(await blob.arrayBuffer());

        if (argv.stdout) {
            process.stdout.write(buffer);
            return;
        }

        if (argv.output) {
            await Bun.write(argv.output, buffer);
            console.log(`Screenshot saved to ${argv.output}`);
            return;
        }

        const filename = `screenshot.${argv.format || "png"}`;
        await Bun.write(filename, buffer);
        console.log(`Screenshot saved to ${filename}`);
    } catch (error) {
        console.error("Error:", error instanceof Error ? error.message : error);
        process.exit(1);
    }
}

