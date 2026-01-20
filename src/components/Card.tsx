/**
 * Card Component - Surface container
 */

import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme';

interface CardProps {
    children: ReactNode;
    elevated?: boolean;
    style?: ViewStyle;
    padding?: 'none' | 'small' | 'medium' | 'large';
}

export const Card: React.FC<CardProps> = ({
    children,
    elevated = false,
    style,
    padding = 'medium',
}) => {
    const { theme } = useTheme();
    const { colors, borderRadius, spacing, shadows } = theme;

    const getPadding = () => {
        switch (padding) {
            case 'none':
                return 0;
            case 'small':
                return spacing.sm;
            case 'medium':
                return spacing.md;
            case 'large':
                return spacing.lg;
            default:
                return spacing.md;
        }
    };

    return (
        <View
            style={[
                styles.card,
                {
                    backgroundColor: elevated ? colors.surfaceElevated : colors.surface,
                    borderRadius: borderRadius.lg,
                    padding: getPadding(),
                    borderWidth: 1,
                    borderColor: colors.borderLight,
                    ...(elevated ? shadows.medium : {}),
                },
                style,
            ]}
        >
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        overflow: 'hidden',
    },
});
