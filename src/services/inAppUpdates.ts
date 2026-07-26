import SpInAppUpdates, {
    AndroidInstallStatus,
    IAUUpdateKind,
    type NeedsUpdateResponse,
    type StartUpdateOptions,
} from 'sp-react-native-in-app-updates';
import {Platform} from 'react-native';

const inAppUpdates = new SpInAppUpdates(false);

const statusListener = (event: {
    status: AndroidInstallStatus;
    bytesDownloaded: number;
    totalBytesToDownload: number;
}) => {
    if (event.status === AndroidInstallStatus.DOWNLOADED) {
        inAppUpdates.installUpdate();
        inAppUpdates.removeStatusUpdateListener(statusListener);
    }
};

export const getAvailableUpdate =
    async (): Promise<NeedsUpdateResponse> => {
        return inAppUpdates.checkNeedsUpdate();
    };

export async function startAppUpdate() {
    inAppUpdates.addStatusUpdateListener(statusListener);
    const options: StartUpdateOptions =
        Platform.OS === 'android'
            ? {
                updateType: IAUUpdateKind.FLEXIBLE,
            }
            : {};

    try {
        await inAppUpdates.startUpdate(options);
    } catch (error) {
        inAppUpdates.removeStatusUpdateListener(statusListener);
        console.error('Failed to start in-app update:', error);
    }
}
