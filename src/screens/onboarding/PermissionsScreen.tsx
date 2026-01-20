/**
 * Permissions Screen - Request necessary Android permissions
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Alert,
    Linking,
    Platform,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
    withSpring,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../../theme';
import { Button, Card } from '../../components';
import { StorageService } from '../../services';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface PermissionItemProps {
    emoji: string;
    title: string;
    description: string;
    granted: boolean;
    onPress: () => void;
    delay: number;
}

const PermissionItem: React.FC<PermissionItemProps> = ({
    emoji,
    title,
    description,
    granted,
    onPress,
    delay,
}) => {
    const { theme } = useTheme();
    const { colors, borderRadius, spacing } = theme;

    const opacity = useSharedValue(0);
    const translateY = useSharedValue(20);

    useEffect(() => {
        opacity.value = withDelay(delay, withTiming(1, { duration: 400 }));
        translateY.value = withDelay(delay, withSpring(0, { damping: 15 }));
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ translateY: translateY.value }],
    }));

    return (
        <Animated.View style={animatedStyle}>
            <TouchableOpacity
                onPress={onPress}
                disabled={granted}
                activeOpacity={0.7}
            >
                <Card
                    style={[
                        styles.permissionCard,
                        granted && { borderColor: colors.success, borderWidth: 2 }
                    ]}
                >
                    <View style={styles.permissionHeader}>
                        <Text style={styles.permissionEmoji}>{emoji}</Text>
                        <View style={styles.permissionInfo}>
                            <Text style={[styles.permissionTitle, { color: colors.text }]}>
                                {title}
                            </Text>
                            <Text style={[styles.permissionDescription, { color: colors.textSecondary }]}>
                                {description}
                            </Text>
                        </View>
                        <View
                            style={[
                                styles.statusBadge,
                                { backgroundColor: granted ? colors.success : colors.accentLight }
                            ]}
                        >
                            <Text style={[styles.statusText, { color: granted ? '#fff' : colors.accent }]}>
                                {granted ? '✓' : 'Grant'}
                            </Text>
                        </View>
                    </View>
                </Card>
            </TouchableOpacity>
        </Animated.View>
    );
};

export const PermissionsScreen: React.FC = () => {
    const { theme } = useTheme();
    const { colors, spacing } = theme;
    const navigation = useNavigation<NavigationProp>();

    const [accessibilityGranted, setAccessibilityGranted] = useState(false);
    const [usageStatsGranted, setUsageStatsGranted] = useState(false);
    const [overlayGranted, setOverlayGranted] = useState(false);

    const allGranted = accessibilityGranted && usageStatsGranted && overlayGranted;

    const headerOpacity = useSharedValue(0);

    useEffect(() => {
        headerOpacity.value = withDelay(100, withTiming(1, { duration: 400 }));
        // In a real app, check actual permission status here
        // For demo, we'll simulate granting after tap
    }, []);

    const headerStyle = useAnimatedStyle(() => ({
        opacity: headerOpacity.value,
    }));

    const openAccessibilitySettings = () => {
        if (Platform.OS === 'android') {
            // In real implementation:
            // Linking.openSettings() or native module to open accessibility settings
            Alert.alert(
                'Accessibility Service',
                'This would open Android Accessibility Settings. Enable "Prayer Lock" in the list to allow app detection.',
                [
                    { text: 'Cancel', style: 'cancel' },
                    {
                        text: 'Simulate Grant',
                        onPress: () => setAccessibilityGranted(true)
                    }
                ]
            );
        }
    };

    const openUsageStatsSettings = () => {
        if (Platform.OS === 'android') {
            Alert.alert(
                'Usage Access',
                'This would open Usage Access Settings. Enable "Prayer Lock" to allow app usage tracking.',
                [
                    { text: 'Cancel', style: 'cancel' },
                    {
                        text: 'Simulate Grant',
                        onPress: () => setUsageStatsGranted(true)
                    }
                ]
            );
        }
    };

    const openOverlaySettings = () => {
        if (Platform.OS === 'android') {
            Alert.alert(
                'Display Over Apps',
                'This would open Overlay Settings. Enable "Prayer Lock" to show the prayer screen over other apps.',
                [
                    { text: 'Cancel', style: 'cancel' },
                    {
                        text: 'Simulate Grant',
                        onPress: () => setOverlayGranted(true)
                    }
                ]
            );
        }
    };

    const handleComplete = async () => {
        await StorageService.setOnboardingComplete(true);
        navigation.reset({
            index: 0,
            routes: [{ name: 'Main' }],
        });
    };

    const handleSkip = () => {
        Alert.alert(
            'Skip Permissions?',
            'Prayer Lock needs these permissions to work. You can grant them later in Settings.',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Skip Anyway', onPress: handleComplete }
            ]
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                <Animated.View style={[styles.header, headerStyle]}>
                    <Text style={[styles.title, { color: colors.text }]}>
                        Almost There
                    </Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Prayer Lock needs a few permissions to protect your apps
                    </Text>
                </Animated.View>

                <View style={styles.permissionsContainer}>
                    <PermissionItem
                        emoji="👁️"
                        title="Accessibility Service"
                        description="Detects when you open locked apps"
                        granted={accessibilityGranted}
                        onPress={openAccessibilitySettings}
                        delay={300}
                    />

                    <PermissionItem
                        emoji="📊"
                        title="Usage Access"
                        description="Tracks app usage for smart re-locking"
                        granted={usageStatsGranted}
                        onPress={openUsageStatsSettings}
                        delay={450}
                    />

                    <PermissionItem
                        emoji="📱"
                        title="Display Over Apps"
                        description="Shows prayer screen over locked apps"
                        granted={overlayGranted}
                        onPress={openOverlaySettings}
                        delay={600}
                    />
                </View>

                <View style={[styles.privacyNote, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.privacyIcon]}>🔒</Text>
                    <Text style={[styles.privacyText, { color: colors.textSecondary }]}>
                        Your data never leaves your device.{'\n'}
                        We don't track what you do in apps.
                    </Text>
                </View>
            </View>

            <View style={[styles.footer, { borderTopColor: colors.borderLight }]}>
                <Button
                    title={allGranted ? "Start Using Prayer Lock" : "Grant Permissions Above"}
                    onPress={handleComplete}
                    variant="accent"
                    size="large"
                    fullWidth
                    disabled={!allGranted}
                />

                <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
                    <Text style={[styles.skipText, { color: colors.textTertiary }]}>
                        Skip for now
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    header: {
        marginBottom: 32,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        lineHeight: 22,
    },
    permissionsContainer: {
        gap: 12,
    },
    permissionCard: {
        marginBottom: 0,
    },
    permissionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    permissionEmoji: {
        fontSize: 28,
        marginRight: 16,
    },
    permissionInfo: {
        flex: 1,
    },
    permissionTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    permissionDescription: {
        fontSize: 13,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        marginLeft: 12,
    },
    statusText: {
        fontSize: 13,
        fontWeight: '600',
    },
    privacyNote: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginTop: 24,
    },
    privacyIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    privacyText: {
        fontSize: 13,
        lineHeight: 18,
        flex: 1,
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
    },
    skipButton: {
        alignItems: 'center',
        marginTop: 16,
    },
    skipText: {
        fontSize: 14,
    },
});
