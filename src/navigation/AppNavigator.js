import React from 'react';
import { View, Text, StyleSheet, Pressable, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { navigationRef } from './navigationService';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import NotificationService from '../services/notificationService';
import { HomeScreen } from '../screens/HomeScreen';
import { LiveTVScreen } from '../screens/LiveTVScreen';
import { CategoryScreen } from '../screens/CategoryScreen';
import { YouTubeScreen } from '../screens/YouTubeScreen';
import { BookmarksScreen } from '../screens/BookmarksScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { ArticleDetailScreen } from '../screens/ArticleDetailScreen';
import { WebExtrasScreen } from '../screens/WebExtrasScreen';
import { PageDetailScreen } from '../screens/PageDetailScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { AuthorScreen } from '../screens/AuthorScreen';
import { COLORS } from '../constants/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const BottomTabNavigator = () => {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const isSmall = width < 360;
  const isTablet = width >= 768;
  const bottomPadding = Math.max(insets.bottom, 8);
  const tabBarHeight = (isSmall ? 52 : 56) + bottomPadding;

  const TabIcon = ({ name, color, size = 22 }) => (
    <MaterialCommunityIcons name={name} size={size} color={color} />
  );

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarAllowFontScaling: false,
        tabBarStyle: {
          backgroundColor: colors.tabBarBg,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: tabBarHeight + 4,
          paddingBottom: bottomPadding,
          paddingTop: 6,
          paddingHorizontal: isTablet ? 24 : 6,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: isDarkMode ? 0.25 : 0.05,
          shadowRadius: 8,
          elevation: 8,
        },
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
          paddingVertical: 2,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: colors.tabBarInactive,
        tabBarLabelStyle: {
          fontSize: isSmall ? 10 : 11,
          fontWeight: '700',
          marginTop: 2,
          letterSpacing: 0.1,
        },
        tabBarButton: (props) => (
          <Pressable
            {...props}
            android_ripple={null}
            style={[props.style, { flex: 1, alignItems: 'center', justifyContent: 'center' }]}
          />
        ),
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name={focused ? 'newspaper-variant' : 'newspaper-variant-outline'}
              focused={focused}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="LiveTV"
        component={LiveTVScreen}
        options={{
          tabBarLabel: 'Channels',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name={focused ? 'television-play' : 'television-play'}
              focused={focused}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Categories"
        component={CategoryScreen}
        options={{
          tabBarLabel: 'Categories',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name={focused ? 'view-grid' : 'view-grid-outline'}
              focused={focused}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="YouTube"
        component={YouTubeScreen}
        options={{
          tabBarLabel: 'Posts',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name={focused ? 'card-text' : 'card-text-outline'}
              focused={focused}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Account"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Account',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name={focused ? 'account-circle' : 'account-circle-outline'}
              focused={focused}
              color={color}
              size={22}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  const { colors, isDarkMode } = useTheme();
  const baseTheme = isDarkMode ? DarkTheme : DefaultTheme;

  React.useEffect(() => {
    let cleanupFn = null;
    NotificationService.init(navigationRef).then((res) => {
      if (res?.cleanup) {
        cleanupFn = res.cleanup;
      }
    });

    return () => {
      if (cleanupFn) cleanupFn();
    };
  }, []);

  const linking = {
    prefixes: [
      'whiteswantv://',
      'https://whiteswantvnews.com',
      'https://www.whiteswantvnews.com',
      'http://whiteswantvnews.com',
      'http://www.whiteswantvnews.com',
    ],
    config: {
      screens: {
        ArticleDetail: {
          path: ':slug',
        },
        MainTabs: {
          screens: {
            Home: '',
            LiveTV: 'live-tv',
            Categories: 'categories',
            YouTube: 'youtube',
            Account: 'my-account',
          },
        },
        Saved: 'saved',
      },
    },
  };

  const navigationTheme = {
    ...baseTheme,
    dark: isDarkMode,
    colors: {
      ...baseTheme.colors,
      primary: COLORS.primary,
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      notification: COLORS.primary,
    },
  };

  return (
    <NavigationContainer
      ref={navigationRef}
      linking={linking}
      onReady={() => {
        NotificationService.setNavigationRef(navigationRef);
      }}
      theme={navigationTheme}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen
          name="Author"
          component={AuthorScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="ArticleDetail"
          component={ArticleDetailScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="Search"
          component={SearchScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="WebExtras"
          component={WebExtrasScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="PageDetail"
          component={PageDetailScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ animation: 'slide_from_bottom', presentation: 'modal' }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="Saved"
          component={BookmarksScreen}
          options={{ animation: 'slide_from_right' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabIconPill: {
    width: 46,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveIconContainer: {
    position: 'relative',
  },
  liveDotBadge: {
    position: 'absolute',
    top: -1,
    right: -3,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.liveRed,
  },
});
