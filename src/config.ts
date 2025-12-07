import { homedir } from "os";
import { join } from "path";

export interface Config {
    accessKey: string;
    secretKey: string;
    apiBaseUrl?: string;
}

interface ConfigFile {
    access_key?: string;
    secret_key?: string;
    api_base_url?: string;
}

const CONFIG_DIR = join(homedir(), ".screenshotone");
const CONFIG_FILE = join(CONFIG_DIR, "config.json");

async function loadConfigFile(): Promise<ConfigFile | null> {
    try {
        const file = Bun.file(CONFIG_FILE);
        if (await file.exists()) {
            return await file.json();
        }
    } catch {
        return null;
    }
    return null;
}

export async function getConfig(argv: {
    accessKey?: string;
    secretKey?: string;
}): Promise<Config> {
    const configFile = await loadConfigFile();

    const accessKey =
        argv.accessKey ||
        process.env.SCREENSHOTONE_ACCESS_KEY ||
        configFile?.access_key ||
        "";

    const secretKey =
        argv.secretKey ||
        process.env.SCREENSHOTONE_SECRET_KEY ||
        configFile?.secret_key ||
        "";

    const apiBaseUrl =
        process.env.SCREENSHOTONE_API_BASE_URL ||
        configFile?.api_base_url;

    if (!accessKey || !secretKey) {
        throw new Error(
            "Missing credentials. Set SCREENSHOTONE_ACCESS_KEY and SCREENSHOTONE_SECRET_KEY environment variables, " +
            "use --access-key and --secret-key flags, or create ~/.screenshotone/config.json"
        );
    }

    return {
        accessKey,
        secretKey,
        apiBaseUrl,
    };
}

export async function initConfigDir(): Promise<void> {
    const dir = Bun.file(CONFIG_DIR);
    try {
        await Bun.$`mkdir -p ${CONFIG_DIR}`;
    } catch {
        // ignore
    }
}

export async function saveConfig(config: ConfigFile): Promise<void> {
    await initConfigDir();
    await Bun.write(CONFIG_FILE, JSON.stringify(config, null, 2));
}

