import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, useWindowDimensions } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

export const Header = ({ onSearchPress, onPremiumPress, onProfilePress }) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const { isDarkMode, toggleTheme, colors } = useTheme();
  const { user, isLoggedIn } = useAuth();
  const [imgError, setImgError] = React.useState(false);

  React.useEffect(() => {
    setImgError(false);
  }, [user?.avatar]);

  const isSmall = width < 360;
  const logoWidth = isSmall ? 115 : width > 600 ? 165 : 138;
  const logoHeight = isSmall ? 36 : width > 600 ? 48 : 40;

  const handleAccountPress = () => {
    if (onProfilePress) {
      onProfilePress();
    } else {
      try {
        navigation.navigate('Account');
      } catch (e) {
        navigation.navigate('Profile');
      }
    }
  };

  const iconColor = isDarkMode ? '#F8FAFC' : '#0B2545';
  const buttonStyle = [
    styles.glassIconButton,
    {
      backgroundColor: isDarkMode ? 'rgba(255, 255, 255, 0.09)' : '#F4F8FF',
      borderColor: isDarkMode ? 'rgba(255, 255, 255, 0.16)' : 'rgba(0, 163, 232, 0.22)',
      shadowColor: isDarkMode ? '#000000' : '#0284C7',
      shadowOpacity: isDarkMode ? 0.3 : 0.1,
    },
  ];

  return (
    <View
      style={[
        styles.headerBg,
        {
          backgroundColor: isDarkMode ? colors.card : '#FFFFFF',
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.border,
        },
      ]}
    >
      <View
        style={[
          styles.overlay,
          {
            paddingTop: Math.max(insets.top, 12) + 4,
          },
        ]}
      >
        <View style={styles.topRow}>
          {/* Official Brand Logo */}
          <View style={styles.brandContainer}>
            <Image
              source={require('../../assets/logo.png')}
              style={{ width: logoWidth, height: logoHeight }}
              resizeMode="contain"
            />
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            {/* Search Button */}
            {onSearchPress && (
              <TouchableOpacity
                style={buttonStyle}
                onPress={onSearchPress}
                activeOpacity={0.75}
              >
                <Feather name="search" size={17} color={iconColor} />
              </TouchableOpacity>
            )}

            {/* Account / Profile Button */}
            <TouchableOpacity
              style={buttonStyle}
              onPress={handleAccountPress}
              activeOpacity={0.75}
            >
              {isLoggedIn && user?.avatar && !imgError ? (
                <Image
                  key={`header_avatar_${user.avatar}_${user.avatarUpdatedAt || ''}`}
                  source={{
                    uri: user.avatar,
                    ...(user.avatar.startsWith('http') ? { cache: 'reload' } : {}),
                  }}
                  style={styles.headerAvatar}
                  onError={() => setImgError(true)}
                />
              ) : (
                <Feather
                  name="user"
                  size={17}
                  color={iconColor}
                />
              )}
            </TouchableOpacity>

            {/* Dark / Light Toggle */}
            <TouchableOpacity
              style={buttonStyle}
              onPress={toggleTheme}
              activeOpacity={0.75}
            >
              <Feather
                name={isDarkMode ? 'sun' : 'moon'}
                size={17}
                color={isDarkMode ? '#FBBF24' : '#0284C7'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerBg: {
    width: '100%',
    overflow: 'hidden',
  },
  overlay: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm + 4,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    marginRight: 8,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  subscribeIconButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    shadowColor: '#00A3E8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.45,
    shadowRadius: 4,
    elevation: 4,
  },
  subscribeIconText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  vipBadgeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: '#00A3E8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.45,
    shadowRadius: 4,
    elevation: 4,
  },
  vipBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  glassIconButton: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: '#F4F8FF',
    borderWidth: 1,
    borderColor: 'rgba(0, 163, 232, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  headerAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
});
export default Header;
