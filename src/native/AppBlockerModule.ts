/**
 * App Blocker Module - React Native Bridge
 * Exposes native Android app blocking functionality to JS
 */

import { NativeModules, Platform, NativeEventEmitter } from 'react-native';

const { AppBlockerModule } = NativeModules;

export interface InstalledApp {
    packageName: string;
    appName: string;
    icon?: string;
}

export interface AppBlockerInterface {
    // Check if accessibility service is enabled
    isAccessibilityServiceEnabled(): Promise<boolean>;

    // Open accessibility settings
    openAccessibilitySettings(): Promise<void>;

    // Check if usage stats permission is granted
    hasUsageStatsPermission(): Promise<boolean>;

    // Open usage stats settings
    openUsageStatsSettings(): Promise<void>;

    // Check if overlay permission is granted
    hasOverlayPermission(): Promise<boolean>;

    // Open overlay settings
    openOverlaySettings(): Promise<void>;

    // Get list of installed apps
    getInstalledApps(): Promise<InstalledApp[]>;

    // Set blocked apps
    setBlockedApps(packageNames: string[]): Promise<void>;

    // Unlock apps temporarily
    unlockApps(durationMinutes: number): Promise<void>;

    // Check if currently blocking
    isBlockingActive(): Promise<boolean>;

    // Start foreground service
    startForegroundService(): Promise<void>;

    // Stop foreground service
    stopForegroundService(): Promise<void>;
}

// Create a placeholder for when native module isn't linked
const PlaceholderModule: AppBlockerInterface = {
    isAccessibilityServiceEnabled: () => Promise.resolve(false),
    openAccessibilitySettings: () => Promise.resolve(),
    hasUsageStatsPermission: () => Promise.resolve(false),
    openUsageStatsSettings: () => Promise.resolve(),
    hasOverlayPermission: () => Promise.resolve(false),
    openOverlaySettings: () => Promise.resolve(),
    getInstalledApps: () => Promise.resolve([]),
    setBlockedApps: () => Promise.resolve(),
    unlockApps: () => Promise.resolve(),
    isBlockingActive: () => Promise.resolve(false),
    startForegroundService: () => Promise.resolve(),
    stopForegroundService: () => Promise.resolve(),
};

export const AppBlocker: AppBlockerInterface =
    Platform.OS === 'android' && AppBlockerModule
        ? AppBlockerModule
        : PlaceholderModule;

// Event emitter for blocked app events
export const AppBlockerEvents = Platform.OS === 'android' && AppBlockerModule
    ? new NativeEventEmitter(AppBlockerModule)
    : null;

// Event types
export const APP_BLOCKED_EVENT = 'onAppBlocked';
export const UNLOCK_EXPIRED_EVENT = 'onUnlockExpired';
