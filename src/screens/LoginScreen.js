import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

export const LoginScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { colors, isDarkMode } = useTheme();
  const { login } = useAuth();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const isTablet = width >= 768;

  const handleLogin = async () => {
    setErrorMessage('');
    if (!identifier.trim() || !password) {
      setErrorMessage('Please enter your WordPress username or email and password.');
      return;
    }

    try {
      setLoading(true);
      await login(identifier, password);
      navigation.goBack();
    } catch (err) {
      setErrorMessage(err.message || 'Login failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 36 }}
        >
          {/* Premium Gradient Hero Backdrop with Square Logo Card */}
          <LinearGradient
            colors={['#022A62', '#03459C', '#0284C7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.heroBackdrop,
              { paddingTop: Math.max(insets.top, 14) + 8 },
            ]}
          >
            {/* Subtle Decorative Glow Rings */}
            <View
              style={[
                styles.decorCircleTop,
                { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
              ]}
              pointerEvents="none"
            />
            <View
              style={[
                styles.decorCircleBottom,
                { backgroundColor: 'rgba(255, 255, 255, 0.06)' },
              ]}
              pointerEvents="none"
            />

            {/* Top Action Row */}
            <View style={styles.heroTopBar}>
              <TouchableOpacity
                style={[
                  styles.closeGlassBtn,
                  {
                    backgroundColor: 'rgba(255, 255, 255, 0.16)',
                    borderColor: 'rgba(255, 255, 255, 0.25)',
                  },
                ]}
                onPress={() => navigation.goBack()}
                activeOpacity={0.75}
              >
                <Feather name="x" size={20} color="#FFFFFF" />
              </TouchableOpacity>
              <Text style={[styles.heroTopLabel, { color: 'rgba(255, 255, 255, 0.92)' }]}>
                Account Access
              </Text>
              <View style={{ width: 38 }} />
            </View>

            {/* Square Squircle Logo Card */}
            <View style={styles.logoSquareCard}>
              <Image
                source={require('../../assets/logo.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <Text style={[styles.heroTitle, { color: '#FFFFFF' }]}>
              Welcome Back
            </Text>
            <Text style={[styles.heroSubtitle, { color: 'rgba(255, 255, 255, 0.85)' }]}>
              Sign in with your Whiteswan TV credentials
            </Text>
          </LinearGradient>

          {/* Floating Form Card */}
          <View
            style={[
              styles.formCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
              isTablet && styles.tabletContent,
            ]}
          >

          {/* Error Banner */}
          {errorMessage ? (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle" size={20} color="#EF4444" style={{ marginTop: 2 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.errorText}>{errorMessage}</Text>
                {(errorMessage.toLowerCase().includes('not registered') ||
                  errorMessage.toLowerCase().includes('no account') ||
                  errorMessage.toLowerCase().includes('register') ||
                  errorMessage.toLowerCase().includes('unknown')) && (
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('Register', {
                        initialEmail: identifier.includes('@') ? identifier.trim() : '',
                        initialUsername: !identifier.includes('@') ? identifier.trim() : '',
                      })
                    }
                    style={styles.errorActionBtn}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="person-add" size={14} color="#FFFFFF" />
                    <Text style={styles.errorActionBtnText}>Register New Account</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ) : null}

          {/* Form */}
          <View style={styles.form}>
            {/* Identifier Field (Username or Email) */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>
                Username or Email Address <Text style={{ color: '#EF4444' }}>*</Text>
              </Text>
              <View style={[styles.inputContainer, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
                <Ionicons name="person-outline" size={18} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="e.g. username or name@example.com"
                  placeholderTextColor={colors.textMuted}
                  value={identifier}
                  onChangeText={(val) => {
                    setIdentifier(val);
                    setErrorMessage('');
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password Field */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>
                Password <Text style={{ color: '#EF4444' }}>*</Text>
              </Text>
              <View style={[styles.inputContainer, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
                <Ionicons name="lock-closed-outline" size={18} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="••••••••"
                  placeholderTextColor={colors.textMuted}
                  value={password}
                  onChangeText={(val) => {
                    setPassword(val);
                    setErrorMessage('');
                  }}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={styles.eyeBtn}
                >
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color={colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
              style={styles.submitBtnWrapper}
            >
              <LinearGradient
                colors={['#0284C7', '#00A3E8']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.submitBtn}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <>
                    <Text style={styles.submitBtnText}>Sign In</Text>
                    <Feather name="arrow-right" size={18} color="#FFFFFF" />
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Register Link */}
            <View
              style={[
                styles.registerPromptBox,
                { borderTopColor: isDarkMode ? '#1E293B' : '#E2E8F0' },
              ]}
            >
              <Text style={[styles.registerPromptTitle, { color: colors.text }]}>
                New to Whiteswan TV?
              </Text>
              <Text style={[styles.registerPromptSubtitle, { color: colors.textSecondary }]}>
                Create an account to save articles and unlock personalized feeds.
              </Text>
              <TouchableOpacity
                style={[styles.createAccountBtn, { borderColor: COLORS.primary }]}
                onPress={() =>
                  navigation.navigate('Register', {
                    initialEmail: identifier.includes('@') ? identifier.trim() : '',
                    initialUsername: !identifier.includes('@') ? identifier.trim() : '',
                  })
                }
                activeOpacity={0.8}
              >
                <Feather name="user-plus" size={16} color={COLORS.primary} />
                <Text style={[styles.createAccountBtnText, { color: COLORS.primary }]}>
                  Create New Account
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroBackdrop: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 56,
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  decorCircleTop: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  decorCircleBottom: {
    position: 'absolute',
    bottom: -30,
    left: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  heroTopBar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  closeGlassBtn: {
    width: 38,
    height: 38,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  heroTopLabel: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  logoSquareCard: {
    width: 88,
    height: 88,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  heroTitle: {
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 13.5,
    textAlign: 'center',
  },
  formCard: {
    marginHorizontal: SPACING.md,
    marginTop: -28,
    borderRadius: 24,
    borderWidth: 1,
    padding: SPACING.lg,
    shadowColor: '#022A62',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
  tabletContent: {
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    gap: 8,
    marginBottom: 16,
  },
  errorText: {
    color: '#B91C1C',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  errorActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DC2626',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.sm,
    gap: 6,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  errorActionBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  form: {
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 48,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    height: '100%',
  },
  eyeBtn: {
    padding: 6,
  },
  submitBtnWrapper: {
    marginTop: 8,
    borderRadius: 14,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 14,
    gap: 8,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  registerPromptBox: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    alignItems: 'center',
    gap: 8,
  },
  registerPromptTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  registerPromptSubtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  createAccountBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    paddingHorizontal: 20,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    gap: 6,
    marginTop: 6,
  },
  createAccountBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
