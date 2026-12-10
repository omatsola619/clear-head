import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CalendarIcon } from '@/components/icons';
import { formatDate, formatTime } from '@/lib/dates';
import { useTheme } from '@/hooks/use-theme';
import { initialsOf, STATUS_LABEL, type Application } from '@/store/applications';

export function ApplicationCard({
  application,
  showStatus,
  onPress,
}: {
  application: Application;
  showStatus?: boolean;
  onPress?: () => void;
}) {
  const theme = useTheme();
  const hasInterview = Boolean(application.interviewDate);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: pressed ? 0.95 : 1 },
      ]}>
      <View style={styles.company}>
        <View style={[styles.initials, { backgroundColor: theme.neutralSoft }]}>
          <Text style={[styles.initialsText, { color: theme.textMuted }]}>
            {initialsOf(application.company)}
          </Text>
        </View>
        <Text style={[styles.name, { color: theme.textStrong }]} numberOfLines={1}>
          {application.company}
        </Text>
        {showStatus ? (
          <Text style={[styles.status, { color: theme.textMuted }]}>
            {STATUS_LABEL[application.status]}
          </Text>
        ) : null}
      </View>

      <Text style={[styles.role, { color: theme.textStrong }]}>{application.role}</Text>
      <Text style={[styles.applied, { color: theme.textMuted }]}>
        Applied {formatDate(application.appliedOn)}
      </Text>

      {hasInterview ? (
        <View style={styles.interview}>
          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
          <View style={styles.interviewRow}>
            <CalendarIcon size={16} color={theme.textStrong} />
            <Text style={[styles.interviewText, { color: theme.textStrong }]}>
              Interview {formatDate(application.interviewDate)}
              {application.interviewTime ? `, ${formatTime(application.interviewTime)}` : ''}
            </Text>
          </View>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    width: '100%',
  },
  company: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    width: '100%',
  },
  initials: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    fontSize: 14,
    fontWeight: '600',
  },
  name: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  status: {
    fontSize: 12,
    fontWeight: '400',
  },
  role: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 23,
  },
  applied: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 20,
  },
  interview: {
    gap: 12,
    width: '100%',
  },
  divider: {
    height: 1,
    width: '100%',
  },
  interviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '100%',
  },
  interviewText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 20,
  },
});
