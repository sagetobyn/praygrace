/**
 * OptionChip - Selectable chip for check-in options
 */

import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ViewStyle,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../theme';

interface OptionChipProps {
    label: string;
    emoji?: string;
    selected: boolean;
    onPress: () => void;
    style?: ViewStyle;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const OptionChip: React.FC<OptionChipProps> = ({
    label,
    emoji,
    selected,
    onPress,
    style,
}) => {
    const { theme } = useTheme();
    const { colors, borderRadius, spacing } = theme;

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            {
                scale: withSpring(selected ? 1.02 : 1, {
                    damping: 15,
                    stiffness: 200,
                }),
            },
        ],
        backgroundColor: withTiming(
            selected ? colors.accent : colors.surface,
            { duration: 200 }
        ),
        borderColor: withTiming(
            selected ? colors.accent : colors.border,
            { duration: 200 }
        ),
    }));

    return (
        <AnimatedTouchable
            onPress={onPress}
            activeOpacity={0.7}
            style={[
                styles.chip,
                {
                    borderRadius: borderRadius.lg,
                    paddingVertical: spacing.sm,
                    paddingHorizontal: spacing.md,
                    borderWidth: 1.5,
                },
                animatedStyle,
                style,
            ]}
        >
            {emoji && <Text style={styles.emoji}>{emoji}</Text>}
            <Text
                style={[
                    styles.label,
                    {
                        color: selected ? colors.background : colors.text,
                        fontWeight: selected ? '600' : '400',
                    },
                ]}
            >
                {label}
            </Text>
        </AnimatedTouchable>
    );
};

const styles = StyleSheet.create({
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 100,
    },
    emoji: {
        fontSize: 18,
        marginRight: 8,
    },
    label: {
        fontSize: 15,
    },
});
