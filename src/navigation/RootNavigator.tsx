/**
 * Root Navigator - Main app navigation
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';

import { RootStackParamList, MainTabParamList, OnboardingStackParamList } from './types';
import { useTheme } from '../theme';

// Screens
import { WelcomeScreen } from '../screens/onboarding/WelcomeScreen';
import { HowItWorksScreen } from '../screens/onboarding/HowItWorksScreen';
import { PermissionsScreen } from '../screens/onboarding/PermissionsScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { ScheduleScreen } from '../screens/ScheduleScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { PrayerFlowScreen } from '../screens/PrayerFlowScreen';
import { AppSelectionScreen } from '../screens/AppSelectionScreen';
import { PremiumScreen } from '../screens/PremiumScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const OnboardingStack = createNativeStackNavigator<OnboardingStackParamList>();
const MainTab = createBottomTabNavigator<MainTabParamList>();

// Tab Icon Component
const TabIcon = ({ name, focused, color }: { name: string; focused: boolean; color: string }) => {
    const icons: Record<string, string> = {
        Home: '🏠',
        Schedule: '📅',
        Profile: '⚙️',
    };
    return (
        <View style={styles.tabIconContainer}>
            <Text style={[styles.tabIcon, { opacity: focused ? 1 : 0.6 }]}>
                {icons[name] || '●'}
            </Text>
        </View>
    );
};

// Onboarding Navigator
const OnboardingNavigator = () => {
    return (
        <OnboardingStack.Navigator
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}
        >
            <OnboardingStack.Screen name="Welcome" component={WelcomeScreen} />
            <OnboardingStack.Screen name="HowItWorks" component={HowItWorksScreen} />
            <OnboardingStack.Screen name="Permissions" component={PermissionsScreen} />
        </OnboardingStack.Navigator>
    );
};

// Main Tab Navigator
const MainNavigator = () => {
    const { theme } = useTheme();
    const { colors } = theme;

    return (
        <MainTab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color }) => (
                    <TabIcon name={route.name} focused={focused} color={color} />
                ),
                tabBarActiveTintColor: colors.accent,
                tabBarInactiveTintColor: colors.textTertiary,
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: colors.borderLight,
                    borderTopWidth: 1,
                    paddingTop: 8,
                    paddingBottom: 8,
                    height: 60,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '500',
                },
            })}
        >
            <MainTab.Screen
                name="Home"
                component={HomeScreen}
                options={{ tabBarLabel: 'Home' }}
            />
            <MainTab.Screen
                name="Schedule"
                component={ScheduleScreen}
                options={{ tabBarLabel: 'Schedule' }}
            />
            <MainTab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{ tabBarLabel: 'Settings' }}
            />
        </MainTab.Navigator>
    );
};

// Root Navigator
export const RootNavigator = ({ isOnboardingComplete }: { isOnboardingComplete: boolean }) => {
    const { theme } = useTheme();
    const { colors } = theme;

    return (
        <NavigationContainer
            theme={{
                dark: theme.mode === 'dark',
                colors: {
                    primary: colors.accent,
                    background: colors.background,
                    card: colors.surface,
                    text: colors.text,
                    border: colors.border,
                    notification: colors.accent,
                },
                fonts: {
                    regular: { fontFamily: 'System', fontWeight: '400' },
                    medium: { fontFamily: 'System', fontWeight: '500' },
                    bold: { fontFamily: 'System', fontWeight: '700' },
                    heavy: { fontFamily: 'System', fontWeight: '800' },
                },
            }}
        >
            <RootStack.Navigator
                screenOptions={{
                    headerShown: false,
                    animation: 'fade',
                }}
                initialRouteName={isOnboardingComplete ? 'Main' : 'Onboarding'}
            >
                <RootStack.Screen name="Onboarding" component={OnboardingNavigator} />
                <RootStack.Screen name="Main" component={MainNavigator} />
                <RootStack.Screen
                    name="PrayerFlow"
                    component={PrayerFlowScreen}
                    options={{
                        animation: 'fade',
                        presentation: 'fullScreenModal',
                    }}
                />
                <RootStack.Screen
                    name="AppSelection"
                    component={AppSelectionScreen}
                    options={{
                        animation: 'slide_from_bottom',
                        presentation: 'modal',
                    }}
                />
                <RootStack.Screen
                    name="Premium"
                    component={PremiumScreen}
                    options={{
                        animation: 'slide_from_bottom',
                        presentation: 'modal',
                    }}
                />
            </RootStack.Navigator>
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    tabIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabIcon: {
        fontSize: 20,
    },
});
