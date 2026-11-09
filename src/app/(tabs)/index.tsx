import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { PlusIcon, SearchIcon } from '@/components/icons';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type StatusKey = 'applied' | 'interviewing' | 'offer' | 'rejected';

const STATUSES: { key: StatusKey; label: string; count: number }[] = [
  { key: 'applied', label: 'Applied', count: 3 },
  { key: 'interviewing', label: 'Interviewing', count: 2 },
  { key: 'offer', label: 'Offer', count: 1 },
  { key: 'rejected', label: 'Rejected', count: 1 },
];

type Application = {
  id: string;
  company: string;
  initial: string;
  role: string;
  appliedOn: string;
};

const APPLICATIONS: Application[] = [
  { id: '1', company: 'Paystack', initial: 'P', role: 'Frontend Engineer', appliedOn: 'Applied 14 Oct 2026' },
  { id: '2', company: 'Flutterwave', initial: 'F', role: 'Product Engineer', appliedOn: 'Applied 12 Oct 2026' },
  { id: '3', company: 'Andela', initial: 'A', role: 'Software Engineer', appliedOn: 'Applied 9 Oct 2026' },
];

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [activeStatus, setActiveStatus] = useState<StatusKey>('applied');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return APPLICATIONS;
    return APPLICATIONS.filter(
      (a) => a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <View style={[styles.root, { backgroundColor: theme.surface }]}>
      {/* App header */}
      <SafeAreaView edges={['top']} style={{ backgroundColor: theme.card }}>
        <View style={[styles.header, { borderBottomColor: theme.cardBorder }]}>
          <Text style={[styles.headerTitle, { color: theme.textStrong }]}>Home</Text>
          <View style={styles.account}>
            <View style={[styles.avatar, { backgroundColor: theme.primarySoft }]}>
              <Text style={[styles.avatarText, { color: theme.primary }]}>AM</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>

      {/* Workspace */}
      <ScrollView
        style={{ backgroundColor: theme.surface }}
        contentContainerStyle={[
          styles.workspace,
          { paddingBottom: Spacing.five + BottomTabInset + insets.bottom },
        ]}
        keyboardShouldPersistTaps="handled">
        {/* Introduction */}
        <View style={styles.intro}>
          <Text style={[styles.introTitle, { color: theme.textStrong }]}>Job applications</Text>
          <Text style={[styles.introSubtitle, { color: theme.textMuted }]}>
            Keep track of every role you’ve applied for.
          </Text>
        </View>

        {/* Add application */}
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.addButton,
            { backgroundColor: theme.primary, opacity: pressed ? 0.9 : 1 },
          ]}>
          <PlusIcon size={18} />
          <Text style={styles.addButtonText}>Add application</Text>
        </Pressable>

        {/* Search */}
        <View style={styles.searchSection}>
          <Text style={[styles.searchLabel, { color: theme.textStrong }]}>Search applications</Text>
          <View
            style={[
              styles.searchInput,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
            ]}>
            <SearchIcon size={18} color={theme.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search by company or job title"
              placeholderTextColor={theme.textMuted}
              style={[styles.searchText, { color: theme.textStrong }]}
            />
          </View>
        </View>

        {/* Status navigation */}
        <View style={[styles.statusNav, { borderBottomColor: theme.cardBorder }]}>
          {STATUSES.map((status) => {
            const active = status.key === activeStatus;
            return (
              <Pressable
                key={status.key}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                onPress={() => setActiveStatus(status.key)}
                style={[
                  styles.statusTab,
                  {
                    backgroundColor: active ? theme.primarySoft : 'transparent',
                    borderBottomColor: active ? theme.primary : 'transparent',
                  },
                ]}>
                <Text
                  style={[
                    styles.statusLabel,
                    { color: active ? theme.primary : theme.textMuted, fontWeight: active ? '600' : '400' },
                  ]}>
                  {status.label}
                </Text>
                <Text
                  style={[
                    styles.statusCount,
                    { color: active ? theme.primary : theme.textMuted },
                  ]}>
                  {status.count}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Applications */}
        <View style={styles.applications}>
          {filtered.map((app) => (
            <Pressable
              key={app.id}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.card,
                { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: pressed ? 0.95 : 1 },
              ]}>
              <View style={styles.company}>
                <View style={[styles.companyInitials, { backgroundColor: theme.neutralSoft }]}>
                  <Text style={[styles.companyInitialsText, { color: theme.textMuted }]}>
                    {app.initial}
                  </Text>
                </View>
                <Text style={[styles.companyName, { color: theme.textStrong }]}>{app.company}</Text>
              </View>
              <Text style={[styles.role, { color: theme.textStrong }]}>{app.role}</Text>
              <Text style={[styles.appliedOn, { color: theme.textMuted }]}>{app.appliedOn}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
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
  workspace: {
    paddingHorizontal: 20,
    paddingTop: Spacing.four,
    gap: Spacing.four,
  },
  intro: {
    gap: Spacing.two,
  },
  introTitle: {
    fontSize: 26,
    fontWeight: '600',
    letterSpacing: -0.7,
  },
  introSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
  },
  addButton: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 10,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  searchSection: {
    gap: Spacing.two,
  },
  searchLabel: {
    fontSize: 14,
    fontWeight: '400',
  },
  searchInput: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: 10,
  },
  searchText: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },
  statusNav: {
    flexDirection: 'row',
    borderBottomWidth: 1,
  },
  statusTab: {
    flex: 1,
    height: 66,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderBottomWidth: 2,
  },
  statusLabel: {
    fontSize: 13,
  },
  statusCount: {
    fontSize: 12,
    fontWeight: '600',
  },
  applications: {
    gap: Spacing.three - 4,
  },
  card: {
    gap: Spacing.three - 4,
    padding: Spacing.three,
    borderWidth: 1,
    borderRadius: 12,
  },
  company: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three - 4,
  },
  companyInitials: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyInitialsText: {
    fontSize: 14,
    fontWeight: '600',
  },
  companyName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  role: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 23,
  },
  appliedOn: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 20,
  },
});
