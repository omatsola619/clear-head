import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-chrome';
import { LogOutIcon } from '@/components/icons';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/store/auth';

export default function ProfileScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { profile, signOut } = useAuth();

  return (
    <View style={[styles.root, { backgroundColor: theme.surface }]}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: theme.card }}>
        <AppHeader title="Profile" />
      </SafeAreaView>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Spacing.five + BottomTabInset + insets.bottom },
        ]}>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.avatar, { backgroundColor: theme.primarySoft }]}>
            <Text style={[styles.avatarText, { color: theme.primary }]}>{profile?.initials ?? ''}</Text>
          </View>

          <View style={styles.fieldBlock}>
            <Text style={[styles.fieldLabel, { color: theme.textMuted }]}>Full name</Text>
            <Text style={[styles.fieldValueStrong, { color: theme.textStrong }]}>
              {profile?.name || 'Not provided'}
            </Text>
          </View>

          <View style={styles.fieldBlock}>
            <Text style={[styles.fieldLabel, { color: theme.textMuted }]}>Email address</Text>
            <Text style={[styles.fieldValue, { color: theme.textStrong }]}>{profile?.email ?? ''}</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => signOut()}
          style={({ pressed }) => [
            styles.logout,
            { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: pressed ? 0.9 : 1 },
          ]}>
          <LogOutIcon size={18} color={theme.primary} />
          <Text style={[styles.logoutText, { color: theme.primary }]}>Log out</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: Spacing.four,
    gap: Spacing.four,
  },
  card: {
    gap: 24,
    padding: 20,
    borderWidth: 1,
    borderRadius: 12,
    width: '100%',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '600',
  },
  fieldBlock: {
    gap: 8,
    width: '100%',
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '400',
  },
  fieldValueStrong: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 23,
  },
  fieldValue: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 21,
  },
  logout: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    width: '100%',
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
