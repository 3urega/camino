import Constants from 'expo-constants';
import { Platform } from 'react-native';

const DEFAULT_API_PORT = 3000;

function parseHostFromDevUri(uri: string | undefined | null): string | undefined {
  if (!uri?.trim()) return undefined;
  const host = uri.split(':')[0]?.trim();
  if (!host) return undefined;
  if (host === 'localhost' || host === '127.0.0.1') return undefined;
  return host;
}

/**
 * IP/host del PC de desarrollo según Expo (misma que Metro / QR).
 * En teléfono físico suele ser la IP LAN (p. ej. 192.168.x.x).
 */
export function getExpoDevMachineHost(): string | undefined {
  if (typeof __DEV__ !== 'undefined' && !__DEV__) return undefined;

  const candidates: (string | undefined)[] = [
    Constants.expoConfig?.hostUri,
    (Constants as { expoGoConfig?: { debuggerHost?: string } }).expoGoConfig?.debuggerHost,
    (Constants as { manifest2?: { extra?: { expoClient?: { hostUri?: string } } } }).manifest2
      ?.extra?.expoClient?.hostUri,
    (Constants as { manifest?: { debuggerHost?: string } }).manifest?.debuggerHost,
  ];

  for (const raw of candidates) {
    const host = parseHostFromDevUri(raw);
    if (host) return host;
  }
  return undefined;
}

function buildHttpBase(host: string, port = DEFAULT_API_PORT): string {
  return `http://${host}:${port}`;
}

/** Default API host for SPEC-02 spike (override with EXPO_PUBLIC_API_BASE_URL). */
export function getDefaultApiBaseUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/$/, '');
  }

  if (Platform.OS === 'web') {
    return buildHttpBase('localhost');
  }

  const devHost = getExpoDevMachineHost();
  if (devHost) {
    return buildHttpBase(devHost);
  }

  // Android emulator maps host loopback to 10.0.2.2
  if (Platform.OS === 'android') {
    return buildHttpBase('10.0.2.2');
  }

  return buildHttpBase('localhost');
}

/** Android físico con URL de emulador (10.0.2.2) — típico al pegar la URL a mano. */
export function isAndroidEmulatorBaseUrlOnPhysicalDevice(baseUrl: string): boolean {
  if (Platform.OS !== 'android') return false;
  if (!baseUrl.includes('10.0.2.2')) return false;
  const devHost = getExpoDevMachineHost();
  return Boolean(devHost && devHost !== '10.0.2.2');
}