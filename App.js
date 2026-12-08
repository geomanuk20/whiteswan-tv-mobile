import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { BookmarkProvider } from './src/context/BookmarkContext';
import { AuthProvider } from './src/context/AuthContext';
import { NetworkProvider } from './src/context/NetworkContext';
import { OfflineScreen } from './src/components/OfflineScreen';
import { AppNavigator } from './src/navigation/AppNavigator';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { AnimatedSplash } from './src/components/AnimatedSplash';

// Keep the splash screen visible while app initializes to avoid white flashes
SplashScreen.preventAutoHideAsync().catch(() => {});

function AppContent() {
  const { isDarkMode } = useTheme();

  useEffect(() => {
    // Hide splash screen smoothly once the root component mounts
    SplashScreen.hideAsync().catch(() => {});

    // Failsafe timeout to prevent splash screen freeze under any edge condition
    const timer = setTimeout(() => {
      SplashScreen.hideAsync().catch(() => {});
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <AppNavigator />
      <OfflineScreen />
      <AnimatedSplash />
    </>
  );
}

export default function App() {
  useEffect(() => {
    // Top-level failsafe to guarantee splash screen dismiss
    const failsafe = setTimeout(() => {
      SplashScreen.hideAsync().catch(() => {});
    }, 2500);

    return () => clearTimeout(failsafe);
  }, []);

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <NetworkProvider>
          <AuthProvider>
            <ThemeProvider>
              <BookmarkProvider>
                <AppContent />
              </BookmarkProvider>
            </ThemeProvider>
          </AuthProvider>
        </NetworkProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}


