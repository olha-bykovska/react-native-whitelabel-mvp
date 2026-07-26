import { z } from 'zod';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const BusinessConfigSchema = z.object({
    android: z.object({
        applicationId: z.string().max(100)
    }),
    ios: z.object({
        bundleIdentifier: z.string().max(100)
    })
});
type BusinessConfig = z.infer<typeof BusinessConfigSchema>;

export default async function prepareBusiness(businessId: string) {
    await copyAndroidResources(businessId);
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
}

export function getBusinessId() {
    const argument = process.argv.find((arg: string) =>
        arg.startsWith('--business='),
    );

    return argument?.split('=')[1] || 'core';
}
