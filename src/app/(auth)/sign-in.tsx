import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  AuthField,
  BrandHeader,
  cardShadow,
  PrimaryButton,
  PrivacyNote,
  SecondaryButton,
} from '@/components/auth-ui';
import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/store/auth';

export default function SignInScreen() {
  const theme = useTheme();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSignIn = async () => {
    if (submitting) return;
    setError(null);
    if (!email.trim() || !password) {
      setError('Enter your email and password to continue.');
      return;
    }
    setSubmitting(true);
    const { error: signInError } = await signIn(email, password);
    if (signInError) {
      setError(signInError);
      setSubmitting(false);
    }
    // On success the auth guard redirects to the board.
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.surface }]}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <BrandHeader />

          <View style={styles.accountAccess}>
            <View
              style={[
                styles.card,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
                cardShadow,
              ]}>
              <View style={styles.cardIntro}>
                <Text style={[styles.cardTitle, { color: theme.textStrong }]}>Welcome back</Text>
                <Text style={[styles.cardSubtitle, { color: theme.textMuted }]}>
                  Sign in to continue tracking your applications.
                </Text>
              </View>

              <View style={styles.form}>
                <View style={styles.credentials}>
                  <AuthField
                    label="Email address"
                    placeholder="alex.morgan@example.com"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                    inputMode="email"
                  />
                  <View style={styles.passwordGroup}>
                    <AuthField
                      label="Password"
                      placeholder="Enter your password"
                      value={password}
                      onChangeText={setPassword}
                      password
                      autoComplete="password"
                      onSubmitEditing={handleSignIn}
                    />
                    <Pressable
                      accessibilityRole="button"
                      style={styles.forgot}
                      onPress={() => {}}>
                      <Text style={[styles.forgotText, { color: theme.primary }]}>
                        Forgot password?
                      </Text>
                    </Pressable>
                  </View>
                </View>

                {error ? <Text style={[styles.error, { color: theme.danger }]}>{error}</Text> : null}

                <PrimaryButton
                  label={submitting ? 'Signing in…' : 'Sign in'}
                  disabled={submitting}
                  onPress={handleSignIn}
                />
              </View>

              <View style={styles.accountCreation}>
                <View style={styles.dividerRow}>
                  <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
                  <Text style={[styles.dividerText, { color: theme.textMuted }]}>
                    New to JobTrack?
                  </Text>
                  <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
                </View>
                <SecondaryButton
                  label="Create an account"
                  onPress={() => router.push('/create-account')}
                />
              </View>
            </View>

            <PrivacyNote />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    gap: 24,
  },
  accountAccess: {
    gap: 20,
    width: '100%',
  },
  card: {
    gap: 20,
    padding: 24,
    borderWidth: 1,
    borderRadius: 12,
    width: '100%',
  },
  cardIntro: {
    gap: 8,
    width: '100%',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '400',
    lineHeight: 30,
    letterSpacing: -0.5,
  },
  cardSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
  },
  form: {
    gap: 16,
    width: '100%',
  },
  credentials: {
    gap: 20,
    width: '100%',
  },
  passwordGroup: {
    gap: 4,
    width: '100%',
  },
  forgot: {
    height: 44,
    alignItems: 'flex-end',
    justifyContent: 'center',
    width: '100%',
  },
  forgotText: {
    fontSize: 14,
    fontWeight: '400',
  },
  error: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  accountCreation: {
    gap: 16,
    width: '100%',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    width: '100%',
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 13,
    fontWeight: '400',
  },
});
