# Prayer Lock

A faith-first screen-discipline Android app that requires prayer before unlocking distracting apps.

## Overview

Prayer Lock helps users pause, reflect, and pray before accessing distracting apps. It sits at the intersection of faith & spirituality, screen-time discipline, emotional check-ins, and personalized prayer.

## Features

- 🔐 **App Blocking** - Select apps to protect with prayer
- 🙏 **Prayer Flow** - Personalized prayers based on emotional and spiritual state
- ⏱️ **Smart Unlock** - Time-based unlock durations (10min, 30min, 1hr)
- 📅 **Scheduling** - Always On, Scheduled, and Focus Session modes
- 🌙 **Dark Mode** - Beautiful light and dark themes
- 💎 **Premium** - Unlimited apps and prayers with subscription

## Tech Stack

- React Native CLI (0.76.x)
- TypeScript
- React Navigation 7
- React Native Reanimated 3
- Kotlin (Android native modules)
- Android Accessibility Service
- Google Play Billing (ready for integration)

## Getting Started

### Prerequisites

- Node.js 18+
- React Native development environment
- Android Studio
- JDK 17

### Installation

```bash
cd PrayerLock
npm install
```

### Running

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android
```

### Building

```bash
cd android
./gradlew assembleRelease
```

## Project Structure

```
PrayerLock/
├── src/
│   ├── App.tsx              # Root component
│   ├── components/          # Reusable UI components
│   ├── screens/             # App screens
│   ├── navigation/          # React Navigation config
│   ├── services/            # Business logic
│   ├── native/              # Native module bridges
│   └── theme/               # Design system
├── android/
│   └── app/src/main/java/com/prayerlock/
│       ├── modules/         # React Native bridge
│       ├── services/        # Native Android services
│       └── receivers/       # Broadcast receivers
└── package.json
```

## Permissions Required

- **Accessibility Service** - Detect when locked apps are opened
- **Usage Stats** - Track app usage for smart re-locking
- **Display Over Apps** - Show prayer overlay
- **Foreground Service** - Keep protection active

## Premium Pricing

- Weekly: $9.99/week
- Yearly: $49.99/year (Best Value)

## Privacy

- No data collection
- All data stored locally
- No ads ever

## License

Proprietary - All Rights Reserved
