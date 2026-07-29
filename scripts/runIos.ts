import { spawnSync } from 'node:child_process';
import prepareBusiness, { getArgumentValue } from './prepareBusiness';

type CliArgs = {
    businessId: string;
    simulator?: string;
    device?: string;
};

function parseArguments(args: string[]): CliArgs {
    return {
        businessId: getArgumentValue(args, 'business') ?? 'core',
        simulator: getArgumentValue(args, 'simulator'),
        device: getArgumentValue(args, 'device'),
    };
}

async function run(): Promise<void> {
    const { businessId, simulator, device } = parseArguments(
        process.argv.slice(2),
    );
    console.log(`Preparing iOS business: ${businessId}`);
    await prepareBusiness(businessId, 'ios');

    const reactNativeArguments = ['react-native', 'run-ios'];
    if (simulator) {
        reactNativeArguments.push('--simulator', simulator);
    }
    if (device) {
        reactNativeArguments.push('--device', device);
    }

    console.log(`Running iOS app for business: ${businessId}`);
    const result = spawnSync('npx', reactNativeArguments, {
        stdio: 'inherit',
        shell: process.platform === 'win32',
        env: {
            ...process.env,
            WHITELABEL_BUSINESS: businessId,
        },
    });

    if (result.error) {
        throw result.error;
    }

    if (result.status !== 0) {
        throw new Error(
            `iOS build failed with exit code ${result.status ?? 'unknown'}`,
        );
    }
}

run().catch(error => {
    console.error('Failed to run iOS app:', error);
    process.exit(1);
});
