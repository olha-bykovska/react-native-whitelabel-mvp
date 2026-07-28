import SpInAppUpdates, {
    IAUUpdateKind,
    type StartUpdateOptions,
} from 'sp-react-native-in-app-updates';
import {Platform} from 'react-native';

const ANDROID_INSTALL_STATUS_DOWNLOADED = 11;

const inAppUpdates = new SpInAppUpdates(false);
let installationStarted = false;

const statusListener = (event: { status: number }) => {
    if (
        event.status === ANDROID_INSTALL_STATUS_DOWNLOADED &&
        !installationStarted
    ) {
        installationStarted = true;
        try {
            inAppUpdates.installUpdate();
            inAppUpdates.removeStatusUpdateListener(statusListener);
        } catch (error) {
            installationStarted = false;
            console.error('installUpdate failed', error);
            inAppUpdates.removeStatusUpdateListener(statusListener);
        }
    }
};

export const getAvailableUpdateKind =
    async (): Promise<IAUUpdateKind | null> => {
        const result = await inAppUpdates.checkNeedsUpdate();
        const other = result.other as
            | {
            updateAvailability?: number;
            isFlexibleUpdateAllowed?: boolean;
            isImmediateUpdateAllowed?: boolean;
        }
            | undefined;

        if (
            other?.updateAvailability === 3 &&
            other.isImmediateUpdateAllowed
        ) {
            return IAUUpdateKind.IMMEDIATE;
        }
        if (
            other?.updateAvailability === 3 &&
            other.isFlexibleUpdateAllowed
        ) {
            return IAUUpdateKind.FLEXIBLE;
        }
        if (!result.shouldUpdate) {
            return null;
        }
        if (other?.isFlexibleUpdateAllowed) {
            return IAUUpdateKind.FLEXIBLE;
        }
        if (other?.isImmediateUpdateAllowed) {
            return IAUUpdateKind.IMMEDIATE;
        }
        return null;
    };

export async function startAppUpdate(updateType: IAUUpdateKind) {
    installationStarted = false;
    inAppUpdates.addStatusUpdateListener(statusListener);
    const options: StartUpdateOptions =
        Platform.OS === 'android'
            ? {
                updateType: updateType,
            }
            : {};

    try {
        await inAppUpdates.startUpdate(options);
    } catch (error) {
        inAppUpdates.removeStatusUpdateListener(statusListener);
        console.error('Failed to start in-app update:', error);
    }
}
