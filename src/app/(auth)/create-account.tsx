import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthField, BrandHeader, cardShadow, PrimaryButton, PrivacyNote } from '@/components/auth-ui';
import { BackArrow } from '@/components/icons';
import { useTheme } from '@/hooks/use-theme';

export default function CreateAccountScreen() {
  const theme = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const backToSignIn = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/sign-in');
    }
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
              {/* Card introduction */}
              <View style={styles.cardIntro}>
                <Text style={[styles.cardTitle, { color: theme.textStrong }]}>
                  Create your account
                </Text>
                <Text style={[styles.cardSubtitle, { color: theme.textMuted }]}>
                  Keep your applications organized and saved between visits.
                </Text>
              </View>

              {/* Account details */}
              <View style={styles.details}>
                <AuthField
                  label="Full name"
                  placeholder="Alex Morgan"
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                  autoComplete="name"
                />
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
                <AuthField
                  label="Password"
                  placeholder="Create a password"
                  value={password}
                  onChangeText={setPassword}
                  password
                  autoComplete="new-password"
                  helper="Use at least 8 characters."
                />
              </View>

              {/* Account actions */}
              <View style={styles.actions}>
                <PrimaryButton label="Create account" onPress={() => router.replace('/')} />
                <Pressable
                  accessibilityRole="button"
                  style={styles.backToSignIn}
                  onPress={backToSignIn}>
                  <BackArrow size={16} color={theme.primary} />
                  <Text style={[styles.backText, { color: theme.primary }]}>Back to sign in</Text>
                </Pressable>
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
  details: {
    gap: 16,
    width: '100%',
  },
  actions: {
    gap: 12,
    width: '100%',
  },
  backToSignIn: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  backText: {
    fontSize: 14,
    fontWeight: '400',
  },
});
