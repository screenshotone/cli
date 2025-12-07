import { Client, TakeOptions, AnimateOptions } from "screenshotone-api-sdk";
import type { ArgumentsCamelCase, Argv } from "yargs";
import { getConfig } from "../config";
import { takeOptions, outputOptions, globalOptions, animateOptions, animateFormatOptions } from "../options";
import { applyTakeOptions, applyAnimateOptions, kebabToCamel, type TakeArgs, type AnimateArgs } from "../apply-options";

interface ShortcutArgs extends TakeArgs {
    source: string;
    output?: string;
    stdout?: boolean;
    json?: boolean;
    accessKey?: string;
    secretKey?: string;
}

interface AnimateShortcutArgs extends AnimateArgs {
    source: string;
    output?: string;
    stdout?: boolean;
    json?: boolean;
    accessKey?: string;
    secretKey?: string;
}

const { format: _, ...takeOptionsWithoutFormat } = takeOptions;

export function screenshotCommand(yargs: Argv) {
    return yargs.command(
        "screenshot <source>",
        "Take a PNG screenshot of a URL (shortcut for take)",
        (yargs) => {
            return yargs
                .positional("source", {
                    description: "URL to screenshot",
                    type: "string",
                    demandOption: true,
                })
                .options(outputOptions)
                .options(takeOptions)
                .options(globalOptions);
        },
        async (argv: ArgumentsCamelCase<ShortcutArgs>) => {
            await executeShortcut(argv, { format: "png" });
        }
    );
}

export function pdfCommand(yargs: Argv) {
    return yargs.command(
        "pdf <source>",
        "Generate a PDF from a URL (shortcut for take --format=pdf)",
        (yargs) => {
            return yargs
                .positional("source", {
                    description: "URL to render as PDF",
                    type: "string",
                    demandOption: true,
                })
                .options(outputOptions)
                .options(takeOptionsWithoutFormat)
                .options(globalOptions);
        },
        async (argv: ArgumentsCamelCase<ShortcutArgs>) => {
            await executeShortcut(argv, { format: "pdf" });
        }
    );
}

export function fullPageCommand(yargs: Argv) {
    return yargs.command(
        "full-page <source>",
        "Take a full page screenshot (shortcut for take --full-page)",
        (yargs) => {
            return yargs
                .positional("source", {
                    description: "URL to screenshot",
                    type: "string",
                    demandOption: true,
                })
                .options(outputOptions)
                .options(takeOptions)
                .options(globalOptions);
        },
        async (argv: ArgumentsCamelCase<ShortcutArgs>) => {
            await executeShortcut(argv, { fullPage: true });
        }
    );
}

export function htmlCommand(yargs: Argv) {
    return yargs.command(
        "html <source>",
        "Render HTML to an image (shortcut for take with HTML input)",
        (yargs) => {
            return yargs
                .positional("source", {
                    description: "HTML content to render",
                    type: "string",
                    demandOption: true,
                })
                .options(outputOptions)
                .options(takeOptions)
                .options(globalOptions);
        },
        async (argv: ArgumentsCamelCase<ShortcutArgs>) => {
            await executeShortcut(argv, { isHtml: true });
        }
    );
}

export function markdownCommand(yargs: Argv) {
    return yargs.command(
        "markdown <source>",
        "Render Markdown to an image (shortcut for take with Markdown input)",
        (yargs) => {
            return yargs
                .positional("source", {
                    description: "Markdown content to render",
                    type: "string",
                    demandOption: true,
                })
                .options(outputOptions)
                .options(takeOptions)
                .options(globalOptions);
        },
        async (argv: ArgumentsCamelCase<ShortcutArgs>) => {
            await executeShortcut(argv, { isMarkdown: true });
        }
    );
}

export function scrollingCommand(yargs: Argv) {
    return yargs.command(
        "scrolling <source>",
        "Create a scrolling screenshot video (shortcut for animate with scroll scenario)",
        (yargs) => {
            return yargs
                .positional("source", {
                    description: "URL to create scrolling video of",
                    type: "string",
                    demandOption: true,
                })
                .options(outputOptions)
                .options(takeOptionsWithoutFormat)
                .options(animateOptions)
                .options(animateFormatOptions)
                .options(globalOptions);
        },
        async (argv: ArgumentsCamelCase<AnimateShortcutArgs>) => {
            await executeAnimateShortcut(argv, { scenario: "scroll" });
        }
    );
}

export function videoCommand(yargs: Argv) {
    return yargs.command(
        "video <source>",
        "Create a video recording of a URL (shortcut for animate)",
        (yargs) => {
            return yargs
                .positional("source", {
                    description: "URL to record",
                    type: "string",
                    demandOption: true,
                })
                .options(outputOptions)
                .options(takeOptionsWithoutFormat)
                .options(animateOptions)
                .options(animateFormatOptions)
                .options(globalOptions);
        },
        async (argv: ArgumentsCamelCase<AnimateShortcutArgs>) => {
            await executeAnimateShortcut(argv, { format: "mp4" });
        }
    );
}

interface ShortcutDefaults {
    format?: string;
    fullPage?: boolean;
    isHtml?: boolean;
    isMarkdown?: boolean;
}

async function executeShortcut(
    argv: ArgumentsCamelCase<ShortcutArgs>,
    defaults: ShortcutDefaults
) {
    try {
        const config = await getConfig({
            accessKey: argv.accessKey,
            secretKey: argv.secretKey,
        });

        const client = new Client(config.accessKey, config.secretKey, config.apiBaseUrl);

        let options: TakeOptions;
        if (defaults.isHtml) {
            options = TakeOptions.html(argv.source);
        } else if (defaults.isMarkdown) {
            options = TakeOptions.markdown(argv.source);
        } else {
            options = TakeOptions.url(argv.source);
        }

        const args = kebabToCamel(argv as unknown as Record<string, unknown>) as TakeArgs;

        if (defaults.format && !args.format) {
            args.format = defaults.format;
        }
        if (defaults.fullPage && args.fullPage === undefined) {
            args.fullPage = true;
        }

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

        const format = args.format || defaults.format || "png";

        if (argv.output) {
            await Bun.write(argv.output, buffer);
            console.log(`Saved to ${argv.output}`);
            return;
        }

        const filename = `screenshot.${format}`;
        await Bun.write(filename, buffer);
        console.log(`Saved to ${filename}`);
    } catch (error) {
        console.error("Error:", error instanceof Error ? error.message : error);
        process.exit(1);
    }
}

interface AnimateShortcutDefaults {
    format?: string;
    scenario?: string;
}

async function executeAnimateShortcut(
    argv: ArgumentsCamelCase<AnimateShortcutArgs>,
    defaults: AnimateShortcutDefaults
) {
    try {
        const config = await getConfig({
            accessKey: argv.accessKey,
            secretKey: argv.secretKey,
        });

        const client = new Client(config.accessKey, config.secretKey, config.apiBaseUrl);

        const options = AnimateOptions.url(argv.source);

        const args = kebabToCamel(argv as unknown as Record<string, unknown>) as AnimateArgs;

        if (defaults.format && !args.format) {
            args.format = defaults.format;
        }
        if (defaults.scenario && !args.scenario) {
            args.scenario = defaults.scenario;
        }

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

        const format = args.format || defaults.format || "mp4";

        if (argv.output) {
            await Bun.write(argv.output, buffer);
            console.log(`Saved to ${argv.output}`);
            return;
        }

        const filename = `animation.${format}`;
        await Bun.write(filename, buffer);
        console.log(`Saved to ${filename}`);
    } catch (error) {
        console.error("Error:", error instanceof Error ? error.message : error);
        process.exit(1);
    }
}

