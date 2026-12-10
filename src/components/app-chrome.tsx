import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ArrowLeft } from '@/components/icons';
import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/store/auth';

/** Top app header for the tab screens (Home / Profile). */
export function AppHeader({ title, showAvatar }: { title: string; showAvatar?: boolean }) {
  const theme = useTheme();
  const { profile } = useAuth();
  return (
    <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.cardBorder }]}>
      <Text style={[styles.appTitle, { color: theme.textStrong }]}>{title}</Text>
      {showAvatar ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Profile"
          style={styles.account}
          onPress={() => router.navigate('/profile')}>
          <View style={[styles.avatar, { backgroundColor: theme.primarySoft }]}>
            <Text style={[styles.avatarText, { color: theme.primary }]}>{profile?.initials ?? ''}</Text>
          </View>
        </Pressable>
      ) : null}
    </View>
  );
}

/** Header for pushed screens (details / add / edit): back + title + optional right action. */
export function ScreenHeader({
  title,
  titleSize = 24,
  onBack,
  rightLabel,
  onRightPress,
}: {
  title: string;
  titleSize?: number;
  onBack?: () => void;
  rightLabel?: string;
  onRightPress?: () => void;
}) {
  const theme = useTheme();
  return (
    <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.cardBorder }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        style={styles.back}
        onPress={onBack ?? (() => router.back())}>
        <ArrowLeft size={20} color={theme.textStrong} />
      </Pressable>
      <Text
        style={[
          styles.screenTitle,
          { color: theme.textStrong, fontSize: titleSize, letterSpacing: titleSize >= 24 ? -0.7 : -0.4 },
        ]}
        numberOfLines={1}>
        {title}
      </Text>
      {rightLabel ? (
        <Pressable
          accessibilityRole="button"
          onPress={onRightPress}
          style={({ pressed }) => [
            styles.saveButton,
            { backgroundColor: theme.primary, opacity: pressed ? 0.9 : 1 },
          ]}>
          <Text style={styles.saveLabel}>{rightLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  appTitle: {
    flex: 1,
    fontSize: 24,
    fontWeight: '400',
    letterSpacing: -0.7,
  },
  account: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 12,
    fontWeight: '600',
  },
  back: {
    width: 44,
    height: 44,
    marginLeft: -12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenTitle: {
    flex: 1,
    fontWeight: '600',
  },
  saveButton: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveLabel: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});
