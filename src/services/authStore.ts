import { StudentProfile } from '../types';
import { supabase, isSupabaseConfigured } from './supabase';
import { clearAllSessionMemoryCaches, setActiveUserScope } from './userStorage';

let activeMemoryProfile: StudentProfile | null = null;

export const createDefaultProfile = (email: string, name: string, id?: string): StudentProfile => {
  return {
    id: id || `usr_${Date.now()}`,
    email,
    name: name || email.split('@')[0],
    levelBadge: 'Uncalibrated (Choose Level)',
    streakDays: 0,
    bestStreak: 0,
    lastActiveDate: null,
    selfAssessedTier: null,
    diagnosticCompleted: false,
    diagnosticScore: null,
    accuracyRate: 0,
    nextRecommendedStep: {
      module: 'Initial Assessment',
      topic: 'Baseline Placement Diagnostic',
      estimatedMinutes: 65
    },
    masteredConcepts: [],
    activeMisconceptions: [],
    retentionSchedule: [],
    moduleProgress: {
      basics: 0,
      array: 0,
      'linked-list': 0,
      stack: 0,
      queue: 0
    }
  };
};

export const getSavedProfile = (): StudentProfile | null => {
  return activeMemoryProfile;
};

export const saveProfile = (profile: StudentProfile): void => {
  activeMemoryProfile = profile;
  setActiveUserScope(profile.email || profile.id);
};

export const clearSavedProfile = (): void => {
  activeMemoryProfile = null;
  clearAllSessionMemoryCaches();
};

export const authService = {
  async restoreSession(): Promise<StudentProfile | null> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return activeMemoryProfile;

        const email = user.email || '';
        const name =
          user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          (email ? email.split('@')[0] : 'Learner');
        const profile = createDefaultProfile(email, name, user.id);
        saveProfile(profile);
        return profile;
      } catch {
        return activeMemoryProfile;
      }
    }
    return activeMemoryProfile;
  },

  async signUp(email: string, password: string, name: string): Promise<StudentProfile> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name, name }
        }
      });

      if (error) {
        if (
          error.message.toLowerCase().includes('rate limit') ||
          error.message.toLowerCase().includes('already registered')
        ) {
          const signInRes = await supabase.auth.signInWithPassword({ email, password });
          if (signInRes.data.user) {
            const profile = createDefaultProfile(
              email,
              signInRes.data.user.user_metadata?.full_name ||
                signInRes.data.user.user_metadata?.name ||
                name,
              signInRes.data.user.id
            );
            saveProfile(profile);
            return profile;
          }
        }
        throw error;
      }

      const profile = createDefaultProfile(email, name, data.user?.id);
      saveProfile(profile);
      return profile;
    }

    const profile = createDefaultProfile(email, name);
    saveProfile(profile);
    return profile;
  },

  async signIn(email: string, password: string): Promise<StudentProfile> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) throw error;
      const profile = createDefaultProfile(
        email,
        data.user?.user_metadata?.full_name ||
          data.user?.user_metadata?.name ||
          email.split('@')[0],
        data.user?.id
      );
      saveProfile(profile);
      return profile;
    }

    const profile = createDefaultProfile(email, email.split('@')[0]);
    saveProfile(profile);
    return profile;
  },

  async signInWithOAuth(provider: 'github' | 'google'): Promise<StudentProfile | null> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: window.location.origin
        }
      });
      if (error) throw error;
      return null;
    }

    const profile = createDefaultProfile(
      `dev_${provider}@traceon.io`,
      provider === 'github' ? 'GitHub C++ Dev' : 'Google Scholar'
    );
    saveProfile(profile);
    return profile;
  },

  async signOut(): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    clearSavedProfile();
  }
};
