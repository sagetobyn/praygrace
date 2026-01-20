/**
 * Schedule Screen - Manage lock schedules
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
} from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useFocusEffect } from '@react-navigation/native';

import { useTheme } from '../theme';
import { Card, Button } from '../components';
import { StorageService, Schedule, LockMode } from '../services';

export const ScheduleScreen: React.FC = () => {
    const { theme } = useTheme();
    const { colors, spacing, borderRadius } = theme;

    const [lockMode, setLockMode] = useState<LockMode>('always');
    const [schedules, setSchedules] = useState<Schedule[]>([]);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const loadData = async () => {
        const mode = await StorageService.getLockMode();
        const saved = await StorageService.getSchedules();
        setLockMode(mode);
        setSchedules(saved);
    };

    const handleModeChange = async (mode: LockMode) => {
        await StorageService.setLockMode(mode);
        setLockMode(mode);
    };

    const lockModes: { mode: LockMode; label: string; description: string; emoji: string }[] = [
        {
            mode: 'always',
            label: 'Always On',
            description: 'Protection is always active',
            emoji: '🛡️',
        },
        {
            mode: 'scheduled',
            label: 'Scheduled',
            description: 'Active during set times',
            emoji: '📅',
        },
        {
            mode: 'focus',
            label: 'Focus Sessions',
            description: 'Timed focus blocks',
            emoji: '⏱️',
        },
        {
            mode: 'off',
            label: 'Off',
            description: 'Protection disabled',
            emoji: '💤',
        },
    ];

    const focusSessions = [
        { duration: 25, label: '25 min', description: 'Pomodoro' },
        { duration: 50, label: '50 min', description: 'Deep work' },
        { duration: 90, label: '90 min', description: 'Flow state' },
    ];

    const defaultSchedules: { name: string; emoji: string; start: string; end: string }[] = [
        { name: 'Morning Devotion', emoji: '🌅', start: '05:00', end: '08:00' },
        { name: 'Work Hours', emoji: '💼', start: '09:00', end: '17:00' },
        { name: 'Night Detox', emoji: '🌙', start: '21:00', end: '23:59' },
    ];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
                    <Text style={[styles.title, { color: colors.text }]}>Schedule</Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Control when protection is active
                    </Text>
                </Animated.View>

                {/* Lock Mode Selection */}
                <Animated.View entering={FadeIn.delay(100).duration(400)} style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>
                        Lock Mode
                    </Text>

                    <View style={styles.modesGrid}>
                        {lockModes.map((item) => (
                            <TouchableOpacity
                                key={item.mode}
                                onPress={() => handleModeChange(item.mode)}
                                activeOpacity={0.7}
                            >
                                <Card
                                    style={[
                                        styles.modeCard,
                                        lockMode === item.mode && {
                                            borderColor: colors.accent,
                                            borderWidth: 2,
                                        },
                                    ]}
                                >
                                    <Text style={styles.modeEmoji}>{item.emoji}</Text>
                                    <Text style={[styles.modeLabel, { color: colors.text }]}>
                                        {item.label}
                                    </Text>
                                    <Text style={[styles.modeDescription, { color: colors.textSecondary }]}>
                                        {item.description}
                                    </Text>
                                </Card>
                            </TouchableOpacity>
                        ))}
                    </View>
                </Animated.View>

                {/* Focus Sessions (shown when focus mode) */}
                {lockMode === 'focus' && (
                    <Animated.View entering={FadeIn.duration(300)} style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>
                            Start a Focus Session
                        </Text>

                        <View style={styles.sessionsRow}>
                            {focusSessions.map((session) => (
                                <TouchableOpacity
                                    key={session.duration}
                                    style={[
                                        styles.sessionCard,
                                        { backgroundColor: colors.surface, borderColor: colors.border },
                                    ]}
                                    activeOpacity={0.7}
                                >
                                    <Text style={[styles.sessionDuration, { color: colors.text }]}>
                                        {session.label}
                                    </Text>
                                    <Text style={[styles.sessionLabel, { color: colors.textSecondary }]}>
                                        {session.description}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </Animated.View>
                )}

                {/* Scheduled Times (shown when scheduled mode) */}
                {lockMode === 'scheduled' && (
                    <Animated.View entering={FadeIn.duration(300)} style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>
                            Scheduled Blocks
                        </Text>

                        {defaultSchedules.map((schedule, index) => (
                            <Card key={schedule.name} style={styles.scheduleCard}>
                                <View style={styles.scheduleRow}>
                                    <Text style={styles.scheduleEmoji}>{schedule.emoji}</Text>
                                    <View style={styles.scheduleInfo}>
                                        <Text style={[styles.scheduleName, { color: colors.text }]}>
                                            {schedule.name}
                                        </Text>
                                        <Text style={[styles.scheduleTime, { color: colors.textSecondary }]}>
                                            {schedule.start} - {schedule.end}
                                        </Text>
                                    </View>
                                    <Switch
                                        value={true}
                                        onValueChange={() => { }}
                                        trackColor={{ false: colors.border, true: colors.accentLight }}
                                        thumbColor={colors.accent}
                                    />
                                </View>
                            </Card>
                        ))}

                        <TouchableOpacity
                            style={[styles.addButton, { borderColor: colors.border }]}
                        >
                            <Text style={[styles.addButtonText, { color: colors.accent }]}>
                                + Add Custom Schedule
                            </Text>
                        </TouchableOpacity>
                    </Animated.View>
                )}

                {/* Premium Banner */}
                <Animated.View entering={FadeIn.delay(200).duration(400)}>
                    <Card
                        style={[styles.premiumBanner, { backgroundColor: colors.accentLight }]}
                        padding="large"
                    >
                        <Text style={styles.premiumEmoji}>✨</Text>
                        <Text style={[styles.premiumTitle, { color: colors.text }]}>
                            Unlock Advanced Schedules
                        </Text>
                        <Text style={[styles.premiumDescription, { color: colors.textSecondary }]}>
                            Create unlimited custom schedules with Premium
                        </Text>
                        <Button
                            title="Learn More"
                            onPress={() => { }}
                            variant="accent"
                            size="small"
                            style={{ marginTop: 12 }}
                        />
                    </Card>
                </Animated.View>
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
        paddingBottom: 32,
    },
    header: {
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 15,
    },
    section: {
        marginBottom: 28,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '600',
        marginBottom: 12,
    },
    modesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    modeCard: {
        width: '47%',
        alignItems: 'center',
        paddingVertical: 16,
    },
    modeEmoji: {
        fontSize: 28,
        marginBottom: 8,
    },
    modeLabel: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 4,
    },
    modeDescription: {
        fontSize: 11,
        textAlign: 'center',
    },
    sessionsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    sessionCard: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 20,
        borderRadius: 12,
        borderWidth: 1,
    },
    sessionDuration: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 4,
    },
    sessionLabel: {
        fontSize: 12,
    },
    scheduleCard: {
        marginBottom: 10,
    },
    scheduleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    scheduleEmoji: {
        fontSize: 24,
        marginRight: 14,
    },
    scheduleInfo: {
        flex: 1,
    },
    scheduleName: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 2,
    },
    scheduleTime: {
        fontSize: 13,
    },
    addButton: {
        paddingVertical: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderStyle: 'dashed',
        alignItems: 'center',
        marginTop: 4,
    },
    addButtonText: {
        fontSize: 14,
        fontWeight: '500',
    },
    premiumBanner: {
        alignItems: 'center',
    },
    premiumEmoji: {
        fontSize: 32,
        marginBottom: 8,
    },
    premiumTitle: {
        fontSize: 17,
        fontWeight: '600',
        marginBottom: 4,
    },
    premiumDescription: {
        fontSize: 13,
        textAlign: 'center',
    },
});
