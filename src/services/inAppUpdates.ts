import SpInAppUpdates, {
    IAUUpdateKind,
    type NeedsUpdateResponse,
    type StartUpdateOptions,
} from 'sp-react-native-in-app-updates';
import {Platform} from 'react-native';

const inAppUpdates = new SpInAppUpdates(false);

export const getAvailableUpdate =
    async (): Promise<NeedsUpdateResponse> => {
        return inAppUpdates.checkNeedsUpdate();
    };

export const startAppUpdate = async (): Promise<void> => {
    const options: StartUpdateOptions =
        Platform.OS === 'android'
            ? {
                updateType: IAUUpdateKind.FLEXIBLE,
            }
            : {};

    await inAppUpdates.startUpdate(options);
};
