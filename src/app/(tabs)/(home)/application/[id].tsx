import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/app-chrome';
import { ExternalLinkIcon, LockIcon } from '@/components/icons';
import { BottomTabInset } from '@/constants/theme';
import { formatDate, formatTime } from '@/lib/dates';
import { useTheme } from '@/hooks/use-theme';
import { initialsOf, STATUS_LABEL, useApplications } from '@/store/applications';

function Detail({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  const theme = useTheme();
  return (
    <View style={styles.detail}>
      <Text style={[styles.detailLabel, { color: theme.textMuted }]}>{label}</Text>
      <Text style={[styles.detailValue, { color: muted ? theme.textMuted : theme.textStrong }]}>
        {value}
      </Text>
    </View>
  );
}

export default function ApplicationDetailsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getApplication, deleteApplication } = useApplications();
  const application = getApplication(id);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const confirmDelete = async () => {
    if (deleting) return;
    setError(null);
    setDeleting(true);
    try {
      await deleteApplication(id);
      setConfirmVisible(false);
      router.back();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete the application.');
      setDeleting(false);
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.surface }]}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: theme.card }}>
        <ScreenHeader title="Application details" titleSize={20} />
      </SafeAreaView>

      {!application ? (
        <View style={styles.missing}>
          <Text style={[styles.missingText, { color: theme.textMuted }]}>
            This application is no longer available.
          </Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: BottomTabInset + insets.bottom }}>
          {/* Overview */}
          <View style={styles.overview}>
            <View style={styles.identity}>
              <View style={[styles.initials, { backgroundColor: theme.neutralSoft }]}>
                <Text style={[styles.initialsText, { color: theme.textMuted }]}>
                  {initialsOf(application.company)}
                </Text>
              </View>
              <View style={styles.identityText}>
                <Text style={[styles.company, { color: theme.textMuted }]}>{application.company}</Text>
                <View style={[styles.statusBadge, { backgroundColor: theme.chip }]}>
                  <Text style={[styles.statusBadgeText, { color: theme.textMuted }]}>
                    {STATUS_LABEL[application.status]}
                  </Text>
                </View>
              </View>
            </View>

            <Text style={[styles.role, { color: theme.textStrong }]}>{application.role}</Text>

            <Pressable
              accessibilityRole="button"
              onPress={() => router.push(`/application/edit/${application.id}`)}
              style={({ pressed }) => [
                styles.primaryButton,
                { backgroundColor: theme.primary, opacity: pressed ? 0.9 : 1 },
              ]}>
              <Text style={styles.primaryLabel}>Edit application</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => setConfirmVisible(true)}
              style={({ pressed }) => [
                styles.secondaryButton,
                { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: pressed ? 0.9 : 1 },
              ]}>
              <Text style={[styles.secondaryLabel, { color: theme.danger }]}>Delete application</Text>
            </Pressable>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

          {/* Saved information */}
          <View style={styles.saved}>
            <View style={styles.detailRow}>
              <Detail label="Date applied" value={formatDate(application.appliedOn)} />
              <Detail
                label="Job source"
                value={application.source === 'Other' && application.sourceName ? application.sourceName : application.source}
              />
            </View>

            {application.jobPostLink ? (
              <View style={styles.linkField}>
                <Text style={[styles.detailLabel, { color: theme.textMuted }]}>Job post link</Text>
                <Pressable
                  accessibilityRole="link"
                  style={styles.linkRow}
                  onPress={() => Linking.openURL(application.jobPostLink!)}>
                  <Text style={[styles.linkText, { color: theme.primary }]} numberOfLines={1}>
                    {application.jobPostLink}
                  </Text>
                  <ExternalLinkIcon size={16} color={theme.primary} />
                </Pressable>
              </View>
            ) : null}

            <View style={styles.detailRow}>
              <Detail
                label="Interview date"
                value={application.interviewDate ? formatDate(application.interviewDate) : 'Not added'}
                muted
              />
              <Detail
                label="Interview time"
                value={application.interviewTime ? formatTime(application.interviewTime) : 'Not added'}
                muted
              />
            </View>

            {application.notes ? (
              <>
                <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
                <View style={styles.notes}>
                  <Text style={[styles.notesTitle, { color: theme.textStrong }]}>Notes</Text>
                  <Text style={[styles.notesBody, { color: theme.textStrong }]}>{application.notes}</Text>
                </View>
              </>
            ) : null}
          </View>

          {/* Privacy reassurance */}
          <View style={[styles.privacy, { borderTopColor: theme.cardBorder }]}>
            <LockIcon size={14} color={theme.textMuted} />
            <Text style={[styles.privacyText, { color: theme.textMuted }]}>
              Only you can see the applications saved in your account.
            </Text>
          </View>
        </ScrollView>
      )}

      <Modal
        transparent
        visible={confirmVisible}
        animationType="fade"
        onRequestClose={() => setConfirmVisible(false)}>
        <View style={styles.scrim}>
          <View style={[styles.dialog, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <View style={styles.dialogText}>
              <Text style={[styles.dialogTitle, { color: theme.textStrong }]}>
                Delete this application?
              </Text>
              <Text style={[styles.dialogBody, { color: theme.textMuted }]}>
                This permanently removes {application?.company ?? 'this application'} from your board.
                This can’t be undone.
              </Text>
            </View>
            {error ? <Text style={[styles.dialogError, { color: theme.danger }]}>{error}</Text> : null}
            <View style={styles.dialogActions}>
              <Pressable
                accessibilityRole="button"
                onPress={confirmDelete}
                disabled={deleting}
                style={({ pressed }) => [
                  styles.dialogPrimary,
                  { backgroundColor: theme.danger, opacity: pressed || deleting ? 0.6 : 1 },
                ]}>
                <Text style={styles.dialogPrimaryLabel}>{deleting ? 'Deleting…' : 'Delete'}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => setConfirmVisible(false)}
                style={({ pressed }) => [
                  styles.secondaryButton,
                  { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: pressed ? 0.9 : 1 },
                ]}>
                <Text style={[styles.secondaryLabel, { color: theme.textStrong }]}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  missingText: {
    fontSize: 14,
  },
  overview: {
    padding: 20,
    gap: 20,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  initials: {
    width: 56,
    height: 56,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    fontSize: 20,
    fontWeight: '600',
  },
  identityText: {
    flex: 1,
    gap: 8,
  },
  company: {
    fontSize: 14,
    fontWeight: '500',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  role: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 30,
    letterSpacing: -0.5,
  },
  primaryButton: {
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  primaryLabel: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryButton: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  secondaryLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    width: '100%',
  },
  saved: {
    padding: 20,
    gap: 24,
  },
  detailRow: {
    flexDirection: 'row',
    gap: 24,
    width: '100%',
  },
  detail: {
    flex: 1,
    gap: 6,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  linkField: {
    gap: 8,
    width: '100%',
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  linkText: {
    flexShrink: 1,
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  notes: {
    gap: 8,
    width: '100%',
  },
  notesTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  notesBody: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  privacy: {
    flexDirection: 'row',
    gap: 8,
    padding: 20,
    borderTopWidth: 1,
  },
  privacyText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 18,
  },
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(23, 32, 51, 0.4)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  dialog: {
    gap: 24,
    padding: 24,
    borderWidth: 1,
    borderRadius: 12,
    width: '100%',
    shadowColor: '#172033',
    shadowOpacity: 0.1,
    shadowRadius: 48,
    shadowOffset: { width: 0, height: 16 },
    elevation: 8,
  },
  dialogText: {
    gap: 8,
    width: '100%',
  },
  dialogTitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
    letterSpacing: -0.3,
  },
  dialogBody: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 22,
  },
  dialogError: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  dialogActions: {
    gap: 12,
    width: '100%',
  },
  dialogPrimary: {
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  dialogPrimaryLabel: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});
