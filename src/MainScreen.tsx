import React from "react";
import {View, Text, StyleSheet} from "react-native";
import DeviceInfo from 'react-native-device-info';
import * as Updates from 'expo-updates';
import SpInAppUpdates from "sp-react-native-in-app-updates";
const inAppUpdates = new SpInAppUpdates(true);

export const MainScreen = () => {
    const [result, setResult] = React.useState({});
    inAppUpdates.checkNeedsUpdate()
        .then(res => setResult(res))
        .catch(err => console.log(err));

    const expoData = {
        isEnabled: Updates.isEnabled,
        channel: Updates.channel,
        runtimeVersion: Updates.runtimeVersion,
        updateId: Updates.updateId,
        isEmbeddedLaunch: Updates.isEmbeddedLaunch,
    };
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Main Screen</Text>
            <Text>Application name: {DeviceInfo.getApplicationName()}</Text>
            <Text>Application version: {DeviceInfo.getVersion()}</Text>
            <Text>Bundle ID: {DeviceInfo.getBundleId()}</Text>
            <Text>Expo data: {JSON.stringify(expoData)}</Text>
            <Text>In-app update data: {JSON.stringify(result)}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        margin: 16,
        padding: 16,
        borderWidth: 1,
        borderRadius: 8,
        backgroundColor: "beige",
    },
    text: {
        fontSize: 20,
        fontWeight: "bold",
        color: "black",
    },
});
