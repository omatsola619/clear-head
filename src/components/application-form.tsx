import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/app-chrome';
import { DateTimeField } from '@/components/date-time-field';
import { SelectField, TextField } from '@/components/form-controls';
import { BottomTabInset } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import {
  JOB_SOURCES,
  STATUS_LABEL,
  STATUS_ORDER,
  type Application,
  type ApplicationDraft,
  type ApplicationStatus,
} from '@/store/applications';

const STATUS_OPTIONS = STATUS_ORDER.map((key) => STATUS_LABEL[key]);

function statusFromLabel(label: string): ApplicationStatus {
  const entry = STATUS_ORDER.find((key) => STATUS_LABEL[key] === label);
  return entry ?? 'applied';
}

type FormState = {
  company: string;
  role: string;
  source: string;
  sourceName: string;
  appliedOn: string;
  jobPostLink: string;
  statusLabel: string;
  interviewDate: string;
  interviewTime: string;
  notes: string;
};

function toFormState(initial?: Application): FormState {
  return {
    company: initial?.company ?? '',
    role: initial?.role ?? '',
    source: initial?.source ?? '',
    sourceName: initial?.sourceName ?? '',
    appliedOn: initial?.appliedOn ?? '',
    jobPostLink: initial?.jobPostLink ?? '',
    statusLabel: STATUS_LABEL[initial?.status ?? 'applied'],
    interviewDate: initial?.interviewDate ?? '',
    interviewTime: initial?.interviewTime ?? '',
    notes: initial?.notes ?? '',
  };
}

export function ApplicationForm({
  title,
  saveLabel,
  initial,
  onSubmit,
}: {
  title: string;
  saveLabel: string;
  initial?: Application;
  onSubmit: (draft: ApplicationDraft) => Promise<void>;
}) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState<FormState>(() => toFormState(initial));
  const [discardVisible, setDiscardVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const pristine = useMemo(() => JSON.stringify(toFormState(initial)), [initial]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const dirty = JSON.stringify(form) !== pristine;

  const handleBack = () => {
    if (saving) return;
    if (dirty) {
      setDiscardVisible(true);
    } else {
      router.back();
    }
  };

  const handleSave = async () => {
    if (saving) return;
    const missing: string[] = [];
    if (!form.company.trim()) missing.push('Company name');
    if (!form.role.trim()) missing.push('Job title');
    if (!form.source.trim()) missing.push('Job source');
    if (form.source === 'Other' && !form.sourceName.trim()) missing.push('Source name');
    if (!form.appliedOn.trim()) missing.push('Date applied');
    if (missing.length > 0) {
      setError(`Please fill in: ${missing.join(', ')}.`);
      return;
    }

    const trimmed = (v: string) => (v.trim() ? v.trim() : undefined);
    const draft: ApplicationDraft = {
      company: form.company.trim(),
      role: form.role.trim(),
      source: form.source,
      sourceName: form.source === 'Other' ? trimmed(form.sourceName) : undefined,
      appliedOn: form.appliedOn,
      jobPostLink: trimmed(form.jobPostLink),
      status: statusFromLabel(form.statusLabel),
      interviewDate: form.interviewDate || undefined,
      interviewTime: form.interviewTime || undefined,
      notes: trimmed(form.notes),
    };

    setError(null);
    setSaving(true);
    try {
      await onSubmit(draft);
      // On success the screen navigates away.
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
      setSaving(false);
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.surface }]}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: theme.card }}>
        <ScreenHeader title={title} onBack={handleBack} rightLabel="Save" onRightPress={handleSave} />
      </SafeAreaView>

      <ScrollView
        contentContainerStyle={{ paddingBottom: BottomTabInset + insets.bottom }}
        keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          <View style={styles.intro}>
            <Text style={[styles.introText, { color: theme.textMuted }]}>
              Save the details you want to remember about this role.
            </Text>
            <Text style={[styles.required, { color: theme.textMuted }]}>* Required fields</Text>
          </View>

          <TextField
            label="Company name *"
            placeholder="e.g. Paystack"
            value={form.company}
            onChangeText={(v) => set('company', v)}
          />
          <TextField
            label="Job title *"
            placeholder="e.g. Frontend Engineer"
            value={form.role}
            onChangeText={(v) => set('role', v)}
          />
          <SelectField
            label="Job source *"
            placeholder="Select source"
            value={form.source}
            options={JOB_SOURCES}
            onSelect={(v) => set('source', v)}
          />
          {form.source === 'Other' ? (
            <TextField
              label="Source name"
              placeholder="e.g. Community newsletter"
              value={form.sourceName}
              onChangeText={(v) => set('sourceName', v)}
            />
          ) : null}
          <DateTimeField
            label="Date applied *"
            mode="date"
            placeholder="Select date"
            value={form.appliedOn}
            onChange={(v) => set('appliedOn', v)}
          />
          <TextField
            label="Job post link"
            optional
            placeholder="https://paystack.com/careers"
            autoCapitalize="none"
            keyboardType="url"
            value={form.jobPostLink}
            onChangeText={(v) => set('jobPostLink', v)}
          />
          <SelectField
            label="Status"
            value={form.statusLabel}
            options={STATUS_OPTIONS}
            onSelect={(v) => set('statusLabel', v)}
          />
          <DateTimeField
            label="Interview date"
            optional
            mode="date"
            placeholder="Select date"
            value={form.interviewDate}
            onChange={(v) => set('interviewDate', v)}
          />
          <DateTimeField
            label="Interview time"
            optional
            mode="time"
            placeholder="Select time"
            value={form.interviewTime}
            onChange={(v) => set('interviewTime', v)}
          />
          <TextField
            label="Notes"
            optional
            multiline
            placeholder="Add a short note about this application"
            value={form.notes}
            onChangeText={(v) => set('notes', v)}
          />
        </View>

        <View style={[styles.actions, { borderTopColor: theme.cardBorder }]}>
          {error ? <Text style={[styles.error, { color: theme.danger }]}>{error}</Text> : null}
          <Pressable
            accessibilityRole="button"
            onPress={handleSave}
            disabled={saving}
            style={({ pressed }) => [
              styles.primaryButton,
              { backgroundColor: theme.primary, opacity: pressed || saving ? 0.6 : 1 },
            ]}>
            <Text style={styles.primaryLabel}>{saving ? 'Saving…' : saveLabel}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={handleBack}
            style={({ pressed }) => [
              styles.secondaryButton,
              { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: pressed ? 0.9 : 1 },
            ]}>
            <Text style={[styles.secondaryLabel, { color: theme.textStrong }]}>Cancel</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Modal transparent visible={discardVisible} animationType="fade" onRequestClose={() => setDiscardVisible(false)}>
        <View style={styles.scrim}>
          <View style={[styles.dialog, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <View style={styles.dialogText}>
              <Text style={[styles.dialogTitle, { color: theme.textStrong }]}>
                Discard unsaved changes?
              </Text>
              <Text style={[styles.dialogBody, { color: theme.textMuted }]}>
                Your changes won’t be saved. You can keep editing or discard them.
              </Text>
            </View>
            <View style={styles.dialogActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setDiscardVisible(false)}
                style={({ pressed }) => [
                  styles.primaryButton,
                  { backgroundColor: theme.primary, opacity: pressed ? 0.9 : 1 },
                ]}>
                <Text style={styles.primaryLabel}>Keep editing</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setDiscardVisible(false);
                  router.back();
                }}
                style={({ pressed }) => [
                  styles.secondaryButton,
                  { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: pressed ? 0.9 : 1 },
                ]}>
                <Text style={[styles.secondaryLabel, { color: theme.danger }]}>Discard changes</Text>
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
  content: {
    padding: 20,
    gap: 20,
  },
  intro: {
    gap: 8,
    width: '100%',
  },
  introText: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
  },
  required: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 20,
  },
  actions: {
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
    borderTopWidth: 1,
  },
  error: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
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
  dialogActions: {
    gap: 12,
    width: '100%',
  },
});
