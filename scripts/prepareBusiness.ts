import { z } from 'zod';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const BusinessConfigSchema = z.object({
    android: z.object({
        applicationId: z.string().max(100),
    }),
    ios: z.object({
        bundleIdentifier: z.string().max(100),
    }),
    appName: z.string().max(100),
    expoChannel: z.string().max(100),
});
type BusinessConfig = z.infer<typeof BusinessConfigSchema>;

type Platform = 'android' | 'ios';
export default async function prepareBusiness(businessId: string, platform: Platform) {
    if (platform === 'android') {
        await copyAndroidResources(businessId);
    }

    if (platform === 'ios') {
        await prepareIosResources(businessId);
    }
}

export function getParsedConfig(businessId: string) {
    let config: unknown;
    try {
        config = require('../businesses/' + businessId + '/config.json');
    } catch (e) {
        throw new Error(`Failed to load config for business ${businessId}: ${e instanceof Error ? e.message : 'Unknown error'}`);
    }
    let parsedConfig: BusinessConfig;
    try {
        parsedConfig = BusinessConfigSchema.parse(config);
    } catch (e) {
        throw new Error(`Failed to parse config for business ${businessId}: ${e instanceof Error ? e.message : 'Unknown error'}`);
    }
    return parsedConfig;
}

async function copyAndroidResources(businessId: string) {
    const projectRoot = process.cwd();
    const config: BusinessConfig = getParsedConfig(businessId);

    const source = path.join(
        projectRoot,
        'businesses',
        businessId,
        'android',
        'res',
    );

    const stats = await fs.stat(source);
    if (!stats.isDirectory()) {
        throw new Error(`Android resources for business ${businessId} not found: ${source}`);
    }

    const destination = path.join(
        projectRoot,
        'android',
        'app',
        'build',
        'generated',
        'whitelabel',
        'res',
    );

    await fs.rm(destination, {recursive: true, force: true});
    await fs.mkdir(destination, {recursive: true});
    await fs.cp(source, destination, {recursive: true});
    const contents = `
<resources>
    <string name="app_name">${config.appName}</string>
    <string name="expo_update_request_headers" translatable="false">
        {"expo-channel-name":"${config.expoChannel}"}
    </string>
</resources>
`;
    await fs.mkdir(path.join(destination, 'values'), {recursive: true});
    await fs.writeFile(path.join(destination, 'values', 'strings.xml'), contents);

}

export function getBusinessId() {
    const argument = process.argv.find((arg: string) =>
        arg.startsWith('--business='),
    );

    return argument?.split('=')[1] || 'core';
}

async function prepareIosResources(businessId: string) {
    const projectRoot = process.cwd();
    const config: BusinessConfig = getParsedConfig(businessId);
    const contents = `
WHITELABEL_BUNDLE_IDENTIFIER = ${config.ios.bundleIdentifier}
WHITELABEL_APP_NAME = ${config.appName}    
EXPO_CHANNEL_NAME = ${config.expoChannel}
    `;

    await fs.writeFile('ios/Config/Generated.xcconfig', contents);

    const destination = path.join(
        projectRoot,
        'ios',
        'ReactNativeWhitelabelMVP',
        'Images.xcassets',
        'AppIcon.appiconset'
    );
    await fs.rm(destination, {
        recursive: true,
        force: true,
    });
    const source = path.join(
        projectRoot,
        'businesses',
        businessId,
        'ios',
        'AppIcon.appiconset',
    );

    await fs.cp(source, destination, {
        recursive: true,
    });
}

export function getArgumentValue(args: string[], name: string): string | undefined {
    const prefix = `--${name}=`;
    const inlineArgument = args.find(argument => argument.startsWith(prefix));
    if (inlineArgument) {
        return inlineArgument.slice(prefix.length);
    }

    const argumentIndex = args.indexOf(`--${name}`);
    if (argumentIndex !== -1) {
        return args[argumentIndex + 1];
    }
    return undefined;
}
