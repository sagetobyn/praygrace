/**
 * Home Screen - Main dashboard
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
    FadeIn,
} from 'react-native-reanimated';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../theme';
import { Button, Card } from '../components';
import { StorageService, BlockedApp, LockMode } from '../services';
import { RootStackParamList } from '../navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
    const { theme } = useTheme();
    const { colors, spacing, borderRadius, shadows } = theme;
    const navigation = useNavigation<NavigationProp>();

    const [blockedApps, setBlockedApps] = useState<BlockedApp[]>([]);
    const [lockMode, setLockMode] = useState<LockMode>('always');
    const [prayerCount, setPrayerCount] = useState(0);
    const [refreshing, setRefreshing] = useState(false);

    const lockEnabled = lockMode !== 'off';
    const protectionScale = useSharedValue(1);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const loadData = async () => {
        const apps = await StorageService.getBlockedApps();
        const mode = await StorageService.getLockMode();
        const count = await StorageService.getTodayPrayerCount();

        setBlockedApps(apps);
        setLockMode(mode);
        setPrayerCount(count);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    };

    const toggleProtection = async () => {
        protectionScale.value = withSpring(0.95, {}, () => {
            protectionScale.value = withSpring(1);
        });

        const newMode: LockMode = lockMode === 'off' ? 'always' : 'off';
        await StorageService.setLockMode(newMode);
        setLockMode(newMode);
    };

    const protectionStyle = useAnimatedStyle(() => ({
        transform: [{ scale: protectionScale.value }],
    }));

    const testPrayerFlow = () => {
        navigation.navigate('PrayerFlow', {});
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                {/* Header */}
                <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
                    <View>
                        <Text style={[styles.greeting, { color: colors.textSecondary }]}>
                            Good {getTimeGreeting()}
                        </Text>
                        <Text style={[styles.title, { color: colors.text }]}>
                            Prayer Lock
                        </Text>
                    </View>
                    <TouchableOpacity
                        style={[styles.premiumBadge, { backgroundColor: colors.accentLight }]}
                        onPress={() => navigation.navigate('Premium')}
                    >
                        <Text style={[styles.premiumText, { color: colors.accent }]}>
                            ✨ Premium
                        </Text>
                    </TouchableOpacity>
                </Animated.View>

                {/* Protection Status */}
                <Animated.View style={protectionStyle}>
                    <TouchableOpacity onPress={toggleProtection} activeOpacity={0.8}>
                        <Card
                            elevated
                            style={[
                                styles.protectionCard,
                                {
                                    backgroundColor: lockEnabled ? colors.accent : colors.surface,
                                    borderColor: lockEnabled ? colors.accent : colors.border,
                                }
                            ]}
                        >
                            <View style={styles.protectionContent}>
                                <View style={styles.protectionIcon}>
                                    <Text style={styles.protectionEmoji}>
                                        {lockEnabled ? '🛡️' : '⚠️'}
                                    </Text>
                                </View>
                                <View style={styles.protectionInfo}>
                                    <Text style={[
                                        styles.protectionTitle,
                                        { color: lockEnabled ? colors.background : colors.text }
                                    ]}>
                                        {lockEnabled ? 'Protection Active' : 'Protection Off'}
                                    </Text>
                                    <Text style={[
                                        styles.protectionSubtitle,
                                        { color: lockEnabled ? colors.background : colors.textSecondary, opacity: 0.8 }
                                    ]}>
                                        Tap to {lockEnabled ? 'disable' : 'enable'}
                                    </Text>
                                </View>
                                <View style={[
                                    styles.protectionToggle,
                                    { backgroundColor: lockEnabled ? 'rgba(255,255,255,0.3)' : colors.accentLight }
                                ]}>
                                    <View style={[
                                        styles.toggleDot,
                                        {
                                            backgroundColor: lockEnabled ? '#fff' : colors.accent,
                                            marginLeft: lockEnabled ? 20 : 4,
                                        }
                                    ]} />
                                </View>
                            </View>
                        </Card>
                    </TouchableOpacity>
                </Animated.View>

                {/* Stats Row */}
                <Animated.View
                    entering={FadeIn.delay(200).duration(400)}
                    style={styles.statsRow}
                >
                    <Card style={styles.statCard}>
                        <Text style={styles.statEmoji}>📱</Text>
                        <Text style={[styles.statValue, { color: colors.text }]}>
                            {blockedApps.length}
                        </Text>
                        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                            Apps Protected
                        </Text>
                    </Card>

                    <Card style={styles.statCard}>
                        <Text style={styles.statEmoji}>🙏</Text>
                        <Text style={[styles.statValue, { color: colors.text }]}>
                            {prayerCount}
                        </Text>
                        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                            Prayers Today
                        </Text>
                    </Card>
                </Animated.View>

                {/* Quick Actions */}
                <Animated.View entering={FadeIn.delay(300).duration(400)} style={styles.actionsSection}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>
                        Quick Actions
                    </Text>

                    <View style={styles.actionsGrid}>
                        <TouchableOpacity
                            style={[styles.actionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                            onPress={() => navigation.navigate('AppSelection')}
                        >
                            <Text style={styles.actionEmoji}>➕</Text>
                            <Text style={[styles.actionLabel, { color: colors.text }]}>
                                Add Apps
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                            onPress={testPrayerFlow}
                        >
                            <Text style={styles.actionEmoji}>🙏</Text>
                            <Text style={[styles.actionLabel, { color: colors.text }]}>
                                Test Prayer
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                            onPress={() => { }}
                        >
                            <Text style={styles.actionEmoji}>⏱️</Text>
                            <Text style={[styles.actionLabel, { color: colors.text }]}>
                                Focus Mode
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>

                {/* Locked Apps Preview */}
                {blockedApps.length > 0 && (
                    <Animated.View entering={FadeIn.delay(400).duration(400)} style={styles.appsSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>
                                Protected Apps
                            </Text>
                            <TouchableOpacity onPress={() => navigation.navigate('AppSelection')}>
                                <Text style={[styles.seeAll, { color: colors.accent }]}>
                                    See All
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.appsRow}>
                            {blockedApps.slice(0, 4).map((app, index) => (
                                <View
                                    key={app.packageName}
                                    style={[styles.appIcon, { backgroundColor: colors.accentLight }]}
                                >
                                    <Text style={styles.appEmoji}>📱</Text>
                                </View>
                            ))}
                            {blockedApps.length > 4 && (
                                <View style={[styles.appIcon, { backgroundColor: colors.border }]}>
                                    <Text style={[styles.moreText, { color: colors.text }]}>
                                        +{blockedApps.length - 4}
                                    </Text>
                                </View>
                            )}
                        </View>
                    </Animated.View>
                )}

                {/* Motivation Quote */}
                <Animated.View entering={FadeIn.delay(500).duration(400)}>
                    <Card
                        style={[styles.quoteCard, { backgroundColor: colors.accentLight }]}
                        padding="large"
                    >
                        <Text style={[styles.quoteText, { color: colors.text }]}>
                            "Be still, and know that I am God."
                        </Text>
                        <Text style={[styles.quoteSource, { color: colors.textSecondary }]}>
                            — Psalm 46:10
                        </Text>
                    </Card>
                </Animated.View>
            </ScrollView>
        </SafeAreaView>
    );
};

const getTimeGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    return 'evening';
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 32,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    greeting: {
        fontSize: 14,
        marginBottom: 4,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
    },
    premiumBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    premiumText: {
        fontSize: 13,
        fontWeight: '600',
    },
    protectionCard: {
        marginBottom: 20,
        borderWidth: 2,
    },
    protectionContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    protectionIcon: {
        marginRight: 16,
    },
    protectionEmoji: {
        fontSize: 36,
    },
    protectionInfo: {
        flex: 1,
    },
    protectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 2,
    },
    protectionSubtitle: {
        fontSize: 13,
    },
    protectionToggle: {
        width: 44,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
    },
    toggleDot: {
        width: 20,
        height: 20,
        borderRadius: 10,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 16,
    },
    statEmoji: {
        fontSize: 24,
        marginBottom: 8,
    },
    statValue: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
    },
    actionsSection: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '600',
        marginBottom: 12,
    },
    actionsGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    actionCard: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 20,
        borderRadius: 16,
        borderWidth: 1,
    },
    actionEmoji: {
        fontSize: 24,
        marginBottom: 8,
    },
    actionLabel: {
        fontSize: 13,
        fontWeight: '500',
    },
    appsSection: {
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    seeAll: {
        fontSize: 14,
        fontWeight: '500',
    },
    appsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    appIcon: {
        width: 52,
        height: 52,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    appEmoji: {
        fontSize: 24,
    },
    moreText: {
        fontSize: 13,
        fontWeight: '600',
    },
    quoteCard: {
        alignItems: 'center',
    },
    quoteText: {
        fontSize: 16,
        fontStyle: 'italic',
        textAlign: 'center',
        marginBottom: 8,
        fontFamily: 'serif',
    },
    quoteSource: {
        fontSize: 13,
    },
});
