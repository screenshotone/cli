import { Client, AnimateOptions } from "screenshotone-api-sdk";
import type { ArgumentsCamelCase, Argv } from "yargs";
import { getConfig } from "../config";
import { takeOptions, outputOptions, globalOptions, animateOptions, animateFormatOptions } from "../options";
import { applyAnimateOptions, kebabToCamel, type AnimateArgs } from "../apply-options";

interface AnimateCommandArgs extends AnimateArgs {
    source: string;
    html?: boolean;
    markdown?: boolean;
    output?: string;
    stdout?: boolean;
    json?: boolean;
    accessKey?: string;
    secretKey?: string;
}

const { format: _, ...takeOptionsWithoutFormat } = takeOptions;

export function animateCommand(yargs: Argv) {
    return yargs.command(
        "animate <source>",
        "Create an animated screenshot (video/gif) of a URL",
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
                .options(takeOptionsWithoutFormat)
                .options(animateOptions)
                .options(animateFormatOptions)
                .options(globalOptions);
        },
        async (argv: ArgumentsCamelCase<AnimateCommandArgs>) => {
            await executeAnimate(argv);
        }
    );
}

export async function executeAnimate(argv: ArgumentsCamelCase<AnimateCommandArgs>) {
    try {
        const config = await getConfig({
            accessKey: argv.accessKey,
            secretKey: argv.secretKey,
        });

        const client = new Client(config.accessKey, config.secretKey, config.apiBaseUrl);

        let options: AnimateOptions;
        if (argv.html) {
            options = AnimateOptions.html(argv.source);
        } else if (argv.markdown) {
            options = AnimateOptions.markdown(argv.source);
        } else {
            options = AnimateOptions.url(argv.source);
        }

        const args = kebabToCamel(argv as unknown as Record<string, unknown>) as AnimateArgs;
        applyAnimateOptions(options, args);

        if (argv.json) {
            const url = await client.generateSignedAnimateURL(options);
            console.log(JSON.stringify({ url }, null, 2));
            return;
        }

        const blob = await client.animate(options);
        const buffer = Buffer.from(await blob.arrayBuffer());

        if (argv.stdout) {
            process.stdout.write(buffer);
            return;
        }

        if (argv.output) {
            await Bun.write(argv.output, buffer);
            console.log(`Animation saved to ${argv.output}`);
            return;
        }

        const filename = `animation.${argv.format || "mp4"}`;
        await Bun.write(filename, buffer);
        console.log(`Animation saved to ${filename}`);
    } catch (error) {
        console.error("Error:", error instanceof Error ? error.message : error);
        process.exit(1);
    }
}

