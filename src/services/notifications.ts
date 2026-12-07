import {
  AndroidImportance,
  getPermissionsAsync,
  requestPermissionsAsync,
  setNotificationChannelAsync,
} from 'expo-notifications';
import { Platform } from 'react-native';

export async function getNotificationPermissionGranted(): Promise<boolean> {
  try {
    const result = await getPermissionsAsync();
    return result.status === 'granted';
  } catch {
    return false;
  }
}

export async function requestNotificationPermissionGranted(): Promise<boolean> {
  try {
    if (Platform.OS === 'android') {
      await setNotificationChannelAsync('default', {
        name: 'Price Requests',
        importance: AndroidImportance.MAX,
      });
    }
    const result = await requestPermissionsAsync();
    return result.status === 'granted';
  } catch {
    return false;
  }
}
