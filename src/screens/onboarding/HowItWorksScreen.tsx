/**
 * How It Works Screen - Explains the prayer unlock flow
 */

import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
    withSequence,
    withSpring,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../../theme';
import { Button, Card } from '../../components';
import { OnboardingStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'HowItWorks'>;

interface StepCardProps {
    number: string;
    emoji: string;
    title: string;
    description: string;
    delay: number;
}

const StepCard: React.FC<StepCardProps> = ({ number, emoji, title, description, delay }) => {
    const { theme } = useTheme();
    const { colors, spacing, borderRadius } = theme;

    const opacity = useSharedValue(0);
    const translateX = useSharedValue(30);

    useEffect(() => {
        opacity.value = withDelay(delay, withTiming(1, { duration: 400 }));
        translateX.value = withDelay(delay, withSpring(0, { damping: 15 }));
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ translateX: translateX.value }],
    }));

    return (
        <Animated.View style={animatedStyle}>
            <Card style={styles.stepCard}>
                <View style={styles.stepHeader}>
                    <View style={[styles.stepNumber, { backgroundColor: colors.accentLight }]}>
                        <Text style={[styles.stepNumberText, { color: colors.accent }]}>{number}</Text>
                    </View>
                    <Text style={styles.stepEmoji}>{emoji}</Text>
                </View>
                <Text style={[styles.stepTitle, { color: colors.text }]}>{title}</Text>
                <Text style={[styles.stepDescription, { color: colors.textSecondary }]}>
                    {description}
                </Text>
            </Card>
        </Animated.View>
    );
};

export const HowItWorksScreen: React.FC = () => {
    const { theme } = useTheme();
    const { colors, spacing } = theme;
    const navigation = useNavigation<NavigationProp>();

    const headerOpacity = useSharedValue(0);

    useEffect(() => {
        headerOpacity.value = withDelay(100, withTiming(1, { duration: 400 }));
    }, []);

    const headerStyle = useAnimatedStyle(() => ({
        opacity: headerOpacity.value,
    }));

    const steps = [
        {
            number: '1',
            emoji: '🔐',
            title: 'Choose Apps to Lock',
            description: 'Select the apps that distract you most. Instagram, YouTube, games — you decide.',
        },
        {
            number: '2',
            emoji: '✋',
            title: 'Pause Before Opening',
            description: 'When you try to open a locked app, Prayer Lock gently asks you to pause.',
        },
        {
            number: '3',
            emoji: '🙏',
            title: 'Pray & Reflect',
            description: 'Take a moment to check in with God. Read a personalized prayer crafted for how you're feeling.',
    },
        {
            number: '4',
            emoji: '✨',
            title: 'Proceed With Intention',
            description: 'After praying, your app unlocks. Go forward mindfully, not impulsively.',
        },
    ];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Animated.View style={[styles.header, headerStyle]}>
                    <Text style={[styles.title, { color: colors.text }]}>
                        How It Works
                    </Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Simple. Respectful. Transformative.
                    </Text>
                </Animated.View>

                <View style={styles.stepsContainer}>
                    {steps.map((step, index) => (
                        <StepCard
                            key={step.number}
                            {...step}
                            delay={300 + index * 150}
                        />
                    ))}
                </View>

                <View style={[styles.note, { backgroundColor: colors.accentLight }]}>
                    <Text style={[styles.noteText, { color: colors.text }]}>
                        💡 This isn't about guilt or shame.{'\n'}
                        It's about creating space for what matters.
                    </Text>
                </View>
            </ScrollView>

            <View style={[styles.footer, { borderTopColor: colors.borderLight }]}>
                <Button
                    title="Continue"
                    onPress={() => navigation.navigate('Permissions')}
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
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 100,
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
    },
    stepsContainer: {
        gap: 16,
    },
    stepCard: {
        marginBottom: 0,
    },
    stepHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    stepNumber: {
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    stepNumberText: {
        fontSize: 14,
        fontWeight: '700',
    },
    stepEmoji: {
        fontSize: 24,
    },
    stepTitle: {
        fontSize: 17,
        fontWeight: '600',
        marginBottom: 6,
    },
    stepDescription: {
        fontSize: 14,
        lineHeight: 20,
    },
    note: {
        marginTop: 24,
        padding: 20,
        borderRadius: 16,
    },
    noteText: {
        fontSize: 15,
        fontWeight: '500',
        textAlign: 'center',
        lineHeight: 22,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        borderTopWidth: 1,
    },
});
