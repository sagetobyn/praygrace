/**
 * Prayer Flow Screen - The heart of the app
 * Complete prayer experience from check-in to unlock
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    Dimensions,
    TouchableOpacity,
    BackHandler,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
    withSpring,
    withSequence,
    FadeIn,
    FadeOut,
    SlideInRight,
    SlideOutLeft,
    Easing,
} from 'react-native-reanimated';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../theme';
import { OptionChip, HoldButton, PrayerText, Button } from '../components';
import {
    PrayerService,
    RelationshipWithGod,
    CurrentFeeling,
    GeneratedPrayer,
    StorageService,
} from '../services';
import { RootStackParamList } from '../navigation';

const { width, height } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'PrayerFlow'>;
type RouteType = RouteProp<RootStackParamList, 'PrayerFlow'>;

type FlowStep = 'relationship' | 'feeling' | 'prayer' | 'verification' | 'complete';

export const PrayerFlowScreen: React.FC = () => {
    const { theme } = useTheme();
    const { colors, spacing, borderRadius } = theme;
    const navigation = useNavigation<NavigationProp>();
    const route = useRoute<RouteType>();

    const [step, setStep] = useState<FlowStep>('relationship');
    const [relationship, setRelationship] = useState<RelationshipWithGod | null>(null);
    const [feeling, setFeeling] = useState<CurrentFeeling | null>(null);
    const [prayer, setPrayer] = useState<GeneratedPrayer | null>(null);
    const [unlockDuration, setUnlockDuration] = useState<number>(30);

    const backgroundOpacity = useSharedValue(0);
    const contentOpacity = useSharedValue(1);

    // Disable back button during prayer flow
    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            if (step !== 'complete') {
                // Optionally show a confirmation dialog
                return true; // Prevent default back behavior
            }
            return false;
        });
        return () => backHandler.remove();
    }, [step]);

    useEffect(() => {
        backgroundOpacity.value = withTiming(1, { duration: 600 });
    }, []);

    const handleRelationshipSelect = (value: RelationshipWithGod) => {
        setRelationship(value);
        setTimeout(() => setStep('feeling'), 300);
    };

    const handleFeelingSelect = (value: CurrentFeeling) => {
        setFeeling(value);

        // Generate prayer
        const generatedPrayer = PrayerService.generatePrayer({
            relationshipWithGod: relationship!,
            currentFeeling: value,
        });
        setPrayer(generatedPrayer);

        setTimeout(() => setStep('prayer'), 300);
    };

    const handlePrayerComplete = () => {
        setStep('verification');
    };

    const handleVerificationComplete = async () => {
        // Save prayer to history
        await StorageService.addPrayerEntry({
            id: Date.now().toString(),
            timestamp: Date.now(),
            relationshipWithGod: relationship!,
            currentFeeling: feeling!,
            prayerText: prayer?.text || '',
            unlockedApps: route.params?.blockedApp ? [route.params.blockedApp] : [],
            unlockDuration,
        });

        await StorageService.incrementPrayerCount();

        setStep('complete');
    };

    const handleDismiss = () => {
        navigation.goBack();
    };

    const backgroundStyle = useAnimatedStyle(() => ({
        opacity: backgroundOpacity.value,
    }));

    const relationshipOptions = PrayerService.getRelationshipOptions();
    const feelingOptions = PrayerService.getFeelingOptions();
    const durationOptions = PrayerService.getUnlockDurationOptions();

    return (
        <Animated.View style={[styles.container, { backgroundColor: colors.background }, backgroundStyle]}>
            <SafeAreaView style={styles.safeArea}>
                {/* Progress Indicator */}
                {step !== 'complete' && (
                    <View style={styles.progressContainer}>
                        {(['relationship', 'feeling', 'prayer', 'verification'] as FlowStep[]).map((s, index) => (
                            <View
                                key={s}
                                style={[
                                    styles.progressDot,
                                    {
                                        backgroundColor:
                                            step === s ? colors.accent :
                                                ['relationship', 'feeling', 'prayer', 'verification'].indexOf(step) > index
                                                    ? colors.accent
                                                    : colors.border,
                                        width: step === s ? 24 : 8,
                                    },
                                ]}
                            />
                        ))}
                    </View>
                )}

                <View style={styles.content}>
                    {/* Step 1: Relationship with God */}
                    {step === 'relationship' && (
                        <Animated.View
                            entering={FadeIn.duration(400)}
                            exiting={SlideOutLeft.duration(300)}
                            style={styles.stepContainer}
                        >
                            <Text style={[styles.stepTitle, { color: colors.text }]}>
                                How is your relationship{'\n'}with God today?
                            </Text>
                            <Text style={[styles.stepSubtitle, { color: colors.textSecondary }]}>
                                Be honest. No judgment here.
                            </Text>

                            <View style={styles.optionsGrid}>
                                {relationshipOptions.map((option) => (
                                    <OptionChip
                                        key={option.value}
                                        label={option.label}
                                        emoji={option.emoji}
                                        selected={relationship === option.value}
                                        onPress={() => handleRelationshipSelect(option.value)}
                                        style={styles.optionChip}
                                    />
                                ))}
                            </View>
                        </Animated.View>
                    )}

                    {/* Step 2: Current Feeling */}
                    {step === 'feeling' && (
                        <Animated.View
                            entering={SlideInRight.duration(300)}
                            exiting={SlideOutLeft.duration(300)}
                            style={styles.stepContainer}
                        >
                            <Text style={[styles.stepTitle, { color: colors.text }]}>
                                How are you feeling{'\n'}right now?
                            </Text>
                            <Text style={[styles.stepSubtitle, { color: colors.textSecondary }]}>
                                Name what's present in your heart.
                            </Text>

                            <View style={styles.feelingsGrid}>
                                {feelingOptions.map((option) => (
                                    <OptionChip
                                        key={option.value}
                                        label={option.label}
                                        emoji={option.emoji}
                                        selected={feeling === option.value}
                                        onPress={() => handleFeelingSelect(option.value)}
                                        style={styles.feelingChip}
                                    />
                                ))}
                            </View>
                        </Animated.View>
                    )}

                    {/* Step 3: Prayer Display */}
                    {step === 'prayer' && prayer && (
                        <Animated.View
                            entering={FadeIn.duration(500)}
                            exiting={FadeOut.duration(300)}
                            style={styles.prayerContainer}
                        >
                            <View style={styles.prayerHeader}>
                                <View style={[styles.candleGlow, { backgroundColor: colors.accentLight }]} />
                                <Text style={styles.prayerIcon}>🕯️</Text>
                            </View>

                            <PrayerText text={prayer.text} reflection={prayer.reflection} />

                            <View style={styles.prayerActions}>
                                <HoldButton
                                    holdDuration={6000}
                                    onComplete={handlePrayerComplete}
                                    label="Hold to confirm you've prayed"
                                    completedLabel="Prayer confirmed ✓"
                                />
                            </View>
                        </Animated.View>
                    )}

                    {/* Step 4: Verification / Duration Selection */}
                    {step === 'verification' && (
                        <Animated.View
                            entering={FadeIn.duration(400)}
                            exiting={FadeOut.duration(300)}
                            style={styles.stepContainer}
                        >
                            <Text style={styles.checkmark}>✓</Text>
                            <Text style={[styles.stepTitle, { color: colors.text }]}>
                                Prayer Completed
                            </Text>
                            <Text style={[styles.stepSubtitle, { color: colors.textSecondary }]}>
                                How long would you like to unlock?
                            </Text>

                            <View style={styles.durationOptions}>
                                {durationOptions.map((option) => (
                                    <TouchableOpacity
                                        key={option.value}
                                        style={[
                                            styles.durationOption,
                                            {
                                                backgroundColor: unlockDuration === option.value
                                                    ? colors.accent
                                                    : colors.surface,
                                                borderColor: unlockDuration === option.value
                                                    ? colors.accent
                                                    : colors.border,
                                            },
                                        ]}
                                        onPress={() => setUnlockDuration(option.value)}
                                    >
                                        <Text
                                            style={[
                                                styles.durationText,
                                                {
                                                    color: unlockDuration === option.value
                                                        ? colors.background
                                                        : colors.text,
                                                },
                                            ]}
                                        >
                                            {option.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <Button
                                title="Unlock & Proceed"
                                onPress={handleVerificationComplete}
                                variant="accent"
                                size="large"
                                fullWidth
                                style={{ marginTop: 32 }}
                            />
                        </Animated.View>
                    )}

                    {/* Step 5: Complete */}
                    {step === 'complete' && (
                        <Animated.View
                            entering={FadeIn.duration(500)}
                            style={styles.completeContainer}
                        >
                            <Text style={styles.completeEmoji}>✨</Text>
                            <Text style={[styles.completeTitle, { color: colors.text }]}>
                                Go with intention.
                            </Text>
                            <Text style={[styles.completeSubtitle, { color: colors.textSecondary }]}>
                                Your apps are unlocked for {unlockDuration === -1 ? 'the session' : `${unlockDuration} minutes`}.
                            </Text>

                            <Button
                                title="Continue"
                                onPress={handleDismiss}
                                variant="ghost"
                                size="large"
                                style={{ marginTop: 48 }}
                            />
                        </Animated.View>
                    )}
                </View>
            </SafeAreaView>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 16,
        paddingBottom: 8,
        gap: 8,
    },
    progressDot: {
        height: 8,
        borderRadius: 4,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    stepContainer: {
        alignItems: 'center',
    },
    stepTitle: {
        fontSize: 26,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 12,
        lineHeight: 34,
    },
    stepSubtitle: {
        fontSize: 15,
        textAlign: 'center',
        marginBottom: 40,
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 12,
    },
    optionChip: {
        minWidth: 140,
    },
    feelingsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 10,
        maxWidth: 340,
    },
    feelingChip: {
        minWidth: 100,
    },
    prayerContainer: {
        alignItems: 'center',
        paddingVertical: 24,
    },
    prayerHeader: {
        alignItems: 'center',
        marginBottom: 40,
    },
    candleGlow: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        opacity: 0.5,
    },
    prayerIcon: {
        fontSize: 48,
    },
    prayerActions: {
        width: '100%',
        marginTop: 48,
        paddingHorizontal: 16,
    },
    checkmark: {
        fontSize: 64,
        marginBottom: 16,
    },
    durationOptions: {
        width: '100%',
        gap: 12,
        marginTop: 8,
    },
    durationOption: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 12,
        borderWidth: 1,
        alignItems: 'center',
    },
    durationText: {
        fontSize: 16,
        fontWeight: '500',
    },
    completeContainer: {
        alignItems: 'center',
    },
    completeEmoji: {
        fontSize: 72,
        marginBottom: 24,
    },
    completeTitle: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 12,
    },
    completeSubtitle: {
        fontSize: 16,
        textAlign: 'center',
    },
});
