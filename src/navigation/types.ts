/**
 * Navigation Types
 */

export type RootStackParamList = {
    Onboarding: undefined;
    Main: undefined;
    PrayerFlow: {
        blockedApp?: string;
    };
    AppSelection: undefined;
    Premium: undefined;
    Settings: undefined;
};

export type MainTabParamList = {
    Home: undefined;
    Schedule: undefined;
    Profile: undefined;
};

export type OnboardingStackParamList = {
    Welcome: undefined;
    HowItWorks: undefined;
    Permissions: undefined;
};

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}
