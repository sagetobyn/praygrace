/**
 * Prayer Lock Theme - Premium Design System
 * Calm, sacred, modern aesthetic
 */

export const Colors = {
    light: {
        background: '#FBF9F7',        // Soft cream
        surface: '#FFFFFF',
        surfaceElevated: '#FEFEFE',
        text: '#1A2633',              // Deep charcoal
        textSecondary: '#5A6978',
        textTertiary: '#8B9CAD',
        accent: '#C9A962',            // Muted gold
        accentLight: '#E8DCC4',
        accentDark: '#A88B4A',
        border: '#E8E4E0',
        borderLight: '#F2EFEC',
        success: '#4A9B7F',
        error: '#C75C5C',
        overlay: 'rgba(26, 38, 51, 0.6)',
    },
    dark: {
        background: '#0F1419',        // Deep navy
        surface: '#1A2633',
        surfaceElevated: '#232F3E',
        text: '#F5F3F0',
        textSecondary: '#B8C4D0',
        textTertiary: '#7A8A9A',
        accent: '#D4B872',            // Candle gold
        accentLight: '#3D4A5A',
        accentDark: '#C9A962',
        border: '#2D3A4A',
        borderLight: '#232F3E',
        success: '#5AAF8F',
        error: '#E07070',
        overlay: 'rgba(0, 0, 0, 0.7)',
    },
};

export const Typography = {
    // Serif for prayers - spiritual warmth
    prayer: {
        fontFamily: 'serif', // Will use system serif, can be replaced with custom font
        large: {
            fontSize: 24,
            lineHeight: 38,
            letterSpacing: 0.3,
        },
        medium: {
            fontSize: 20,
            lineHeight: 32,
            letterSpacing: 0.2,
        },
        small: {
            fontSize: 18,
            lineHeight: 28,
            letterSpacing: 0.1,
        },
    },
    // Sans-serif for UI
    ui: {
        fontFamily: 'System', // Uses system font (San Francisco/Roboto)
        hero: {
            fontSize: 32,
            fontWeight: '700' as const,
            lineHeight: 40,
            letterSpacing: -0.5,
        },
        title: {
            fontSize: 24,
            fontWeight: '600' as const,
            lineHeight: 32,
            letterSpacing: -0.3,
        },
        subtitle: {
            fontSize: 18,
            fontWeight: '600' as const,
            lineHeight: 24,
        },
        body: {
            fontSize: 16,
            fontWeight: '400' as const,
            lineHeight: 24,
        },
        bodyBold: {
            fontSize: 16,
            fontWeight: '600' as const,
            lineHeight: 24,
        },
        caption: {
            fontSize: 14,
            fontWeight: '400' as const,
            lineHeight: 20,
        },
        captionBold: {
            fontSize: 14,
            fontWeight: '600' as const,
            lineHeight: 20,
        },
        small: {
            fontSize: 12,
            fontWeight: '400' as const,
            lineHeight: 16,
        },
    },
};

export const Spacing = {
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
};

export const BorderRadius = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
};

export const Shadows = {
    light: {
        small: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 3,
            elevation: 2,
        },
        medium: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 8,
            elevation: 4,
        },
        large: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.12,
            shadowRadius: 16,
            elevation: 8,
        },
    },
    dark: {
        small: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.3,
            shadowRadius: 3,
            elevation: 2,
        },
        medium: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.4,
            shadowRadius: 8,
            elevation: 4,
        },
        large: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.5,
            shadowRadius: 16,
            elevation: 8,
        },
    },
};

export type ThemeMode = 'light' | 'dark';

export interface Theme {
    mode: ThemeMode;
    colors: typeof Colors.light;
    typography: typeof Typography;
    spacing: typeof Spacing;
    borderRadius: typeof BorderRadius;
    shadows: typeof Shadows.light;
}

export const createTheme = (mode: ThemeMode): Theme => ({
    mode,
    colors: mode === 'light' ? Colors.light : Colors.dark,
    typography: Typography,
    spacing: Spacing,
    borderRadius: BorderRadius,
    shadows: mode === 'light' ? Shadows.light : Shadows.dark,
});

export const lightTheme = createTheme('light');
export const darkTheme = createTheme('dark');
