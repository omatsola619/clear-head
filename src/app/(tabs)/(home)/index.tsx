import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-chrome';
import { ApplicationCard } from '@/components/application-card';
import { ClearIcon, NoMatchIcon, PlusIcon, SearchIcon } from '@/components/icons';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { STATUS_LABEL, STATUS_ORDER, useApplications, type ApplicationStatus } from '@/store/applications';

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { applications, loading } = useApplications();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [activeStatus, setActiveStatus] = useState<ApplicationStatus>('applied');

  const searching = query.trim().length > 0;

  const counts = useMemo(() => {
    const base: Record<ApplicationStatus, number> = { applied: 0, interviewing: 0, offer: 0, rejected: 0 };
    for (const app of applications) base[app.status] += 1;
    return base;
  }, [applications]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return applications.filter(
      (a) => a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q),
    );
  }, [applications, query]);

  const tabResults = useMemo(
    () => applications.filter((a) => a.status === activeStatus),
    [applications, activeStatus],
  );

  const open = (id: string) => router.push(`/application/${id}`);

  return (
    <View style={[styles.root, { backgroundColor: theme.surface }]}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: theme.card }}>
        <AppHeader title="Home" showAvatar />
      </SafeAreaView>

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
          onPress={() => router.push('/application/add')}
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
              {
                backgroundColor: theme.card,
                borderColor: focused || searching ? theme.primary : theme.cardBorder,
                paddingRight: searching ? 2 : 14,
              },
            ]}>
            <SearchIcon size={18} color={theme.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Search by company or job title"
              placeholderTextColor={theme.textMuted}
              style={[styles.searchText, { color: theme.textStrong }]}
            />
            {searching ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={() => setQuery('')}
                style={styles.clear}>
                <ClearIcon size={16} color={theme.textMuted} />
              </Pressable>
            ) : null}
          </View>
        </View>

        {loading ? (
          <ActivityIndicator color={theme.primary} style={styles.loading} />
        ) : searching ? (
          <>
            <View style={styles.resultsSummary}>
              <Text style={[styles.resultsCount, { color: theme.textStrong }]}>
                {searchResults.length} matching application{searchResults.length === 1 ? '' : 's'}
              </Text>
              <Text style={[styles.resultsScope, { color: theme.textMuted }]}>All statuses</Text>
            </View>

            {searchResults.length > 0 ? (
              <View style={styles.list}>
                {searchResults.map((app) => (
                  <ApplicationCard key={app.id} application={app} showStatus onPress={() => open(app.id)} />
                ))}
              </View>
            ) : (
              <View style={styles.noMatch}>
                <View style={[styles.noMatchIcon, { backgroundColor: theme.chip }]}>
                  <NoMatchIcon size={24} color={theme.textMuted} />
                </View>
                <Text style={[styles.noMatchTitle, { color: theme.textStrong }]}>
                  No matching applications
                </Text>
                <Text style={[styles.noMatchBody, { color: theme.textMuted }]}>
                  No companies or job titles match “{query.trim()}”. Try another search or clear it to
                  see all {applications.length} applications.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setQuery('')}
                  style={({ pressed }) => [
                    styles.clearSearchButton,
                    { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: pressed ? 0.9 : 1 },
                  ]}>
                  <Text style={[styles.clearSearchLabel, { color: theme.textStrong }]}>Clear search</Text>
                </Pressable>
              </View>
            )}
          </>
        ) : (
          <>
            {/* Status navigation */}
            <View style={[styles.statusNav, { borderBottomColor: theme.cardBorder }]}>
              {STATUS_ORDER.map((status) => {
                const active = status === activeStatus;
                return (
                  <Pressable
                    key={status}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: active }}
                    onPress={() => setActiveStatus(status)}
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
                      ]}
                      numberOfLines={1}>
                      {STATUS_LABEL[status]}
                    </Text>
                    <Text style={[styles.statusCount, { color: active ? theme.primary : theme.textMuted }]}>
                      {counts[status]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.list}>
              {tabResults.length > 0 ? (
                tabResults.map((app) => (
                  <ApplicationCard key={app.id} application={app} onPress={() => open(app.id)} />
                ))
              ) : (
                <Text style={[styles.emptyTab, { color: theme.textMuted }]}>
                  No {STATUS_LABEL[activeStatus].toLowerCase()} applications yet.
                </Text>
              )}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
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
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingLeft: 14,
    borderWidth: 1,
    borderRadius: 10,
  },
  searchText: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },
  clear: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultsSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultsCount: {
    fontSize: 14,
    fontWeight: '600',
  },
  resultsScope: {
    fontSize: 12,
    fontWeight: '400',
  },
  list: {
    gap: 12,
  },
  loading: {
    paddingVertical: Spacing.six,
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
  emptyTab: {
    fontSize: 14,
    paddingVertical: Spacing.four,
    textAlign: 'center',
  },
  noMatch: {
    gap: 16,
    alignItems: 'center',
    paddingVertical: 32,
  },
  noMatchIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noMatchTitle: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
  noMatchBody: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 22,
    textAlign: 'center',
  },
  clearSearchButton: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearSearchLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
});
