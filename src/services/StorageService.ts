/**
 * Storage Service - Local data persistence
 * Uses AsyncStorage for now, can be upgraded to MMKV
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode } from '../theme';

const KEYS = {
    THEME_MODE: '@prayer_lock:theme_mode',
    ONBOARDING_COMPLETE: '@prayer_lock:onboarding_complete',
    BLOCKED_APPS: '@prayer_lock:blocked_apps',
    LOCK_MODE: '@prayer_lock:lock_mode',
    SCHEDULES: '@prayer_lock:schedules',
    PREMIUM_STATUS: '@prayer_lock:premium_status',
    UNLOCK_DURATION: '@prayer_lock:unlock_duration',
    PRAYER_HISTORY: '@prayer_lock:prayer_history',
    PRAYER_COUNT_TODAY: '@prayer_lock:prayer_count_today',
    LAST_PRAYER_DATE: '@prayer_lock:last_prayer_date',
    VERIFICATION_METHOD: '@prayer_lock:verification_method',
};

export interface BlockedApp {
    packageName: string;
    appName: string;
    icon?: string;
    blockedAt: number;
}

export interface Schedule {
    id: string;
    name: string;
    enabled: boolean;
    startTime: string; // HH:mm format
    endTime: string;
    days: number[]; // 0-6 (Sunday-Saturday)
}

export interface PrayerHistoryEntry {
    id: string;
    timestamp: number;
    relationshipWithGod: string;
    currentFeeling: string;
    prayerText: string;
    unlockedApps: string[];
    unlockDuration: number;
}

export type LockMode = 'always' | 'scheduled' | 'focus' | 'off';
export type VerificationMethod = 'hold' | 'scroll' | 'voice';

export const StorageService = {
    // Theme
    async getThemeMode(): Promise<ThemeMode | 'system' | null> {
        const value = await AsyncStorage.getItem(KEYS.THEME_MODE);
        return value as ThemeMode | 'system' | null;
    },

    async setThemeMode(mode: ThemeMode | 'system'): Promise<void> {
        await AsyncStorage.setItem(KEYS.THEME_MODE, mode);
    },

    // Onboarding
    async isOnboardingComplete(): Promise<boolean> {
        const value = await AsyncStorage.getItem(KEYS.ONBOARDING_COMPLETE);
        return value === 'true';
    },

    async setOnboardingComplete(complete: boolean): Promise<void> {
        await AsyncStorage.setItem(KEYS.ONBOARDING_COMPLETE, String(complete));
    },

    // Blocked Apps
    async getBlockedApps(): Promise<BlockedApp[]> {
        const value = await AsyncStorage.getItem(KEYS.BLOCKED_APPS);
        return value ? JSON.parse(value) : [];
    },

    async setBlockedApps(apps: BlockedApp[]): Promise<void> {
        await AsyncStorage.setItem(KEYS.BLOCKED_APPS, JSON.stringify(apps));
    },

    async addBlockedApp(app: BlockedApp): Promise<void> {
        const apps = await this.getBlockedApps();
        if (!apps.find(a => a.packageName === app.packageName)) {
            apps.push(app);
            await this.setBlockedApps(apps);
        }
    },

    async removeBlockedApp(packageName: string): Promise<void> {
        const apps = await this.getBlockedApps();
        const filtered = apps.filter(a => a.packageName !== packageName);
        await this.setBlockedApps(filtered);
    },

    // Lock Mode
    async getLockMode(): Promise<LockMode> {
        const value = await AsyncStorage.getItem(KEYS.LOCK_MODE);
        return (value as LockMode) || 'always';
    },

    async setLockMode(mode: LockMode): Promise<void> {
        await AsyncStorage.setItem(KEYS.LOCK_MODE, mode);
    },

    // Schedules
    async getSchedules(): Promise<Schedule[]> {
        const value = await AsyncStorage.getItem(KEYS.SCHEDULES);
        return value ? JSON.parse(value) : [];
    },

    async setSchedules(schedules: Schedule[]): Promise<void> {
        await AsyncStorage.setItem(KEYS.SCHEDULES, JSON.stringify(schedules));
    },

    // Premium Status
    async isPremium(): Promise<boolean> {
        const value = await AsyncStorage.getItem(KEYS.PREMIUM_STATUS);
        return value === 'true';
    },

    async setPremiumStatus(isPremium: boolean): Promise<void> {
        await AsyncStorage.setItem(KEYS.PREMIUM_STATUS, String(isPremium));
    },

    // Unlock Duration (in minutes)
    async getDefaultUnlockDuration(): Promise<number> {
        const value = await AsyncStorage.getItem(KEYS.UNLOCK_DURATION);
        return value ? parseInt(value, 10) : 30;
    },

    async setDefaultUnlockDuration(minutes: number): Promise<void> {
        await AsyncStorage.setItem(KEYS.UNLOCK_DURATION, String(minutes));
    },

    // Prayer History
    async getPrayerHistory(): Promise<PrayerHistoryEntry[]> {
        const value = await AsyncStorage.getItem(KEYS.PRAYER_HISTORY);
        return value ? JSON.parse(value) : [];
    },

    async addPrayerEntry(entry: PrayerHistoryEntry): Promise<void> {
        const history = await this.getPrayerHistory();
        history.unshift(entry); // Add to beginning
        // Keep last 100 entries
        const trimmed = history.slice(0, 100);
        await AsyncStorage.setItem(KEYS.PRAYER_HISTORY, JSON.stringify(trimmed));
    },

    // Daily Prayer Count
    async getTodayPrayerCount(): Promise<number> {
        const lastDate = await AsyncStorage.getItem(KEYS.LAST_PRAYER_DATE);
        const today = new Date().toDateString();

        if (lastDate !== today) {
            // Reset counter for new day
            await AsyncStorage.setItem(KEYS.PRAYER_COUNT_TODAY, '0');
            await AsyncStorage.setItem(KEYS.LAST_PRAYER_DATE, today);
            return 0;
        }

        const count = await AsyncStorage.getItem(KEYS.PRAYER_COUNT_TODAY);
        return count ? parseInt(count, 10) : 0;
    },

    async incrementPrayerCount(): Promise<number> {
        const current = await this.getTodayPrayerCount();
        const newCount = current + 1;
        await AsyncStorage.setItem(KEYS.PRAYER_COUNT_TODAY, String(newCount));
        return newCount;
    },

    // Verification Method
    async getVerificationMethod(): Promise<VerificationMethod> {
        const value = await AsyncStorage.getItem(KEYS.VERIFICATION_METHOD);
        return (value as VerificationMethod) || 'hold';
    },

    async setVerificationMethod(method: VerificationMethod): Promise<void> {
        await AsyncStorage.setItem(KEYS.VERIFICATION_METHOD, method);
    },

    // Clear all data
    async clearAll(): Promise<void> {
        const keys = Object.values(KEYS);
        await AsyncStorage.multiRemove(keys);
    },
};
