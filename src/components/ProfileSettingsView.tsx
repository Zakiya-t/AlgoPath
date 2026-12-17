import React, { useEffect, useMemo, useState } from 'react';
import {
  StudentProfile,
  StudentDashboardData,
  NavigationTab
} from '../types';
import {
  User,
  Sparkles,
  Database,
  Download,
  CheckCircle2,
  AlertTriangle,
  Github,
  Globe,
  Code2,
  ShieldCheck,
  Check,
  LogOut,
  Crown,
  Bell,
  Lock,
  Volume2,
  VolumeX,
  Key,
  Trash2,
  RotateCcw,
  Loader2
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import {
  getCalibrationLockState,
  saveStudentDashboardData
} from '../services/learnerEngine';

interface ProfileSettingsViewProps {
  user: StudentProfile;
  dashboardData: StudentDashboardData | null;
  initialSection?: SettingsSection;
  sectionNavNonce?: number;
  onUpdateUser: (updatedUser: StudentProfile) => void;
  onUpdateDashboardData: (updatedData: StudentDashboardData) => void;
  onNavigateTab: (tab: NavigationTab) => void;
  onOpenLevelModal: () => void;
  onSignOut: () => void;
}

type SettingsSection = 'profile' | 'pro' | 'notifications' | 'security' | 'data';

const detectClientEnvironment = (): string => {
  if (typeof navigator === 'undefined') return 'Web Browser';
  const ua = navigator.userAgent || '';
  let os = 'Desktop';
  if (/Windows NT/i.test(ua)) os = 'Windows';
  else if (/Mac OS X/i.test(ua)) os = 'macOS';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/iPhone|iPad/i.test(ua)) os = 'iOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Browser';
  if (/Edg\//i.test(ua)) browser = 'Microsoft Edge';
  else if (/Chrome\//i.test(ua)) browser = 'Chrome';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/Safari\//i.test(ua)) browser = 'Safari';

  return `${os} • ${browser}`;
};

export const ProfileSettingsView: React.FC<ProfileSettingsViewProps> = ({
  user,
  dashboardData,
  initialSection = 'profile',
  sectionNavNonce = 0,
  onUpdateUser,
  onUpdateDashboardData,
  onNavigateTab,
  onOpenLevelModal,
  onSignOut
}) => {
  const [activeSection, setActiveSection] = useState<SettingsSection>(initialSection);

  useEffect(() => {
    if (sectionNavNonce > 0 && initialSection) {
      setActiveSection(initialSection);
    }
  }, [initialSection, sectionNavNonce]);

  // ==========================================
  // 1. USER PROFILE DETAILS (Real DB-backed state)
  // ==========================================
  const [name, setName] = useState<string>(user.name || '');
  const [handle, setHandle] = useState<string>('');
  const [email] = useState<string>(user.email || '');
  const [phone, setPhone] = useState<string>('');
  const [college, setCollege] = useState<string>('');
  const [degree, setDegree] = useState<string>('');
  const [gradYear, setGradYear] = useState<string>('');
  const [targetRole, setTargetRole] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [bio, setBio] = useState<string>('');
  const [github, setGithub] = useState<string>('');
  const [leetcode, setLeetcode] = useState<string>('');
  const [linkedin, setLinkedin] = useState<string>('');
  const [website, setWebsite] = useState<string>('');
  const [isPublicProfile, setIsPublicProfile] = useState<boolean>(true);

  // ==========================================
  // 2. TRACEON PRO & NEXT-TIER UPGRADE
  // ==========================================
  const [isProMember, setIsProMember] = useState<boolean>(false);
  const [selectedProPlan, setSelectedProPlan] = useState<'student' | 'placement'>('placement');

  // ==========================================
  // 3. NOTIFICATIONS & STREAK REMINDERS
  // ==========================================
  const [streakProtectionReminder, setStreakProtectionReminder] = useState<boolean>(true);
  const [dailyProblemAlert, setDailyProblemAlert] = useState<boolean>(true);
  const [soundEffects, setSoundEffects] = useState<boolean>(true);
  const [weeklyDigest, setWeeklyDigest] = useState<boolean>(false);
  const [assessmentEmail, setAssessmentEmail] = useState<boolean>(true);

  // ==========================================
  // 4. SECURITY & PASSWORDS
  // ==========================================
  const [authProvider, setAuthProvider] = useState<string>('email');
  const [currentPassword, setCurrentPassword] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState<boolean>(false);
  const [passwordStatus, setPasswordStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Feedback states
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [isCloudSyncing, setIsCloudSyncing] = useState<boolean>(false);
  const [cloudSyncSuccess, setCloudSyncSuccess] = useState<boolean>(false);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<boolean>(false);

  useEffect(() => {
    setName(user.name || '');
  }, [user.name]);

  // Hydrate directly from DB-backed dashboardData.preferences
  useEffect(() => {
    const p = dashboardData?.preferences;
    if (!p || typeof p !== 'object') return;
    if (typeof p.handle === 'string') setHandle(p.handle);
    if (typeof p.phone === 'string') setPhone(p.phone);
    if (typeof p.college === 'string') setCollege(p.college);
    if (typeof p.degree === 'string') setDegree(p.degree);
    if (typeof p.gradYear === 'string') setGradYear(p.gradYear);
    if (typeof p.targetRole === 'string') setTargetRole(p.targetRole);
    if (typeof p.location === 'string') setLocation(p.location);
    if (typeof p.bio === 'string') setBio(p.bio);
    if (typeof p.github === 'string') setGithub(p.github);
    if (typeof p.leetcode === 'string') setLeetcode(p.leetcode);
    if (typeof p.linkedin === 'string') setLinkedin(p.linkedin);
    if (typeof p.website === 'string') setWebsite(p.website);
    if (typeof p.isPublicProfile === 'boolean') setIsPublicProfile(p.isPublicProfile);
    if (typeof p.isProMember === 'boolean') setIsProMember(p.isProMember);
    if (typeof p.streakProtectionReminder === 'boolean') setStreakProtectionReminder(p.streakProtectionReminder);
    if (typeof p.dailyProblemAlert === 'boolean') setDailyProblemAlert(p.dailyProblemAlert);
    if (typeof p.soundEffects === 'boolean') setSoundEffects(p.soundEffects);
    if (typeof p.weeklyDigest === 'boolean') setWeeklyDigest(p.weeklyDigest);
    if (typeof p.assessmentEmail === 'boolean') setAssessmentEmail(p.assessmentEmail);
    if (typeof p.twoFactorEnabled === 'boolean') setTwoFactorEnabled(p.twoFactorEnabled);
  }, [dashboardData?.preferences]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    supabase.auth
      .getUser()
      .then(({ data }) => {
        const provider = data.user?.app_metadata?.provider;
        if (typeof provider === 'string' && provider.trim()) {
          setAuthProvider(provider);
        }
      })
      .catch(() => {});
  }, [user.id]);

  const calibrationLock = useMemo(
    () => getCalibrationLockState(dashboardData),
    [dashboardData]
  );

  const profileCompletionPct = useMemo(() => {
    const checks = [
      Boolean(name.trim()),
      Boolean(handle.trim()),
      Boolean(phone.trim()),
      Boolean(college.trim()),
      Boolean(degree.trim() && gradYear.trim()),
      Boolean(targetRole.trim()),
      Boolean(bio.trim()),
      Boolean(github.trim() || leetcode.trim() || linkedin.trim())
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [name, handle, phone, college, degree, gradYear, targetRole, bio, github, leetcode, linkedin]);

  const handleSaveAllSettings = async () => {
    const cleanName = name.trim() || user.name || email.split('@')[0] || 'Student';
    setName(cleanName);
    setIsSaving(true);

    const updatedUser: StudentProfile = {
      ...user,
      name: cleanName
    };
    onUpdateUser(updatedUser);

    const preferencesBundle = {
      ...(dashboardData?.preferences || {}),
      handle: handle.trim().replace(/^@+/, ''),
      phone: phone.trim(),
      college: college.trim(),
      degree: degree.trim(),
      gradYear: gradYear.trim(),
      targetRole: targetRole.trim(),
      location: location.trim(),
      bio: bio.trim(),
      github: github.trim(),
      leetcode: leetcode.trim(),
      linkedin: linkedin.trim(),
      website: website.trim(),
      isPublicProfile,
      isProMember,
      streakProtectionReminder,
      dailyProblemAlert,
      soundEffects,
      weeklyDigest,
      assessmentEmail,
      twoFactorEnabled
    };

    try {
      if (isSupabaseConfigured && supabase) {
        await supabase.auth
          .updateUser({ data: { full_name: cleanName, name: cleanName } })
          .catch(() => {});
      }

      if (dashboardData) {
        const nextDashboard: StudentDashboardData = {
          ...dashboardData,
          name: cleanName,
          preferences: preferencesBundle
        };
        onUpdateDashboardData(nextDashboard);

        if (isSupabaseConfigured && supabase) {
          setIsCloudSyncing(true);
          await saveStudentDashboardData(nextDashboard);
          setCloudSyncSuccess(true);
          setTimeout(() => setCloudSyncSuccess(false), 3000);
        }
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch (err) {
      console.warn('Cloud sync on settings save:', err);
    } finally {
      setIsCloudSyncing(false);
      setIsSaving(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);

    if (newPassword.length < 8) {
      setPasswordStatus({
        type: 'error',
        message: 'New password must be at least 8 characters long.'
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus({
        type: 'error',
        message: 'New password and confirmation do not match.'
      });
      return;
    }
    if (!isSupabaseConfigured || !supabase) {
      setPasswordStatus({
        type: 'error',
        message: 'Cloud authentication is not configured in this environment.'
      });
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        setPasswordStatus({ type: 'error', message: error.message });
      } else {
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setPasswordStatus({
          type: 'success',
          message: 'Password updated successfully.'
        });
      }
    } catch (err: any) {
      setPasswordStatus({
        type: 'error',
        message: err?.message || 'Unable to update password.'
      });
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const handleExportData = () => {
    const exportBundle = {
      systemVersion: 'AlgoPath (Placement Edition)',
      exportedAt: new Date().toISOString(),
      studentProfile: {
        id: user.id,
        name,
        handle,
        email,
        phone,
        academic: { college, degree, gradYear, location },
        targetRole,
        bio,
        socials: { github, leetcode, linkedin, website },
        isProMember
      },
      dashboardMetrics: dashboardData
    };

    const blob = new Blob([JSON.stringify(exportBundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `algopath_account_backup_${(handle || email.split('@')[0] || 'user')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleConfirmResetBaseline = () => {
    if (!dashboardData) return;
    if (calibrationLock.isLocked) {
      setShowResetConfirm(false);
      onOpenLevelModal();
      return;
    }
    const resetData: StudentDashboardData = {
      ...dashboardData,
      diagnosticCompleted: false,
      diagnosticScore: null,
      selfAssessedTier: null,
      onboardingProfile: null,
      levelBadge: 'Uncalibrated (Choose Level)',
      dsaEloRating: 800
    };
    onUpdateDashboardData(resetData);

    const resetUser: StudentProfile = {
      ...user,
      diagnosticCompleted: false,
      diagnosticScore: null,
      selfAssessedTier: null,
      levelBadge: 'Uncalibrated (Choose Level)'
    };
    onUpdateUser(resetUser);

    setShowResetConfirm(false);
    onOpenLevelModal();
  };

  const userInitial = (name || user.email || 'A').trim().charAt(0).toUpperCase();
  const cleanHandle = handle.trim().replace(/^@+/, '');
  const clientEnv = detectClientEnvironment();

  const renderToggle = (value: boolean, onToggle: () => void) => (
    <button
      type="button"
      onClick={onToggle}
      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
        value ? 'bg-emerald-600' : 'bg-slate-300'
      }`}
    >
      <span
        className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform mt-1 ${
          value ? 'translate-x-7' : 'translate-x-1'
        }`}
      />
    </button>
  );

  return (
    <div className="flex-1 py-7 px-6 sm:px-10 max-w-7xl mx-auto w-full font-sans space-y-6 animate-in fade-in duration-300">
      {/* =========================================================================
          PAGE HEADER
          ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/90">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight flex items-center gap-2.5">
            <span>Settings &amp; Preferences</span>
            {isProMember && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-xs flex items-center gap-1">
                <Crown className="w-3 h-3 fill-white" />
                PRO
              </span>
            )}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage your personal profile, developer portfolios, notifications, security, and workspace data.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveAllSettings}
          disabled={isSaving}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 cursor-pointer active:scale-95 disabled:opacity-60 self-start sm:self-auto"
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : saveSuccess ? (
            <Check className="w-4 h-4" />
          ) : (
            <CheckCircle2 className="w-4 h-4" />
          )}
          <span>{isSaving ? 'Saving...' : saveSuccess ? 'Saved!' : 'Save Changes'}</span>
        </button>
      </div>

      {/* =========================================================================
          TWO-COLUMN SETTINGS WORKSPACE (HIGH-CONTRAST CANVAS + DARK RAIL + ELEVATED CARDS)
          ========================================================================= */}
      <div className="rounded-3xl bg-slate-100 border-2 border-slate-200/90 p-4 sm:p-6 shadow-inner">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN (3 COLS): DARK OBSIDIAN NAVIGATION RAIL */}
          <aside className="md:col-span-4 lg:col-span-3 md:sticky md:top-6 bg-slate-950 text-white border border-slate-800 rounded-3xl p-4 shadow-xl space-y-4">
            {/* Quick Identity Strip */}
            <div className="p-3 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-400 to-cyan-400 text-slate-950 font-mono font-black text-base flex items-center justify-center shadow-xs flex-shrink-0">
                {userInitial}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-black text-white truncate">{name || 'Student'}</div>
                <div className="text-[11px] font-mono text-emerald-300 truncate">
                  {cleanHandle ? `@${cleanHandle}` : email}
                </div>
              </div>
            </div>

            {/* Profile Completion Mini Progress */}
            <div className="px-1 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-400 uppercase">
                <span>Profile Strength</span>
                <span className="text-emerald-400">{profileCompletionPct}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300"
                  style={{ width: `${Math.max(8, profileCompletionPct)}%` }}
                />
              </div>
            </div>

            {/* Section Nav */}
            <nav className="space-y-1.5 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setActiveSection('profile')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                  activeSection === 'profile'
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <User className="w-4 h-4 flex-shrink-0" />
                <span>User Profile</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSection('pro')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                  activeSection === 'pro'
                    ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-md'
                    : 'text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Crown className={`w-4 h-4 flex-shrink-0 ${activeSection === 'pro' ? 'text-slate-950' : 'text-amber-400'}`} />
                  <span>TraceON Pro</span>
                </div>
                <span
                  className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                    activeSection === 'pro' ? 'bg-slate-950/20 text-slate-950' : 'bg-amber-400/20 text-amber-200'
                  }`}
                >
                  NEXT TIER
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSection('notifications')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                  activeSection === 'notifications'
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Bell className="w-4 h-4 flex-shrink-0" />
                <span>Notifications &amp; Streak</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSection('security')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                  activeSection === 'security'
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Lock className="w-4 h-4 flex-shrink-0" />
                <span>Account &amp; Security</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSection('data')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                  activeSection === 'data'
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Database className="w-4 h-4 flex-shrink-0" />
                <span>Data &amp; Danger Zone</span>
              </button>
            </nav>

            {/* Sign Out Footer */}
            <div className="pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={onSignOut}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold text-rose-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>

          {/* RIGHT COLUMN (9 COLS): ELEVATED WHITE CARDS ON COOL-SLATE STAGE */}
          <div className="md:col-span-8 lg:col-span-9 space-y-5">
            {/* ===================================================================
                PANEL 1: USER PROFILE & PORTFOLIOS
                =================================================================== */}
            {activeSection === 'profile' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                {/* Public Profile Card */}
                <div className="bg-white border-2 border-slate-300/80 rounded-3xl p-6 shadow-md space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-mono font-black text-2xl flex items-center justify-center shadow-sm ring-4 ring-slate-100 flex-shrink-0">
                        {userInitial}
                      </div>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base font-black text-slate-950">{name || 'Student Profile'}</h2>
                          {cleanHandle && (
                            <span className="text-xs font-mono text-slate-500 font-bold">@{cleanHandle}</span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-300 font-bold">
                            {dashboardData?.levelBadge || 'Active Learner'}
                          </span>
                          <span
                            className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border font-bold ${
                              isProMember
                                ? 'text-amber-800 bg-amber-50 border-amber-300'
                                : 'text-slate-700 bg-slate-100 border-slate-300'
                            }`}
                          >
                            {isProMember ? '★ Pro Member' : 'Free Plan'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-600 font-medium max-w-xs sm:text-right">
                      Visible on your candidate portfolio &amp; verified certificate.
                    </p>
                  </div>

                  {/* High-Contrast 3-Column Fields Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800">Display Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                        placeholder="Your Full Name"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800">Username / Handle</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-xs font-mono font-bold text-slate-500">@</span>
                        <input
                          type="text"
                          value={cleanHandle}
                          onChange={(e) => setHandle(e.target.value.replace(/^@+/, ''))}
                          className="w-full pl-7 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                          placeholder="username"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800">Email Address (Read Only)</label>
                      <input
                        type="email"
                        value={email}
                        disabled
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-semibold text-slate-600 bg-slate-200/80 cursor-not-allowed"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800">Phone Number</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                        placeholder="+91 ..."
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800">College / University</label>
                      <input
                        type="text"
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                        placeholder="Your institution name"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800">Degree &amp; Graduation Year</label>
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={degree}
                          onChange={(e) => setDegree(e.target.value)}
                          className="col-span-2 px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                          placeholder="B.Tech CSE"
                        />
                        <input
                          type="text"
                          value={gradYear}
                          onChange={(e) => setGradYear(e.target.value)}
                          className="px-2.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                          placeholder="2027"
                        />
                      </div>
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-mono font-bold text-slate-800">Target Role</label>
                      <input
                        type="text"
                        value={targetRole}
                        onChange={(e) => setTargetRole(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                        placeholder="e.g. Software Development Engineer 1 (SDE-1)"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800">Location</label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                        placeholder="City, Country"
                      />
                    </div>

                    <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                      <label className="text-xs font-mono font-bold text-slate-800">Bio / About Me</label>
                      <textarea
                        rows={2}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="w-full p-3 rounded-xl border border-slate-300 text-xs font-semibold text-slate-950 leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                        placeholder="Tell recruiters about your C++ and algorithmic problem-solving interests..."
                      />
                    </div>
                  </div>
                </div>

                {/* Connected Developer Portfolios */}
                <div className="bg-white border-2 border-slate-300/80 rounded-3xl p-6 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <h3 className="text-sm font-black text-slate-950 flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-emerald-600" />
                        <span>Connected Social &amp; Coding Portfolios</span>
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Link your public repositories and competitive coding handles.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800 flex items-center gap-1.5">
                        <Github className="w-3.5 h-3.5 text-slate-900" />
                        <span>GitHub Username</span>
                      </label>
                      <input
                        type="text"
                        value={github}
                        onChange={(e) => setGithub(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-semibold text-slate-950 bg-slate-100/90 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-colors"
                        placeholder="github username"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800 flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-amber-600" />
                        <span>LeetCode Profile</span>
                      </label>
                      <input
                        type="text"
                        value={leetcode}
                        onChange={(e) => setLeetcode(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-semibold text-slate-950 bg-slate-100/90 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-colors"
                        placeholder="leetcode handle"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-sky-600" />
                        <span>LinkedIn Profile URL</span>
                      </label>
                      <input
                        type="text"
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-semibold text-slate-950 bg-slate-100/90 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-colors"
                        placeholder="https://linkedin.com/in/..."
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Personal Website</span>
                      </label>
                      <input
                        type="text"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-semibold text-slate-950 bg-slate-100/90 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-colors"
                        placeholder="https://..."
                      />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-300/80 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono font-bold text-slate-900 block">
                        Public Candidate Portfolio
                      </span>
                      <span className="text-[11px] text-slate-600">
                        Allow your verified placement readiness scorecard to be viewed via a shareable link.
                      </span>
                    </div>
                    {renderToggle(isPublicProfile, () => setIsPublicProfile(!isPublicProfile))}
                  </div>
                </div>
              </div>
            )}

            {/* ===================================================================
                PANEL 2: TRACEON PRO & NEXT-TIER UPGRADE
                =================================================================== */}
            {activeSection === 'pro' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden border-2 border-amber-400/50">
                  <div className="absolute right-0 top-0 w-56 h-56 bg-white/10 rounded-full blur-3xl pointer-events-none -mr-14 -mt-14" />
                  <div className="relative z-10 space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/25 text-white text-xs font-mono font-bold border border-white/25">
                      <Crown className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                      <span>TraceON Pro &bull; C++ Visualizer &amp; Advanced Algorithms</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                      Unlock C++ Memory Visualizer &amp; Advanced Curriculum
                    </h2>
                    <p className="text-xs sm:text-sm text-amber-100 max-w-2xl leading-relaxed">
                      You are currently mastering Linear Data Structures (Arrays, Linked Lists, Stacks, Queues). Upgrade to Pro to unlock the live C++ Memory &amp; Pointer Visualizer, Trees, Graphs, Dynamic Programming, and AI-assisted debugging.
                    </p>
                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={async () => {
                          const nextPro = !isProMember;
                          setIsProMember(nextPro);
                          if (dashboardData) {
                            const nextDashboard: StudentDashboardData = {
                              ...dashboardData,
                              preferences: {
                                ...(dashboardData.preferences || {}),
                                isProMember: nextPro
                              }
                            };
                            onUpdateDashboardData(nextDashboard);
                            if (isSupabaseConfigured && supabase) {
                              await saveStudentDashboardData(nextDashboard).catch(() => {});
                            }
                          }
                          setSaveSuccess(true);
                          setTimeout(() => setSaveSuccess(false), 2000);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-slate-950 text-white hover:bg-slate-900 font-mono text-xs font-bold shadow-md transition-all cursor-pointer flex items-center gap-2"
                      >
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>{isProMember ? 'Revert to Free Academic Tier' : 'Activate Pro Membership (Demo)'}</span>
                      </button>
                      {isProMember && (
                        <button
                          type="button"
                          onClick={() => onNavigateTab('visualizer')}
                          className="px-4 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-amber-50 font-mono text-xs font-black transition-all cursor-pointer"
                        >
                          Open C++ Visualizer &rarr;
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onNavigateTab('problemset')}
                        className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-mono text-xs font-bold transition-all cursor-pointer"
                      >
                        Browse Placement Problemset
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-slate-300/80 rounded-3xl p-6 shadow-md space-y-4">
                  <h3 className="text-sm font-black text-slate-950 flex items-center gap-2 border-b border-slate-200 pb-2.5">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>Everything Included in TraceON Pro</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {[
                      {
                        title: 'Live C++ Memory Visualizer',
                        desc: 'Step-by-step stack frames, heap pointers, and RAM byte tiles.',
                        badge: 'Unlocked in Pro'
                      },
                      {
                        title: 'Non-Linear Data Structures',
                        desc: 'Interactive 3D visualizers for BSTs, AVL rotations, Heaps, and Tries.',
                        badge: 'Tier 2 & 3'
                      },
                      {
                        title: 'Graph & DP Algorithms',
                        desc: 'BFS, DFS, Dijkstra shortest path, Topological Sort, and 2D DP matrices.',
                        badge: 'Advanced'
                      },
                      {
                        title: 'AI Code & Memory Coach',
                        desc: 'Instant diagnosis of pointer segfaults, edge cases, and Big-O bottlenecks.',
                        badge: 'AI Copilot'
                      },
                      {
                        title: '60 Company Mock Loops',
                        desc: 'Timed technical rounds formatted for top software hiring rubrics.',
                        badge: 'Placement'
                      },
                      {
                        title: 'Verified DSA Certificate',
                        desc: 'Verified certificate with shareable link for LinkedIn and resumes.',
                        badge: 'Certificate'
                      }
                    ].map((perk, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl border border-slate-300/80 bg-slate-100/90 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-950">{perk.title}</span>
                          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 shrink-0">
                            {perk.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-relaxed">{perk.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    onClick={() => setSelectedProPlan('student')}
                    className={`p-5 rounded-3xl border-2 transition-all cursor-pointer space-y-2.5 shadow-md ${
                      selectedProPlan === 'student'
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-slate-300/80 bg-white hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-slate-900 uppercase">Student Semester Pass</span>
                      <span className="text-xs font-mono text-emerald-800 font-bold bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded">
                        Campus Favorite
                      </span>
                    </div>
                    <div className="text-2xl font-mono font-black text-slate-950">
                      ₹399 <span className="text-xs font-sans font-normal text-slate-600">/ 6 Months</span>
                    </div>
                    <ul className="text-xs font-sans text-slate-700 space-y-1">
                      <li>✓ Full Trees, Graphs &amp; DP Curriculum</li>
                      <li>✓ 50 AI Debugging Queries / Month</li>
                      <li>✓ Linear DSA Verified Certificate</li>
                    </ul>
                  </div>

                  <div
                    onClick={() => setSelectedProPlan('placement')}
                    className={`p-5 rounded-3xl border-2 transition-all cursor-pointer space-y-2.5 shadow-md ${
                      selectedProPlan === 'placement'
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-slate-300/80 bg-white hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-slate-900 uppercase">Annual Placement Pass</span>
                      <span className="text-xs font-mono text-amber-900 font-bold bg-amber-200 border border-amber-300 px-2 py-0.5 rounded">
                        Best Value (Save 45%)
                      </span>
                    </div>
                    <div className="text-2xl font-mono font-black text-slate-950">
                      ₹799 <span className="text-xs font-sans font-normal text-slate-600">/ Full Year</span>
                    </div>
                    <ul className="text-xs font-sans text-slate-700 space-y-1">
                      <li>✓ Everything in Semester Pass</li>
                      <li>✓ Unlimited AI Code &amp; Memory Copilot</li>
                      <li>✓ 60 Company Placement Mock Interviews</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* ===================================================================
                PANEL 3: NOTIFICATIONS & STREAK PROTECTION (HIGH-CONTRAST GRID)
                =================================================================== */}
            {activeSection === 'notifications' && (
              <div className="bg-white border-2 border-slate-300/80 rounded-3xl p-6 shadow-md space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-slate-200 pb-3">
                  <h2 className="text-base font-black text-slate-950 flex items-center gap-2">
                    <Bell className="w-4 h-4 text-emerald-600" />
                    <span>Notifications &amp; Practice Reminders</span>
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Control streak alerts, audio sound effects, weekly digests, and diagnostic report preferences.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-100 border border-slate-300/80 gap-3">
                    <div className="space-y-0.5">
                      <span className="text-xs font-mono font-bold text-slate-950 block">
                        Daily Streak Protection Alert
                      </span>
                      <span className="text-[11px] text-slate-600">
                        Reminder at 8:00 PM if no study action has been executed today.
                      </span>
                    </div>
                    {renderToggle(streakProtectionReminder, () => setStreakProtectionReminder(!streakProtectionReminder))}
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-100 border border-slate-300/80 gap-3">
                    <div className="space-y-0.5">
                      <span className="text-xs font-mono font-bold text-slate-950 block">
                        Placement Problem of the Day
                      </span>
                      <span className="text-[11px] text-slate-600">
                        Morning curated linear DSA challenge alert at 9:00 AM.
                      </span>
                    </div>
                    {renderToggle(dailyProblemAlert, () => setDailyProblemAlert(!dailyProblemAlert))}
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-100 border border-slate-300/80 gap-3">
                    <div className="space-y-0.5">
                      <span className="text-xs font-mono font-bold text-slate-950 flex items-center gap-1.5">
                        {soundEffects ? <Volume2 className="w-3.5 h-3.5 text-emerald-600" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
                        <span>Tactile Audio Effects</span>
                      </span>
                      <span className="text-[11px] text-slate-600">
                        Mechanical clicks on stepping and passing test suite chimes.
                      </span>
                    </div>
                    {renderToggle(soundEffects, () => setSoundEffects(!soundEffects))}
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-100 border border-slate-300/80 gap-3">
                    <div className="space-y-0.5">
                      <span className="text-xs font-mono font-bold text-slate-950 block">
                        Weekly Progress Digest
                      </span>
                      <span className="text-[11px] text-slate-600">
                        Weekly summary of solved problems, AlgoTokens, and weak topics.
                      </span>
                    </div>
                    {renderToggle(weeklyDigest, () => setWeeklyDigest(!weeklyDigest))}
                  </div>

                  <div className="md:col-span-2 flex items-center justify-between p-4 rounded-2xl bg-slate-100 border border-slate-300/80 gap-3">
                    <div className="space-y-0.5">
                      <span className="text-xs font-mono font-bold text-slate-950 block">
                        Diagnostic Test Completion Reports
                      </span>
                      <span className="text-[11px] text-slate-600">
                        Email full 5-axis competency rubric and misconception analysis to {email || 'your account email'}.
                      </span>
                    </div>
                    {renderToggle(assessmentEmail, () => setAssessmentEmail(!assessmentEmail))}
                  </div>
                </div>
              </div>
            )}

            {/* ===================================================================
                PANEL 4: ACCOUNT & SECURITY (HIGH-CONTRAST 2-COL GRID)
                =================================================================== */}
            {activeSection === 'security' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start animate-in fade-in duration-200">
                <form
                  onSubmit={handleUpdatePassword}
                  className="lg:col-span-6 bg-white border-2 border-slate-300/80 rounded-3xl p-6 shadow-md space-y-4"
                >
                  <div className="border-b border-slate-200 pb-3">
                    <h2 className="text-base font-black text-slate-950 flex items-center gap-2">
                      <Lock className="w-4 h-4 text-emerald-600" />
                      <span>Change Password</span>
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Provider: <strong className="font-mono text-slate-800">{authProvider}</strong> &bull; Ensure your account uses a strong password.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800">Current Password</label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                        placeholder="••••••••••••"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800">New Password</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                        placeholder="At least 8 characters"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-slate-800">Confirm New Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-slate-100/90 focus:bg-white transition-colors"
                        placeholder="Repeat new password"
                      />
                    </div>

                    {passwordStatus && (
                      <div
                        className={`p-3 rounded-xl text-xs font-mono font-bold border ${
                          passwordStatus.type === 'success'
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-rose-50 border-rose-300 text-rose-900'
                        }`}
                      >
                        {passwordStatus.message}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isUpdatingPassword || !newPassword || !confirmPassword}
                      className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-50 text-white font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
                    >
                      {isUpdatingPassword && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>{isUpdatingPassword ? 'Updating...' : 'Update Password'}</span>
                    </button>
                  </div>
                </form>

                <div className="lg:col-span-6 space-y-5">
                  <div className="bg-white border-2 border-slate-300/80 rounded-3xl p-6 shadow-md space-y-3">
                    <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                      <div>
                        <h3 className="text-sm font-black text-slate-950 flex items-center gap-2">
                          <Key className="w-4 h-4 text-emerald-600" />
                          <span>Two-Factor Authentication (2FA)</span>
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Adds an extra layer of verification on account actions.
                        </p>
                      </div>
                      {renderToggle(twoFactorEnabled, () => setTwoFactorEnabled(!twoFactorEnabled))}
                    </div>
                    <div className="p-3 rounded-xl bg-slate-100 border border-slate-300/80 text-xs font-mono font-semibold text-slate-700 flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${twoFactorEnabled ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                      <span>Status: {twoFactorEnabled ? 'Enabled & Active' : 'Disabled (Recommended to enable)'}</span>
                    </div>
                  </div>

                  <div className="bg-white border-2 border-slate-300/80 rounded-3xl p-6 shadow-md space-y-4">
                    <h3 className="text-sm font-black text-slate-950 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Active Session &amp; Cloud Connection</span>
                    </h3>
                    <div className="p-4 rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 text-xs font-mono space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-400">Current Device</span>
                        <span className="text-white font-bold">{clientEnv}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-400">Workspace Sync</span>
                        <span className="text-emerald-400 font-bold">
                          {isSupabaseConfigured ? 'Cloud Synced (Active)' : 'Offline Mode'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-400">Account ID</span>
                        <span className="text-slate-300 text-[11px] truncate max-w-[220px]" title={user.id}>
                          {user.id}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={async () => {
                          if (!dashboardData) return;
                          setIsCloudSyncing(true);
                          try {
                            await saveStudentDashboardData(dashboardData);
                            setCloudSyncSuccess(true);
                            setTimeout(() => setCloudSyncSuccess(false), 3000);
                          } finally {
                            setIsCloudSyncing(false);
                          }
                        }}
                        disabled={isCloudSyncing}
                        className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-mono text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        <RotateCcw className={`w-3.5 h-3.5 ${isCloudSyncing ? 'animate-spin' : ''}`} />
                        <span>{isCloudSyncing ? 'Syncing Workspace...' : 'Sync Workspace Now'}</span>
                      </button>

                      {cloudSyncSuccess && (
                        <span className="text-xs font-mono text-emerald-700 font-bold flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          Workspace Synced!
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ===================================================================
                PANEL 5: DATA & DANGER ZONE (HIGH-CONTRAST 3-CARD GRID)
                =================================================================== */}
            {activeSection === 'data' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 animate-in fade-in duration-200">
                <div className="bg-white border-2 border-slate-300/80 rounded-3xl p-6 shadow-md flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700">
                      <Download className="w-5 h-5" />
                    </div>
                    <h2 className="text-sm font-black text-slate-950">Data Export &amp; Portability</h2>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Download a JSON file containing your solved problems, notes, and profile settings.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportData}
                    className="w-full px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export JSON</span>
                  </button>
                </div>

                <div className="bg-white border-2 border-slate-300/80 rounded-3xl p-6 shadow-md flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700">
                      {calibrationLock.isLocked ? <Lock className="w-5 h-5" /> : <RotateCcw className="w-5 h-5" />}
                    </div>
                    <h3 className="text-sm font-black text-slate-950">
                      {calibrationLock.isLocked
                        ? 'Starting Calibration Locked'
                        : 'Recalibrate Diagnostic Baseline'}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {calibrationLock.isLocked
                        ? 'Baseline resets are locked after initial setup. Advance via >=80% Test-Out Challenges.'
                        : 'Select your starting experience level once to unlock your initial path.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenLevelModal}
                    className={`w-full px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer shadow-xs ${
                      calibrationLock.isLocked
                        ? 'bg-slate-950 hover:bg-slate-800 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                  >
                    {calibrationLock.isLocked ? 'View Selected Level' : 'Choose Starting Level'}
                  </button>
                </div>

                <div className="bg-white border-2 border-rose-300 rounded-3xl p-6 shadow-md flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-rose-100 border border-rose-300 flex items-center justify-center text-rose-700">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-black text-rose-700">Delete Account &amp; Session</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Sign out and clear your active browser session state cleanly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(true)}
                    className="w-full px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-mono text-xs font-bold transition-all cursor-pointer shadow-xs"
                  >
                    End Session / Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal: Reset Baseline */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                Recalibrate Starting Diagnostic Level?
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                This resets your diagnostic baseline and opens the Level Selector. Your solved problems and personal notes will remain intact.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleConfirmResetBaseline}
                className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                Confirm &amp; Re-evaluate
              </button>
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal: End Session */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">Sign Out &amp; End Session?</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                This will sign you out and clear your active browser session state. Are you sure you want to proceed?
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteConfirm(false);
                  onSignOut();
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                Yes, Sign Out
              </button>
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
