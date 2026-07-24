import { spawnSync } from 'node:child_process';
import process from 'node:process';
import prepareBusiness, {getParsedConfig} from "./prepareBusiness";

function getBusinessId() {
    const argument = process.argv.find((arg: string) =>
        arg.startsWith('--business='),
    );

    return argument?.split('=')[1] || 'core';
}

async function run(): Promise<void> {
    const isRelease = process.argv.includes('--release');

    const nodeEnv = isRelease ? 'production' : 'development';

    const businessId = getBusinessId();

    console.log(`Preparing business: ${businessId}`);

    await prepareBusiness(businessId);

    console.log(`Running Android for business: ${businessId}`);

    const applicationId = getParsedConfig(businessId).android.applicationId;
    const result = spawnSync(
        'npx',
        [
            'react-native',
            'run-android',
            '--no-packager',
            '--appId',
            applicationId,
        ],
        {
            stdio: 'inherit',
            shell: process.platform === 'win32',
            env: {
                ...process.env,
                NODE_ENV: process.env.NODE_ENV ?? nodeEnv,
                APPLICATION_ID: applicationId,
            },
        },
    );

    if (result.error) {
        throw result.error;
    }

    process.exit(result.status ?? 1);
}

run().catch(error => {
    console.error(error);
    process.exit(1);
});
