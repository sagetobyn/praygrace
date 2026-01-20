/**
 * Welcome Screen - First onboarding screen
 */

import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    StatusBar,
    Dimensions,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
    withSpring,
    Easing,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../../theme';
import { Button } from '../../components';
import { OnboardingStackParamList } from '../../navigation/types';

const { width } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'Welcome'>;

export const WelcomeScreen: React.FC = () => {
    const { theme } = useTheme();
    const { colors, spacing, typography } = theme;
    const navigation = useNavigation<NavigationProp>();

    const logoOpacity = useSharedValue(0);
    const logoScale = useSharedValue(0.8);
    const titleOpacity = useSharedValue(0);
    const titleTranslateY = useSharedValue(30);
    const subtitleOpacity = useSharedValue(0);
    const buttonOpacity = useSharedValue(0);
    const buttonTranslateY = useSharedValue(20);

    useEffect(() => {
        // Staggered entrance animation
        logoOpacity.value = withDelay(200, withTiming(1, { duration: 600 }));
        logoScale.value = withDelay(200, withSpring(1, { damping: 12 }));

        titleOpacity.value = withDelay(500, withTiming(1, { duration: 600 }));
        titleTranslateY.value = withDelay(500, withTiming(0, { duration: 600, easing: Easing.out(Easing.ease) }));

        subtitleOpacity.value = withDelay(800, withTiming(1, { duration: 600 }));

        buttonOpacity.value = withDelay(1100, withTiming(1, { duration: 400 }));
        buttonTranslateY.value = withDelay(1100, withTiming(0, { duration: 400 }));
    }, []);

    const logoStyle = useAnimatedStyle(() => ({
        opacity: logoOpacity.value,
        transform: [{ scale: logoScale.value }],
    }));

    const titleStyle = useAnimatedStyle(() => ({
        opacity: titleOpacity.value,
        transform: [{ translateY: titleTranslateY.value }],
    }));

    const subtitleStyle = useAnimatedStyle(() => ({
        opacity: subtitleOpacity.value,
    }));

    const buttonStyle = useAnimatedStyle(() => ({
        opacity: buttonOpacity.value,
        transform: [{ translateY: buttonTranslateY.value }],
    }));

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={theme.mode === 'dark' ? 'light-content' : 'dark-content'} />

            <View style={styles.content}>
                {/* Logo Section */}
                <Animated.View style={[styles.logoContainer, logoStyle]}>
                    <View style={[styles.logoCircle, { backgroundColor: colors.accentLight }]}>
                        <Text style={styles.logoEmoji}>🙏</Text>
                    </View>
                </Animated.View>

                {/* Title Section */}
                <Animated.View style={[styles.titleContainer, titleStyle]}>
                    <Text style={[styles.title, { color: colors.text, ...typography.ui.hero }]}>
                        Prayer Lock
                    </Text>
                </Animated.View>

                {/* Subtitle */}
                <Animated.View style={[styles.subtitleContainer, subtitleStyle]}>
                    <Text style={[styles.tagline, { color: colors.accent }]}>
                        Pause. Pray. Proceed.
                    </Text>
                    <Text style={[styles.description, { color: colors.textSecondary }]}>
                        Transform mindless scrolling into{'\n'}meaningful moments with God
                    </Text>
                </Animated.View>

                {/* CTA Button */}
                <Animated.View style={[styles.buttonContainer, buttonStyle]}>
                    <Button
                        title="Get Started"
                        onPress={() => navigation.navigate('HowItWorks')}
                        variant="accent"
                        size="large"
                        fullWidth
                    />

                    <Text style={[styles.privacyText, { color: colors.textTertiary }]}>
                        🔒 Your data stays on your device
                    </Text>
                </Animated.View>
            </View>

            {/* Decorative gradient */}
            <View
                style={[
                    styles.gradientOverlay,
                    { backgroundColor: colors.accentLight, opacity: 0.3 }
                ]}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
        zIndex: 1,
    },
    logoContainer: {
        marginBottom: 32,
    },
    logoCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoEmoji: {
        fontSize: 56,
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        textAlign: 'center',
    },
    subtitleContainer: {
        alignItems: 'center',
        marginBottom: 48,
    },
    tagline: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 12,
        letterSpacing: 1,
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 24,
    },
    buttonContainer: {
        width: '100%',
        alignItems: 'center',
    },
    privacyText: {
        marginTop: 16,
        fontSize: 13,
    },
    gradientOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 200,
        borderTopLeftRadius: 100,
        borderTopRightRadius: 100,
    },
});
