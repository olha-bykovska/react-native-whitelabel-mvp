import prepareBusiness, {getBusinessId, getParsedConfig} from "./prepareBusiness";
import { spawnSync } from 'node:child_process';
import process from "node:process";
import { promises as fs } from 'node:fs';

async function run(): Promise<void> {
    const businessId = getBusinessId();
    await prepareBusiness(businessId, 'android');
    const applicationId = getParsedConfig(businessId).android.applicationId;

    const result = spawnSync("./gradlew", [
        "bundleRelease",
        "-PAPPLICATION_ID=" + applicationId,
    ], {
        cwd: './android',
        stdio: "inherit",
        env: {
            ...process.env,
            NODE_ENV: 'production',
        },
    });

    if (result.error) {
        throw result.error;
    }

    if (result.signal) {
        throw new Error(`Gradle was terminated by signal ${result.signal}`);
    }

    if (result.status !== 0) {
        throw new Error(
            `Gradle bundleRelease failed with exit code ${result.status ?? 'unknown'}`,
        );
    }
    await fs.cp(
        'android/app/build/outputs/bundle/release/app-release.aab',
        `android/app/build/outputs/bundle/release/${businessId}-app-release.aab`
    );

    console.log(
        `AAB created for ${businessId} (${applicationId}): ` +
        `android/app/build/outputs/bundle/release/${businessId}-app-release.aab`,
    );
}

run().catch(error => {
    console.error(error);
    process.exit(1);
});
