/**
 * Prayer Lock - Main App Component
 */

import React, { useState, useEffect } from 'react';
import { StatusBar, LogBox } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { ThemeProvider, useTheme } from './theme';
import { RootNavigator } from './navigation';
import { StorageService } from './services';

// Ignore specific warnings
LogBox.ignoreLogs([
    'Non-serializable values were found in the navigation state',
]);

const AppContent: React.FC = () => {
    const { theme } = useTheme();
    const [isLoading, setIsLoading] = useState(true);
    const [isOnboardingComplete, setIsOnboardingComplete] = useState(false);

    useEffect(() => {
        checkOnboarding();
    }, []);

    const checkOnboarding = async () => {
        try {
            const complete = await StorageService.isOnboardingComplete();
            setIsOnboardingComplete(complete);
        } catch (error) {
            console.error('Error checking onboarding status:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return null; // Could add a splash screen here
    }

    return (
        <>
            <StatusBar
                barStyle={theme.mode === 'dark' ? 'light-content' : 'dark-content'}
                backgroundColor={theme.colors.background}
            />
            <RootNavigator isOnboardingComplete={isOnboardingComplete} />
        </>
    );
};

const App: React.FC = () => {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <ThemeProvider>
                <AppContent />
            </ThemeProvider>
        </GestureHandlerRootView>
    );
};

export default App;
