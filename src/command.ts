import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import {
    takeCommand,
    animateCommand,
    usageCommand,
    screenshotCommand,
    pdfCommand,
    fullPageCommand,
    htmlCommand,
    markdownCommand,
    scrollingCommand,
    videoCommand,
} from "./commands";

let cli = yargs(hideBin(process.argv))
    .scriptName("screenshotone")
    .usage("$0 <command> [options]")
    .version("1.0.0")
    .help()
    .alias("h", "help")
    .alias("v", "version")
    .demandCommand(1, "You need at least one command before moving on")
    .strict();

cli = takeCommand(cli);
cli = animateCommand(cli);
cli = usageCommand(cli);

cli = screenshotCommand(cli);
cli = pdfCommand(cli);
cli = fullPageCommand(cli);
cli = htmlCommand(cli);
cli = markdownCommand(cli);
cli = scrollingCommand(cli);
cli = videoCommand(cli);

cli.parse();
