/**
 * App Selection Screen - Choose apps to lock
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    FlatList,
    TouchableOpacity,
    TextInput,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../theme';
import { Card, Button } from '../components';
import { StorageService, BlockedApp } from '../services';
import { RootStackParamList } from '../navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface AppItem {
    packageName: string;
    appName: string;
    emoji: string;
    category: string;
}

// Mock list of popular apps
const POPULAR_APPS: AppItem[] = [
    { packageName: 'com.instagram.android', appName: 'Instagram', emoji: '📸', category: 'Social' },
    { packageName: 'com.google.android.youtube', appName: 'YouTube', emoji: '▶️', category: 'Video' },
    { packageName: 'com.twitter.android', appName: 'X (Twitter)', emoji: '🐦', category: 'Social' },
    { packageName: 'com.facebook.katana', appName: 'Facebook', emoji: '👤', category: 'Social' },
    { packageName: 'com.zhiliaoapp.musically', appName: 'TikTok', emoji: '🎵', category: 'Video' },
    { packageName: 'com.snapchat.android', appName: 'Snapchat', emoji: '👻', category: 'Social' },
    { packageName: 'com.reddit.frontpage', appName: 'Reddit', emoji: '🤖', category: 'Social' },
    { packageName: 'com.pinterest', appName: 'Pinterest', emoji: '📌', category: 'Social' },
    { packageName: 'com.linkedin.android', appName: 'LinkedIn', emoji: '💼', category: 'Social' },
    { packageName: 'com.android.chrome', appName: 'Chrome', emoji: '🌐', category: 'Browser' },
    { packageName: 'com.netflix.mediaclient', appName: 'Netflix', emoji: '🎬', category: 'Video' },
    { packageName: 'com.amazon.avod', appName: 'Prime Video', emoji: '🎥', category: 'Video' },
    { packageName: 'games.generic', appName: 'Games', emoji: '🎮', category: 'Gaming' },
    { packageName: 'news.generic', appName: 'News Apps', emoji: '📰', category: 'News' },
];

export const AppSelectionScreen: React.FC = () => {
    const { theme } = useTheme();
    const { colors, spacing, borderRadius } = theme;
    const navigation = useNavigation<NavigationProp>();

    const [blockedApps, setBlockedApps] = useState<Set<string>>(new Set());
    const [searchQuery, setSearchQuery] = useState('');
    const [isPremium, setIsPremium] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const apps = await StorageService.getBlockedApps();
        const premium = await StorageService.isPremium();
        setBlockedApps(new Set(apps.map(a => a.packageName)));
        setIsPremium(premium);
    };

    const toggleApp = async (app: AppItem) => {
        const newBlocked = new Set(blockedApps);

        if (newBlocked.has(app.packageName)) {
            newBlocked.delete(app.packageName);
            await StorageService.removeBlockedApp(app.packageName);
        } else {
            // Check free tier limit
            if (!isPremium && newBlocked.size >= 2) {
                navigation.navigate('Premium');
                return;
            }

            newBlocked.add(app.packageName);
            await StorageService.addBlockedApp({
                packageName: app.packageName,
                appName: app.appName,
                blockedAt: Date.now(),
            });
        }

        setBlockedApps(newBlocked);
    };

    const filteredApps = POPULAR_APPS.filter(app =>
        app.appName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDone = () => {
        navigation.goBack();
    };

    const renderAppItem = ({ item, index }: { item: AppItem; index: number }) => {
        const isBlocked = blockedApps.has(item.packageName);

        return (
            <Animated.View entering={FadeInDown.delay(index * 30).duration(300)}>
                <TouchableOpacity
                    onPress={() => toggleApp(item)}
                    activeOpacity={0.7}
                >
                    <Card
                        style={[
                            styles.appCard,
                            isBlocked && { borderColor: colors.accent, borderWidth: 2 },
                        ]}
                    >
                        <View style={styles.appInfo}>
                            <View style={[styles.appIcon, { backgroundColor: colors.accentLight }]}>
                                <Text style={styles.appEmoji}>{item.emoji}</Text>
                            </View>
                            <View style={styles.appDetails}>
                                <Text style={[styles.appName, { color: colors.text }]}>
                                    {item.appName}
                                </Text>
                                <Text style={[styles.appCategory, { color: colors.textSecondary }]}>
                                    {item.category}
                                </Text>
                            </View>
                        </View>
                        <View
                            style={[
                                styles.checkbox,
                                {
                                    backgroundColor: isBlocked ? colors.accent : colors.surface,
                                    borderColor: isBlocked ? colors.accent : colors.border,
                                },
                            ]}
                        >
                            {isBlocked && (
                                <Text style={styles.checkmark}>✓</Text>
                            )}
                        </View>
                    </Card>
                </TouchableOpacity>
            </Animated.View>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={[styles.closeButton, { color: colors.text }]}>✕</Text>
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: colors.text }]}>Select Apps</Text>
                    <View style={{ width: 24 }} />
                </View>

                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                    Choose apps to protect with prayer
                </Text>

                {!isPremium && (
                    <View style={[styles.limitBadge, { backgroundColor: colors.accentLight }]}>
                        <Text style={[styles.limitText, { color: colors.accent }]}>
                            {blockedApps.size}/2 apps • Free tier
                        </Text>
                    </View>
                )}

                {/* Search */}
                <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={styles.searchIcon}>🔍</Text>
                    <TextInput
                        style={[styles.searchInput, { color: colors.text }]}
                        placeholder="Search apps..."
                        placeholderTextColor={colors.textTertiary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </Animated.View>

            {/* App List */}
            <FlatList
                data={filteredApps}
                keyExtractor={(item) => item.packageName}
                renderItem={renderAppItem}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            {/* Done Button */}
            <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.borderLight }]}>
                <Button
                    title={`Done (${blockedApps.size} selected)`}
                    onPress={handleDone}
                    variant="accent"
                    size="large"
                    fullWidth
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 16,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    closeButton: {
        fontSize: 24,
        fontWeight: '300',
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
    },
    subtitle: {
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 12,
    },
    limitBadge: {
        alignSelf: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        marginBottom: 16,
    },
    limitText: {
        fontSize: 12,
        fontWeight: '600',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
    },
    searchIcon: {
        fontSize: 16,
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        padding: 0,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    appCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    appInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    appIcon: {
        width: 44,
        height: 44,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    appEmoji: {
        fontSize: 22,
    },
    appDetails: {
        flex: 1,
    },
    appName: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 2,
    },
    appCategory: {
        fontSize: 12,
    },
    checkbox: {
        width: 26,
        height: 26,
        borderRadius: 13,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkmark: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '700',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        borderTopWidth: 1,
    },
});
