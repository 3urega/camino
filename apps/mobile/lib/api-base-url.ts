import { Platform } from 'react-native';

/** Default API host for SPEC-02 spike (override with EXPO_PUBLIC_API_BASE_URL). */
export function getDefaultApiBaseUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/$/, '');
  }
  // Android emulator maps host loopback to 10.0.2.2
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:3000';
  }
  return 'http://localhost:3000';
}