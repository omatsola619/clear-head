import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { supabase } from '@/lib/supabase';
import { useAuth } from '@/store/auth';

export type ApplicationStatus = 'applied' | 'interviewing' | 'offer' | 'rejected';

export const JOB_SOURCES = [
  'LinkedIn',
  'Company website',
  'Job board',
  'Referral',
  'Other',
] as const;

const PRESET_SOURCES = JOB_SOURCES.filter((s) => s !== 'Other') as string[];

export const STATUS_ORDER: ApplicationStatus[] = ['applied', 'interviewing', 'offer', 'rejected'];

export const STATUS_LABEL: Record<ApplicationStatus, string> = {
  applied: 'Applied',
  interviewing: 'Interviewing',
  offer: 'Offer',
  rejected: 'Rejected',
};

export type Application = {
  id: string;
  company: string;
  role: string;
  status: ApplicationStatus;
  /** ISO date "YYYY-MM-DD" */
  appliedOn: string;
  source: string;
  sourceName?: string;
  jobPostLink?: string;
  /** ISO date "YYYY-MM-DD" */
  interviewDate?: string;
  /** ISO time "HH:MM:SS" */
  interviewTime?: string;
  notes?: string;
};

export type ApplicationDraft = Omit<Application, 'id'>;

type Row = {
  id: string;
  company: string;
  job_title: string;
  job_source: string;
  date_applied: string;
  status: ApplicationStatus;
  job_url: string | null;
  interview_date: string | null;
  interview_time: string | null;
  notes: string | null;
};

function fromRow(row: Row): Application {
  const isPreset = PRESET_SOURCES.includes(row.job_source);
  return {
    id: row.id,
    company: row.company,
    role: row.job_title,
    status: row.status,
    appliedOn: row.date_applied,
    source: isPreset ? row.job_source : 'Other',
    sourceName: isPreset ? undefined : row.job_source,
    jobPostLink: row.job_url ?? undefined,
    interviewDate: row.interview_date ?? undefined,
    interviewTime: row.interview_time ?? undefined,
    notes: row.notes ?? undefined,
  };
}

function toPayload(draft: ApplicationDraft) {
  return {
    company: draft.company,
    job_title: draft.role,
    job_source: draft.source === 'Other' ? (draft.sourceName?.trim() || 'Other') : draft.source,
    date_applied: draft.appliedOn,
    status: draft.status,
    job_url: draft.jobPostLink ?? null,
    interview_date: draft.interviewDate ?? null,
    interview_time: draft.interviewTime ?? null,
    notes: draft.notes ?? null,
  };
}

type ApplicationsContextValue = {
  applications: Application[];
  loading: boolean;
  getApplication: (id: string) => Application | undefined;
  addApplication: (draft: ApplicationDraft) => Promise<string>;
  updateApplication: (id: string, draft: ApplicationDraft) => Promise<void>;
  deleteApplication: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
};

const ApplicationsContext = createContext<ApplicationsContextValue | null>(null);

export function ApplicationsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!userId) {
      setApplications([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .order('date_applied', { ascending: false })
      .order('created_at', { ascending: false });
    if (!error && data) {
      setApplications((data as Row[]).map(fromRow));
    }
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    let active = true;
    (async () => {
      if (!userId) {
        if (active) {
          setApplications([]);
          setLoading(false);
        }
        return;
      }
      setLoading(true);
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .order('date_applied', { ascending: false })
        .order('created_at', { ascending: false });
      if (active && !error && data) {
        setApplications((data as Row[]).map(fromRow));
      }
      if (active) setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [userId]);

  const getApplication = useCallback(
    (id: string) => applications.find((a) => a.id === id),
    [applications],
  );

  const addApplication = useCallback(async (draft: ApplicationDraft) => {
    const { data, error } = await supabase
      .from('applications')
      .insert(toPayload(draft))
      .select('*')
      .single();
    if (error || !data) throw new Error(error?.message ?? 'Could not save the application.');
    const created = fromRow(data as Row);
    setApplications((prev) => [created, ...prev]);
    return created.id;
  }, []);

  const updateApplication = useCallback(async (id: string, draft: ApplicationDraft) => {
    const { data, error } = await supabase
      .from('applications')
      .update(toPayload(draft))
      .eq('id', id)
      .select('*')
      .single();
    if (error || !data) throw new Error(error?.message ?? 'Could not save your changes.');
    const updated = fromRow(data as Row);
    setApplications((prev) => prev.map((a) => (a.id === id ? updated : a)));
  }, []);

  const deleteApplication = useCallback(async (id: string) => {
    const { error } = await supabase.from('applications').delete().eq('id', id);
    if (error) throw new Error(error.message ?? 'Could not delete the application.');
    setApplications((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      applications,
      loading,
      getApplication,
      addApplication,
      updateApplication,
      deleteApplication,
      refresh,
    }),
    [applications, loading, getApplication, addApplication, updateApplication, deleteApplication, refresh],
  );

  return <ApplicationsContext.Provider value={value}>{children}</ApplicationsContext.Provider>;
}

export function useApplications() {
  const ctx = useContext(ApplicationsContext);
  if (!ctx) {
    throw new Error('useApplications must be used within an ApplicationsProvider');
  }
  return ctx;
}

export function initialsOf(company: string) {
  const trimmed = company.trim();
  return trimmed ? trimmed[0].toUpperCase() : '?';
}
