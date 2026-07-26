import React from "react";
import {View, Text, StyleSheet} from "react-native";
import DeviceInfo from 'react-native-device-info';
import * as Updates from 'expo-updates';

export const MainScreen = () => {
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
            <Text>App name: {DeviceInfo.getApplicationName()}</Text>
            <Text>App version: {DeviceInfo.getVersion()}</Text>
            <Text>Bundle ID: {DeviceInfo.getBundleId()}</Text>
            <Text>Expo data: {JSON.stringify(expoData)}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        margin: 16,
        padding: 16,
        borderWidth: 1,
        borderRadius: 8,
    },
    text: {
        fontSize: 20,
        fontWeight: "bold",
        color: "black",
    },
});
