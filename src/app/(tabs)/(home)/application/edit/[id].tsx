import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ApplicationForm } from '@/components/application-form';
import { useTheme } from '@/hooks/use-theme';
import { useApplications } from '@/store/applications';

export default function EditApplicationScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getApplication, updateApplication } = useApplications();
  const application = getApplication(id);

  if (!application) {
    return (
      <View style={[styles.missing, { backgroundColor: theme.surface }]}>
        <Text style={{ color: theme.textMuted }}>This application is no longer available.</Text>
      </View>
    );
  }

  return (
    <ApplicationForm
      title="Edit application"
      saveLabel="Save changes"
      initial={application}
      onSubmit={async (draft) => {
        await updateApplication(id, draft);
        router.back();
      }}
    />
  );
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});
