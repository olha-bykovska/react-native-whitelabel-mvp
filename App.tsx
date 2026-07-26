import React, {useEffect} from "react";
import {Alert, StatusBar, StyleSheet, View} from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import {MainScreen} from "./src/MainScreen";
import {
  getAvailableUpdate,
  startAppUpdate,
} from './src/services/inAppUpdates';

function App() {
  useEffect(() => {
    if (__DEV__) {
      return;
    }
    const checkUpdate = async () => {
      try {
        const result = await getAvailableUpdate();

        if (!result.shouldUpdate) {
          return;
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
                onPress: () => {
                  startAppUpdate();
                },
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
