import { router } from 'expo-router';

import { ApplicationForm } from '@/components/application-form';
import { useApplications } from '@/store/applications';

export default function AddApplicationScreen() {
  const { addApplication } = useApplications();
  return (
    <ApplicationForm
      title="Add application"
      saveLabel="Save application"
      onSubmit={async (draft) => {
        await addApplication(draft);
        router.back();
      }}
    />
  );
}
