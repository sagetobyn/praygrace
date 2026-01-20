/**
 * Theme Context - Provides theme throughout the app
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { Theme, ThemeMode, lightTheme, darkTheme } from './theme';
import { StorageService } from '../services/StorageService';

interface ThemeContextType {
    theme: Theme;
    mode: ThemeMode;
    setMode: (mode: ThemeMode | 'system') => void;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
    children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
    const systemColorScheme = useColorScheme();
    const [userPreference, setUserPreference] = useState<ThemeMode | 'system'>('system');

    useEffect(() => {
        loadThemePreference();
    }, []);

    const loadThemePreference = async () => {
        const saved = await StorageService.getThemeMode();
        if (saved) {
            setUserPreference(saved);
        }
    };

    const setMode = async (mode: ThemeMode | 'system') => {
        setUserPreference(mode);
        await StorageService.setThemeMode(mode);
    };

    const toggleTheme = () => {
        const newMode = mode === 'light' ? 'dark' : 'light';
        setMode(newMode);
    };

    const mode: ThemeMode = userPreference === 'system'
        ? (systemColorScheme ?? 'light')
        : userPreference;

    const theme = mode === 'light' ? lightTheme : darkTheme;

    return (
        <ThemeContext.Provider value={{ theme, mode, setMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = (): ThemeContextType => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export { ThemeContext };
