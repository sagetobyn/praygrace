/**
 * Premium Screen - Subscription UI
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../theme';
import { Card, Button } from '../components';
import { StorageService } from '../services';
import { RootStackParamList } from '../navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type PlanType = 'weekly' | 'yearly';

export const PremiumScreen: React.FC = () => {
    const { theme } = useTheme();
    const { colors, spacing, borderRadius } = theme;
    const navigation = useNavigation<NavigationProp>();

    const [selectedPlan, setSelectedPlan] = useState<PlanType>('yearly');
    const [loading, setLoading] = useState(false);

    const features = [
        { emoji: '📱', title: 'Unlimited Apps', description: 'Protect as many apps as you need' },
        { emoji: '🙏', title: 'Unlimited Prayers', description: 'No daily limits on prayer generations' },
        { emoji: '📅', title: 'Advanced Schedules', description: 'Create custom lock schedules' },
        { emoji: '🗣️', title: 'Voice Prayer', description: 'Speak your prayers aloud (coming soon)' },
        { emoji: '📊', title: 'Prayer History', description: 'Track your spiritual journey' },
        { emoji: '🔥', title: 'Prayer Streaks', description: 'Build consistent prayer habits' },
    ];

    const handlePurchase = async () => {
        setLoading(true);

        // In real app, this would call Google Play Billing
        // For demo, we'll simulate a successful purchase
        setTimeout(async () => {
            await StorageService.setPremiumStatus(true);
            setLoading(false);
            navigation.goBack();
        }, 1500);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Close Button */}
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={[styles.closeText, { color: colors.text }]}>✕</Text>
                    </TouchableOpacity>
                </View>

                {/* Hero */}
                <Animated.View entering={FadeIn.duration(400)} style={styles.hero}>
                    <View style={[styles.crownBadge, { backgroundColor: colors.accentLight }]}>
                        <Text style={styles.crownEmoji}>👑</Text>
                    </View>
                    <Text style={[styles.heroTitle, { color: colors.text }]}>
                        Upgrade to Premium
                    </Text>
                    <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
                        Deepen your prayer life with{'\n'}unlimited access
                    </Text>
                </Animated.View>

                {/* Features */}
                <Animated.View entering={FadeInUp.delay(200).duration(400)} style={styles.featuresSection}>
                    {features.map((feature, index) => (
                        <View key={feature.title} style={styles.featureRow}>
                            <Text style={styles.featureEmoji}>{feature.emoji}</Text>
                            <View style={styles.featureInfo}>
                                <Text style={[styles.featureTitle, { color: colors.text }]}>
                                    {feature.title}
                                </Text>
                                <Text style={[styles.featureDescription, { color: colors.textSecondary }]}>
                                    {feature.description}
                                </Text>
                            </View>
                            <Text style={[styles.checkEmoji, { color: colors.success }]}>✓</Text>
                        </View>
                    ))}
                </Animated.View>

                {/* Pricing */}
                <Animated.View entering={FadeInUp.delay(400).duration(400)} style={styles.pricingSection}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>
                        Choose Your Plan
                    </Text>

                    {/* Yearly Plan */}
                    <TouchableOpacity
                        onPress={() => setSelectedPlan('yearly')}
                        activeOpacity={0.7}
                    >
                        <Card
                            style={[
                                styles.planCard,
                                selectedPlan === 'yearly' && {
                                    borderColor: colors.accent,
                                    borderWidth: 2,
                                },
                            ]}
                        >
                            {selectedPlan === 'yearly' && (
                                <View style={[styles.bestValueBadge, { backgroundColor: colors.accent }]}>
                                    <Text style={[styles.bestValueText, { color: colors.background }]}>
                                        BEST VALUE
                                    </Text>
                                </View>
                            )}
                            <View style={styles.planContent}>
                                <View style={styles.planInfo}>
                                    <Text style={[styles.planName, { color: colors.text }]}>Yearly</Text>
                                    <Text style={[styles.planPerMonth, { color: colors.textSecondary }]}>
                                        ~$4.16/month
                                    </Text>
                                </View>
                                <View style={styles.planPricing}>
                                    <Text style={[styles.planPrice, { color: colors.text }]}>$49.99</Text>
                                    <Text style={[styles.planPeriod, { color: colors.textSecondary }]}>/year</Text>
                                </View>
                            </View>
                        </Card>
                    </TouchableOpacity>

                    {/* Weekly Plan */}
                    <TouchableOpacity
                        onPress={() => setSelectedPlan('weekly')}
                        activeOpacity={0.7}
                    >
                        <Card
                            style={[
                                styles.planCard,
                                selectedPlan === 'weekly' && {
                                    borderColor: colors.accent,
                                    borderWidth: 2,
                                },
                            ]}
                        >
                            <View style={styles.planContent}>
                                <View style={styles.planInfo}>
                                    <Text style={[styles.planName, { color: colors.text }]}>Weekly</Text>
                                    <Text style={[styles.planPerMonth, { color: colors.textSecondary }]}>
                                        Flexible billing
                                    </Text>
                                </View>
                                <View style={styles.planPricing}>
                                    <Text style={[styles.planPrice, { color: colors.text }]}>$9.99</Text>
                                    <Text style={[styles.planPeriod, { color: colors.textSecondary }]}>/week</Text>
                                </View>
                            </View>
                        </Card>
                    </TouchableOpacity>
                </Animated.View>

                {/* No Ads Promise */}
                <View style={styles.promise}>
                    <Text style={[styles.promiseText, { color: colors.textSecondary }]}>
                        🚫 No ads. Ever.
                    </Text>
                </View>
            </ScrollView>

            {/* CTA */}
            <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.borderLight }]}>
                <Button
                    title={loading ? 'Processing...' : `Subscribe for ${selectedPlan === 'yearly' ? '$49.99/yr' : '$9.99/wk'}`}
                    onPress={handlePurchase}
                    variant="accent"
                    size="large"
                    fullWidth
                    loading={loading}
                />
                <Text style={[styles.termsText, { color: colors.textTertiary }]}>
                    Cancel anytime. Subscription auto-renews.
                </Text>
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
        paddingBottom: 120,
    },
    headerRow: {
        alignItems: 'flex-end',
        paddingTop: 16,
    },
    closeButton: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    closeText: {
        fontSize: 24,
        fontWeight: '300',
    },
    hero: {
        alignItems: 'center',
        paddingVertical: 24,
    },
    crownBadge: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    crownEmoji: {
        fontSize: 40,
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 8,
        textAlign: 'center',
    },
    heroSubtitle: {
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 22,
    },
    featuresSection: {
        marginBottom: 32,
    },
    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },
    featureEmoji: {
        fontSize: 24,
        marginRight: 16,
    },
    featureInfo: {
        flex: 1,
    },
    featureTitle: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 2,
    },
    featureDescription: {
        fontSize: 13,
    },
    checkEmoji: {
        fontSize: 18,
        fontWeight: '700',
    },
    pricingSection: {
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '600',
        marginBottom: 16,
        textAlign: 'center',
    },
    planCard: {
        marginBottom: 12,
        overflow: 'visible',
    },
    bestValueBadge: {
        position: 'absolute',
        top: -10,
        right: 16,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    bestValueText: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    planContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    planInfo: {},
    planName: {
        fontSize: 17,
        fontWeight: '600',
        marginBottom: 2,
    },
    planPerMonth: {
        fontSize: 13,
    },
    planPricing: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    planPrice: {
        fontSize: 24,
        fontWeight: '700',
    },
    planPeriod: {
        fontSize: 14,
        marginLeft: 2,
    },
    promise: {
        alignItems: 'center',
    },
    promiseText: {
        fontSize: 14,
        fontWeight: '500',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        borderTopWidth: 1,
    },
    termsText: {
        fontSize: 11,
        textAlign: 'center',
        marginTop: 12,
    },
});
