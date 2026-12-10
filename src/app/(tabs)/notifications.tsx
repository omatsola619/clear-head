import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-chrome';
import { BellIcon } from '@/components/icons';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Notification = {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
};

const PLACEHOLDER_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Interview reminder',
    body: 'Your interview with Acme Corp is tomorrow at 10:00 AM.',
    time: '2h ago',
    read: false,
  },
  {
    id: '2',
    title: 'Application viewed',
    body: 'A recruiter at TechStart viewed your application for Frontend Engineer.',
    time: '5h ago',
    read: false,
  },
  {
    id: '3',
    title: 'Status updated',
    body: 'Your application at CloudBase has moved to the interviewing stage.',
    time: '1d ago',
    read: true,
  },
  {
    id: '4',
    title: 'Follow-up due',
    body: 'It has been 7 days since you applied to DataFlow. Consider sending a follow-up.',
    time: '2d ago',
    read: true,
  },
  {
    id: '5',
    title: 'New job match',
    body: 'A new Senior React Native role at BrightPath matches your profile.',
    time: '3d ago',
    read: true,
  },
];

function NotificationItem({
  notification,
  theme,
}: {
  notification: Notification;
  theme: ReturnType<typeof useTheme>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.item,
        {
          backgroundColor: notification.read ? theme.card : theme.primarySoft,
          borderColor: theme.cardBorder,
          opacity: pressed ? 0.9 : 1,
        },
      ]}>
      <View style={styles.itemHeader}>
        <View style={styles.itemTitleRow}>
          {!notification.read && <View style={[styles.dot, { backgroundColor: theme.primary }]} />}
          <Text style={[styles.itemTitle, { color: theme.textStrong }]} numberOfLines={1}>
            {notification.title}
          </Text>
        </View>
        <Text style={[styles.itemTime, { color: theme.textMuted }]}>{notification.time}</Text>
      </View>
      <Text style={[styles.itemBody, { color: theme.textMuted }]} numberOfLines={2}>
        {notification.body}
      </Text>
    </Pressable>
  );
}

export default function NotificationsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const unreadCount = PLACEHOLDER_NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <View style={[styles.root, { backgroundColor: theme.surface }]}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: theme.card }}>
        <AppHeader title="Notifications" />
      </SafeAreaView>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Spacing.five + BottomTabInset + insets.bottom },
        ]}>
        {/* Summary */}
        <View style={styles.summary}>
          <Text style={[styles.summaryTitle, { color: theme.textStrong }]}>
            {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'}
          </Text>
          {unreadCount > 0 && (
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.markAllButton,
                { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: pressed ? 0.9 : 1 },
              ]}>
              <Text style={[styles.markAllText, { color: theme.primary }]}>Mark all read</Text>
            </Pressable>
          )}
        </View>

        {/* Notification list */}
        <View style={styles.list}>
          {PLACEHOLDER_NOTIFICATIONS.map((n) => (
            <NotificationItem key={n.id} notification={n} theme={theme} />
          ))}
        </View>

        {/* Empty state (hidden while placeholders exist — ready for real data) */}
        {PLACEHOLDER_NOTIFICATIONS.length === 0 && (
          <View style={styles.empty}>
            <View style={[styles.emptyIcon, { backgroundColor: theme.chip }]}>
              <BellIcon size={24} color={theme.textMuted} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.textStrong }]}>No notifications yet</Text>
            <Text style={[styles.emptyBody, { color: theme.textMuted }]}>
              When something happens with your applications, you will see it here.
            </Text>
          </View>
        )}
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
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: -0.5,
  },
  markAllButton: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markAllText: {
    fontSize: 13,
    fontWeight: '600',
  },
  list: {
    gap: 12,
  },
  item: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    gap: 8,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  itemTime: {
    fontSize: 12,
    fontWeight: '400',
  },
  itemBody: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
  },
  empty: {
    gap: 16,
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyBody: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 22,
    textAlign: 'center',
  },
});
