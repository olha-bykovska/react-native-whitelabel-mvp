import React from "react";
import {View, Text, StyleSheet} from "react-native";
import DeviceInfo from 'react-native-device-info';

export const MainScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Main Screen</Text>
            <Text>App version: {DeviceInfo.getVersion()}</Text>
            <Text>Bundle ID: {DeviceInfo.getBundleId()}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        fontSize: 20,
        fontWeight: "bold",
    },
});
