export async function getNotificationPermissionGranted(): Promise<boolean> {
  if (typeof Notification === 'undefined') {
    return false;
  }
  return Notification.permission === 'granted';
}

export async function requestNotificationPermissionGranted(): Promise<boolean> {
  if (typeof Notification === 'undefined') {
    return false;
  }
  try {
    const result = await Notification.requestPermission();
    return result === 'granted';
  } catch {
    return false;
  }
}
