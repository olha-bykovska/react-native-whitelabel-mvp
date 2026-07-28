import React, {useEffect} from "react";
import {Alert, Platform, StatusBar, StyleSheet, View} from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import {MainScreen} from "./src/MainScreen";
import {
  getAvailableUpdateKind,
  startAppUpdate,
} from './src/services/inAppUpdates';
import SpInAppUpdates from "sp-react-native-in-app-updates";

const inAppUpdates = new SpInAppUpdates(false);

function App() {
  useEffect(() => {
    if (__DEV__) {
      return;
    }
    const checkUpdate = async () => {
      try {
        let onPress;
        if (Platform.OS === 'android') {
          const updateKind = await getAvailableUpdateKind();
          if (updateKind === null) {
            return;
          }
          onPress = () => startAppUpdate(updateKind);
        } else {
          const result = await inAppUpdates.checkNeedsUpdate();
          if (!result.shouldUpdate) {
            return;
          }
          onPress = () => inAppUpdates.startUpdate({
            title: 'Update available',
            message: "There is a new version of the app available on the App Store, do you want to update it?",
            buttonUpgradeText: 'Update',
            buttonCancelText: 'Cancel',
          });
        }

        Alert.alert(
            'Update available',
            'A new version of the app is available.',
            [
              {
                text: 'Later',
                style: 'cancel',
              },
              {
                text: 'Update',
                onPress: onPress,
              },
            ],
        );
      } catch (error) {
        console.warn('Failed to check for updates', error);
      }
    };

    checkUpdate().catch(error => {
      console.error(error);
    });
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle='light-content' />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  return (
    <View style={styles.container}>
        <MainScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
