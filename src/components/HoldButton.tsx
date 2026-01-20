/**
 * HoldButton - Prayer verification button requiring sustained press
 */

import React, { useRef, useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
    withSpring,
    runOnJS,
    Easing,
} from 'react-native-reanimated';
import { useTheme } from '../theme';

interface HoldButtonProps {
    holdDuration?: number; // in milliseconds
    onComplete: () => void;
    label?: string;
    completedLabel?: string;
}

export const HoldButton: React.FC<HoldButtonProps> = ({
    holdDuration = 6000, // 6 seconds default
    onComplete,
    label = "Hold to confirm you've prayed",
    completedLabel = "Prayer confirmed ✓",
}) => {
    const { theme } = useTheme();
    const { colors, borderRadius, spacing } = theme;

    const [completed, setCompleted] = useState(false);
    const [isHolding, setIsHolding] = useState(false);
    const progress = useSharedValue(0);
    const scale = useSharedValue(1);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    const handleComplete = useCallback(() => {
        setCompleted(true);
        onComplete();
    }, [onComplete]);

    const handlePressIn = () => {
        if (completed) return;

        setIsHolding(true);
        scale.value = withSpring(0.98, { damping: 15 });
        progress.value = withTiming(1, {
            duration: holdDuration,
            easing: Easing.linear,
        });

        timerRef.current = setTimeout(() => {
            runOnJS(handleComplete)();
        }, holdDuration);
    };

    const handlePressOut = () => {
        if (completed) return;

        setIsHolding(false);
        scale.value = withSpring(1, { damping: 15 });
        progress.value = withTiming(0, { duration: 200 });

        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    };

    const progressStyle = useAnimatedStyle(() => ({
        width: `${progress.value * 100}%`,
    }));

    const buttonStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <Animated.View style={[styles.container, buttonStyle]}>
            <Pressable
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                disabled={completed}
                style={[
                    styles.button,
                    {
                        backgroundColor: completed ? colors.success : colors.surface,
                        borderRadius: borderRadius.xl,
                        borderWidth: 2,
                        borderColor: completed ? colors.success : colors.accent,
                        paddingVertical: spacing.lg,
                        paddingHorizontal: spacing.xl,
                    },
                ]}
            >
                {/* Progress fill */}
                <Animated.View
                    style={[
                        styles.progressFill,
                        {
                            backgroundColor: colors.accentLight,
                            borderRadius: borderRadius.xl - 2,
                        },
                        progressStyle,
                    ]}
                />

                {/* Button content */}
                <View style={styles.content}>
                    <Text
                        style={[
                            styles.label,
                            {
                                color: completed ? colors.background : colors.text,
                                opacity: isHolding ? 0.8 : 1,
                            },
                        ]}
                    >
                        {completed ? completedLabel : label}
                    </Text>

                    {!completed && (
                        <Text
                            style={[
                                styles.hint,
                                { color: colors.textSecondary },
                            ]}
                        >
                            {isHolding ? 'Keep holding...' : `Hold for ${holdDuration / 1000} seconds`}
                        </Text>
                    )}
                </View>
            </Pressable>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    button: {
        position: 'relative',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressFill: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
    },
    content: {
        zIndex: 1,
        alignItems: 'center',
    },
    label: {
        fontSize: 17,
        fontWeight: '600',
        textAlign: 'center',
    },
    hint: {
        fontSize: 13,
        marginTop: 4,
    },
});
