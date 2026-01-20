/**
 * PrayerText - Sacred prayer display component
 */

import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
    withDelay,
    Easing,
} from 'react-native-reanimated';
import { useTheme } from '../theme';

interface PrayerTextProps {
    text: string;
    reflection?: string;
}

export const PrayerText: React.FC<PrayerTextProps> = ({ text, reflection }) => {
    const { theme } = useTheme();
    const { colors, spacing, typography } = theme;

    const opacity = useSharedValue(0);
    const translateY = useSharedValue(20);

    useEffect(() => {
        opacity.value = withDelay(
            300,
            withTiming(1, { duration: 800, easing: Easing.out(Easing.ease) })
        );
        translateY.value = withDelay(
            300,
            withTiming(0, { duration: 800, easing: Easing.out(Easing.ease) })
        );
    }, [text]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ translateY: translateY.value }],
    }));

    // Split prayer into lines for natural rhythm
    const lines = text.split('\n').filter(line => line.trim());

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            <View style={[styles.prayerContainer, { paddingHorizontal: spacing.lg }]}>
                {lines.map((line, index) => (
                    <Text
                        key={index}
                        style={[
                            styles.prayerLine,
                            {
                                color: colors.text,
                                fontFamily: typography.prayer.fontFamily,
                                ...typography.prayer.medium,
                                marginBottom: spacing.sm,
                            },
                        ]}
                    >
                        {line.trim()}
                    </Text>
                ))}
            </View>

            {reflection && (
                <View
                    style={[
                        styles.reflectionContainer,
                        {
                            marginTop: spacing.xl,
                            paddingTop: spacing.lg,
                            borderTopWidth: 1,
                            borderTopColor: colors.borderLight,
                        },
                    ]}
                >
                    <Text
                        style={[
                            styles.reflection,
                            {
                                color: colors.textSecondary,
                                fontFamily: typography.prayer.fontFamily,
                                fontStyle: 'italic',
                                fontSize: 16,
                            },
                        ]}
                    >
                        {reflection}
                    </Text>
                </View>
            )}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    prayerContainer: {
        alignItems: 'center',
    },
    prayerLine: {
        textAlign: 'center',
    },
    reflectionContainer: {
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    reflection: {
        textAlign: 'center',
    },
});
