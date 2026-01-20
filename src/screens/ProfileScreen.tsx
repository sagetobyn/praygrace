/**
 * Profile/Settings Screen
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    Switch,
    Alert,
} from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../theme';
import { Card } from '../components';
import { StorageService, VerificationMethod } from '../services';
import { RootStackParamList } from '../navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface SettingRowProps {
    emoji: string;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightElement?: React.ReactNode;
}

const SettingRow: React.FC<SettingRowProps> = ({
    emoji,
    title,
    subtitle,
    onPress,
    rightElement,
}) => {
    const { theme } = useTheme();
    const { colors } = theme;

    return (
        <TouchableOpacity
            style={styles.settingRow}
            onPress={onPress}
            disabled={!onPress && !rightElement}
            activeOpacity={onPress ? 0.7 : 1}
        >
            <Text style={styles.settingEmoji}>{emoji}</Text>
            <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>{title}</Text>
                {subtitle && (
                    <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>
                        {subtitle}
                    </Text>
                )}
            </View>
            {rightElement || (onPress && (
                <Text style={[styles.chevron, { color: colors.textTertiary }]}>→</Text>
            ))}
        </TouchableOpacity>
    );
};

export const ProfileScreen: React.FC = () => {
    const { theme, mode, toggleTheme } = useTheme();
    const { colors, spacing } = theme;
    const navigation = useNavigation<NavigationProp>();

    const [isPremium, setIsPremium] = useState(false);
    const [prayerCount, setPrayerCount] = useState(0);
    const [verificationMethod, setVerificationMethod] = useState<VerificationMethod>('hold');
    const [unlockDuration, setUnlockDuration] = useState(30);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const loadData = async () => {
        const premium = await StorageService.isPremium();
        const count = await StorageService.getTodayPrayerCount();
        const method = await StorageService.getVerificationMethod();
        const duration = await StorageService.getDefaultUnlockDuration();

        setIsPremium(premium);
        setPrayerCount(count);
        setVerificationMethod(method);
        setUnlockDuration(duration);
    };

    const handleVerificationChange = async () => {
        const methods: VerificationMethod[] = ['hold', 'scroll'];
        const currentIndex = methods.indexOf(verificationMethod);
        const nextMethod = methods[(currentIndex + 1) % methods.length];

        await StorageService.setVerificationMethod(nextMethod);
        setVerificationMethod(nextMethod);
    };

    const handleDurationChange = async () => {
        const durations = [10, 30, 60];
        const currentIndex = durations.indexOf(unlockDuration);
        const nextDuration = durations[(currentIndex + 1) % durations.length];

        await StorageService.setDefaultUnlockDuration(nextDuration);
        setUnlockDuration(nextDuration);
    };

    const handleClearData = () => {
        Alert.alert(
            'Clear All Data?',
            'This will reset all settings and prayer history. This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Clear',
                    style: 'destructive',
                    onPress: async () => {
                        await StorageService.clearAll();
                        loadData();
                    },
                },
            ]
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
                    <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
                </Animated.View>

                {/* Premium Status */}
                <Animated.View entering={FadeIn.delay(100).duration(400)}>
                    <TouchableOpacity onPress={() => navigation.navigate('Premium')}>
                        <Card
                            style={[
                                styles.premiumCard,
                                { backgroundColor: isPremium ? colors.accent : colors.accentLight }
                            ]}
                        >
                            <Text style={styles.premiumEmoji}>{isPremium ? '👑' : '✨'}</Text>
                            <View style={styles.premiumInfo}>
                                <Text style={[
                                    styles.premiumTitle,
                                    { color: isPremium ? colors.background : colors.text }
                                ]}>
                                    {isPremium ? 'Premium Active' : 'Upgrade to Premium'}
                                </Text>
                                <Text style={[
                                    styles.premiumSubtitle,
                                    { color: isPremium ? colors.background : colors.textSecondary, opacity: 0.8 }
                                ]}>
                                    {isPremium ? 'All features unlocked' : 'Unlock unlimited prayers & apps'}
                                </Text>
                            </View>
                        </Card>
                    </TouchableOpacity>
                </Animated.View>

                {/* Stats */}
                <Animated.View entering={FadeIn.delay(150).duration(400)} style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Today</Text>
                    <Card>
                        <View style={styles.statsRow}>
                            <View style={styles.statItem}>
                                <Text style={styles.statEmoji}>🙏</Text>
                                <Text style={[styles.statValue, { color: colors.text }]}>{prayerCount}</Text>
                                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                                    Prayers
                                </Text>
                            </View>
                        </View>
                    </Card>
                </Animated.View>

                {/* Prayer Settings */}
                <Animated.View entering={FadeIn.delay(200).duration(400)} style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Prayer Settings</Text>
                    <Card padding="none">
                        <SettingRow
                            emoji="✋"
                            title="Verification Method"
                            subtitle={verificationMethod === 'hold' ? 'Hold button' : 'Scroll prayer'}
                            onPress={handleVerificationChange}
                        />
                        <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
                        <SettingRow
                            emoji="⏱️"
                            title="Default Unlock Duration"
                            subtitle={`${unlockDuration} minutes`}
                            onPress={handleDurationChange}
                        />
                    </Card>
                </Animated.View>

                {/* Appearance */}
                <Animated.View entering={FadeIn.delay(250).duration(400)} style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
                    <Card padding="none">
                        <SettingRow
                            emoji={mode === 'dark' ? '🌙' : '☀️'}
                            title="Dark Mode"
                            rightElement={
                                <Switch
                                    value={mode === 'dark'}
                                    onValueChange={toggleTheme}
                                    trackColor={{ false: colors.border, true: colors.accentLight }}
                                    thumbColor={colors.accent}
                                />
                            }
                        />
                    </Card>
                </Animated.View>

                {/* About */}
                <Animated.View entering={FadeIn.delay(300).duration(400)} style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
                    <Card padding="none">
                        <SettingRow
                            emoji="ℹ️"
                            title="Version"
                            subtitle="1.0.0"
                        />
                        <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
                        <SettingRow
                            emoji="🔒"
                            title="Privacy Policy"
                            onPress={() => { }}
                        />
                        <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
                        <SettingRow
                            emoji="📜"
                            title="Terms of Service"
                            onPress={() => { }}
                        />
                    </Card>
                </Animated.View>

                {/* Danger Zone */}
                <Animated.View entering={FadeIn.delay(350).duration(400)} style={styles.section}>
                    <Card padding="none">
                        <TouchableOpacity style={styles.dangerRow} onPress={handleClearData}>
                            <Text style={styles.dangerEmoji}>🗑️</Text>
                            <Text style={[styles.dangerText, { color: colors.error }]}>
                                Clear All Data
                            </Text>
                        </TouchableOpacity>
                    </Card>
                </Animated.View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={[styles.footerText, { color: colors.textTertiary }]}>
                        Made with 🙏 for believers everywhere
                    </Text>
                    <Text style={[styles.footerDisclaimer, { color: colors.textTertiary }]}>
                        This app supports your faith.{'\n'}
                        It does not replace prayer, scripture, or community.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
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
        paddingBottom: 40,
    },
    header: {
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
    },
    premiumCard: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    premiumEmoji: {
        fontSize: 32,
        marginRight: 16,
    },
    premiumInfo: {
        flex: 1,
    },
    premiumTitle: {
        fontSize: 17,
        fontWeight: '600',
        marginBottom: 2,
    },
    premiumSubtitle: {
        fontSize: 13,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '600',
        marginBottom: 12,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    statItem: {
        alignItems: 'center',
        padding: 8,
    },
    statEmoji: {
        fontSize: 24,
        marginBottom: 4,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '700',
    },
    statLabel: {
        fontSize: 12,
        marginTop: 2,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    settingEmoji: {
        fontSize: 22,
        marginRight: 14,
    },
    settingInfo: {
        flex: 1,
    },
    settingTitle: {
        fontSize: 15,
        fontWeight: '500',
    },
    settingSubtitle: {
        fontSize: 13,
        marginTop: 2,
    },
    chevron: {
        fontSize: 16,
    },
    divider: {
        height: 1,
        marginLeft: 52,
    },
    dangerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        justifyContent: 'center',
    },
    dangerEmoji: {
        fontSize: 18,
        marginRight: 8,
    },
    dangerText: {
        fontSize: 15,
        fontWeight: '500',
    },
    footer: {
        alignItems: 'center',
        paddingTop: 16,
    },
    footerText: {
        fontSize: 13,
        marginBottom: 12,
    },
    footerDisclaimer: {
        fontSize: 11,
        textAlign: 'center',
        lineHeight: 16,
    },
});
