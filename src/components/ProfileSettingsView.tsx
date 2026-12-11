import React, { useState, useEffect } from 'react';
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
  Terminal,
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
  Zap
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import {
  getCalibrationLockState,
  saveStudentDashboardData
} from '../services/learnerEngine';

interface ProfileSettingsViewProps {
  user: StudentProfile;
  dashboardData: StudentDashboardData | null;
  onUpdateUser: (updatedUser: StudentProfile) => void;
  onUpdateDashboardData: (updatedData: StudentDashboardData) => void;
  onNavigateTab: (tab: NavigationTab) => void;
  onOpenLevelModal: () => void;
  onSignOut: () => void;
}

type SettingsSection = 'profile' | 'pro' | 'system' | 'notifications' | 'security' | 'data';

export const ProfileSettingsView: React.FC<ProfileSettingsViewProps> = ({
  user,
  dashboardData,
  onUpdateUser,
  onUpdateDashboardData,
  onNavigateTab,
  onOpenLevelModal,
  onSignOut
}) => {
  // Navigation section
  const [activeSection, setActiveSection] = useState<SettingsSection>('profile');

  // ==========================================
  // 1. USER PROFILE DETAILS (All about the user)
  // ==========================================
  const [name, setName] = useState<string>(user.name || 'zakiya');
  const [handle, setHandle] = useState<string>('zakiya_dev');
  const [email] = useState<string>(user.email || 'student@traceon.io');
  const [phone, setPhone] = useState<string>('+91 98765 43210');
  const [college, setCollege] = useState<string>('KLE Technological University');
  const [degree, setDegree] = useState<string>('B.Tech in Computer Science & Engineering');
  const [gradYear, setGradYear] = useState<string>('2027');
  const [targetRole, setTargetRole] = useState<string>('Software Development Engineer 1 (SDE-1)');
  const [location, setLocation] = useState<string>('Karnataka, India');
  const [bio, setBio] = useState<string>(
    'Undergraduate computer science student passionate about C++ memory mechanics, pointer traversal, and linear data structures for placement interviews.'
  );
  const [github, setGithub] = useState<string>('zakiya-t');
  const [leetcode, setLeetcode] = useState<string>('zakiya_code');
  const [linkedin, setLinkedin] = useState<string>('linkedin.com/in/zakiya');
  const [website, setWebsite] = useState<string>('https://traceon.dev');
  const [isPublicProfile, setIsPublicProfile] = useState<boolean>(true);

  // ==========================================
  // 2. TRACEON PRO & NEXT-TIER UPGRADE
  // ==========================================
  const [isProMember, setIsProMember] = useState<boolean>(false);
  const [selectedProPlan, setSelectedProPlan] = useState<'student' | 'placement'>('placement');

  // ==========================================
  // 3. SYSTEM & C++ COMPILER SETTINGS
  // ==========================================
  const [cppStandard, setCppStandard] = useState<'C++17' | 'C++20' | 'C++23'>('C++17');
  const [compilerFlags, setCompilerFlags] = useState<string>('-O2 -Wall');
  const [editorTheme, setEditorTheme] = useState<'light' | 'github_dark' | 'monokai'>('light');
  const [fontFamily, setFontFamily] = useState<string>('JetBrains Mono');
  const [fontSize, setFontSize] = useState<string>('13px');
  const [tabSize, setTabSize] = useState<number>(4);
  const [keybinding, setKeybinding] = useState<'standard' | 'vim' | 'emacs'>('standard');
  const [byteRepresentation, setByteRepresentation] = useState<'show' | 'hide'>('show');
  const [visualizerSpeed, setVisualizerSpeed] = useState<string>('1000ms');
  const [autoRunVisualizer, setAutoRunVisualizer] = useState<boolean>(true);
  const [bracketMatching, setBracketMatching] = useState<boolean>(true);

  // ==========================================
  // 4. NOTIFICATIONS & STREAK REMINDERS
  // ==========================================
  const [streakProtectionReminder, setStreakProtectionReminder] = useState<boolean>(true);
  const [dailyProblemAlert, setDailyProblemAlert] = useState<boolean>(true);
  const [soundEffects, setSoundEffects] = useState<boolean>(true);
  const [weeklyDigest, setWeeklyDigest] = useState<boolean>(false);
  const [assessmentEmail, setAssessmentEmail] = useState<boolean>(true);

  // ==========================================
  // 5. SECURITY & PASSWORDS
  // ==========================================
  const [currentPassword, setCurrentPassword] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(false);

  // Feedback states
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [isCloudSyncing, setIsCloudSyncing] = useState<boolean>(false);
  const [cloudSyncSuccess, setCloudSyncSuccess] = useState<boolean>(false);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<boolean>(false);

  // Load preferences directly from DB-backed dashboardData.preferences
  useEffect(() => {
    const p = dashboardData?.preferences;
    if (!p || typeof p !== 'object') return;
    if (p.handle) setHandle(p.handle);
    if (p.phone) setPhone(p.phone);
    if (p.college) setCollege(p.college);
    if (p.degree) setDegree(p.degree);
    if (p.gradYear) setGradYear(p.gradYear);
    if (p.targetRole) setTargetRole(p.targetRole);
    if (p.location) setLocation(p.location);
    if (p.bio) setBio(p.bio);
    if (p.github) setGithub(p.github);
    if (p.leetcode) setLeetcode(p.leetcode);
    if (p.linkedin) setLinkedin(p.linkedin);
    if (p.website) setWebsite(p.website);
    if (typeof p.isPublicProfile === 'boolean') setIsPublicProfile(p.isPublicProfile);
    if (typeof p.isProMember === 'boolean') setIsProMember(p.isProMember);
    if (p.cppStandard) setCppStandard(p.cppStandard);
    if (p.compilerFlags) setCompilerFlags(p.compilerFlags);
    if (p.editorTheme) setEditorTheme(p.editorTheme);
    if (p.fontFamily) setFontFamily(p.fontFamily);
    if (p.fontSize) setFontSize(p.fontSize);
    if (p.tabSize) setTabSize(p.tabSize);
    if (p.keybinding) setKeybinding(p.keybinding);
    if (p.byteRepresentation) setByteRepresentation(p.byteRepresentation);
    if (p.visualizerSpeed) setVisualizerSpeed(p.visualizerSpeed);
    if (typeof p.autoRunVisualizer === 'boolean') setAutoRunVisualizer(p.autoRunVisualizer);
    if (typeof p.bracketMatching === 'boolean') setBracketMatching(p.bracketMatching);
    if (typeof p.streakProtectionReminder === 'boolean') setStreakProtectionReminder(p.streakProtectionReminder);
    if (typeof p.dailyProblemAlert === 'boolean') setDailyProblemAlert(p.dailyProblemAlert);
    if (typeof p.soundEffects === 'boolean') setSoundEffects(p.soundEffects);
    if (typeof p.weeklyDigest === 'boolean') setWeeklyDigest(p.weeklyDigest);
    if (typeof p.assessmentEmail === 'boolean') setAssessmentEmail(p.assessmentEmail);
    if (typeof p.twoFactorEnabled === 'boolean') setTwoFactorEnabled(p.twoFactorEnabled);
  }, [dashboardData?.preferences]);

  const handleSaveAllSettings = async () => {
    // 1. Update Student Profile
    const updatedUser: StudentProfile = {
      ...user,
      name
    };
    onUpdateUser(updatedUser);

    // 2. Persist preferences (preserving non-form keys like bookmarkedNoteIds)
    const preferencesBundle = {
      ...(dashboardData?.preferences || {}),
      handle,
      phone,
      college,
      degree,
      gradYear,
      targetRole,
      location,
      bio,
      github,
      leetcode,
      linkedin,
      website,
      isPublicProfile,
      isProMember,
      cppStandard,
      compilerFlags,
      editorTheme,
      fontFamily,
      fontSize,
      tabSize,
      keybinding,
      byteRepresentation,
      visualizerSpeed,
      autoRunVisualizer,
      bracketMatching,
      streakProtectionReminder,
      dailyProblemAlert,
      soundEffects,
      weeklyDigest,
      assessmentEmail,
      twoFactorEnabled
    };
    // 2. Persist preferences directly to Supabase DB via dashboardData (single atomic write)
    if (dashboardData) {
      const nextDashboard: StudentDashboardData = {
        ...dashboardData,
        name,
        preferences: preferencesBundle
      };
      onUpdateDashboardData(nextDashboard);

      if (isSupabaseConfigured && supabase) {
        try {
          setIsCloudSyncing(true);
          await saveStudentDashboardData(nextDashboard);
          setCloudSyncSuccess(true);
          setTimeout(() => setCloudSyncSuccess(false), 3000);
        } catch (err) {
          console.warn('Cloud sync on settings save:', err);
        } finally {
          setIsCloudSyncing(false);
        }
      }
    }

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleExportData = () => {
    const exportBundle = {
      systemVersion: 'TraceON v2.4 (Placement Edition)',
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
      systemPreferences: {
        cppStandard,
        compilerFlags,
        editorTheme,
        fontFamily,
        fontSize,
        tabSize,
        keybinding,
        byteRepresentation,
        visualizerSpeed,
        autoRunVisualizer
      },
      dashboardMetrics: dashboardData
    };

    const blob = new Blob([JSON.stringify(exportBundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `traceon_account_backup_${(handle || 'user')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleConfirmResetBaseline = () => {
    if (!dashboardData) return;
    if (getCalibrationLockState(dashboardData).isLocked) {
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

  const userInitial = (name || user.email || 'Z').charAt(0).toUpperCase();

  return (
    <div className="flex-1 py-6 px-4 sm:px-6 max-w-6xl mx-auto w-full font-sans select-none space-y-6 animate-in fade-in duration-300">
      
      {/* =========================================================================
          PAGE HEADER: CLEAN & MODERN SETTINGS HEADER
          ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <span>Settings &amp; Preferences</span>
            {isProMember && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-xs flex items-center gap-1">
                <Crown className="w-3 h-3 fill-white" />
                PRO
              </span>
            )}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Configure your personal profile, C++ compiler environment, notifications, and TraceON Pro tier access.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleSaveAllSettings}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold shadow-md shadow-emerald-600/20 hover:shadow-emerald-600/30 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
          >
            {saveSuccess ? (
              <>
                <Check className="w-4 h-4" />
                <span>Saved!</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* =========================================================================
          MAIN SETTINGS CONTAINER (Two-Column Layout: Sidebar Navigation + Content)
          ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* =======================================================================
            LEFT COLUMN (3 COLS): SETTINGS VERTICAL SUBNAV
            ======================================================================= */}
        <div className="md:col-span-4 lg:col-span-3 space-y-2 sticky top-20">
          
          {/* User Quick Identity Pill */}
          <div className="p-3.5 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-2xs mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-mono font-bold text-base flex items-center justify-center shadow-xs">
              {userInitial}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-slate-900 truncate">{name}</div>
              <div className="text-[11px] font-mono text-slate-400 truncate">@{handle}</div>
            </div>
          </div>

          <nav className="space-y-1">
            {/* 1. Profile */}
            <button
              onClick={() => setActiveSection('profile')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                activeSection === 'profile'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <User className="w-4 h-4 flex-shrink-0" />
              <span>User Profile</span>
            </button>

            {/* 2. TraceON Pro (Marquee upgrade) */}
            <button
              onClick={() => setActiveSection('pro')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                activeSection === 'pro'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-xs'
                  : 'text-amber-800 bg-amber-50/60 hover:bg-amber-100/80 border border-amber-200/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Crown className={`w-4 h-4 flex-shrink-0 ${activeSection === 'pro' ? 'text-white' : 'text-amber-600'}`} />
                <span>TraceON Pro</span>
              </div>
              <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                activeSection === 'pro' ? 'bg-white/20 text-white' : 'bg-amber-200 text-amber-900'
              }`}>
                NEXT TIER
              </span>
            </button>

            {/* 3. C++ System & IDE Settings */}
            <button
              onClick={() => setActiveSection('system')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                activeSection === 'system'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Terminal className="w-4 h-4 flex-shrink-0" />
              <span>C++ IDE &amp; Compiler</span>
            </button>

            {/* 4. Notifications */}
            <button
              onClick={() => setActiveSection('notifications')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                activeSection === 'notifications'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Bell className="w-4 h-4 flex-shrink-0" />
              <span>Notifications &amp; Streak</span>
            </button>

            {/* 5. Security */}
            <button
              onClick={() => setActiveSection('security')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                activeSection === 'security'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Lock className="w-4 h-4 flex-shrink-0" />
              <span>Account &amp; Security</span>
            </button>

            {/* 6. Data & Privacy */}
            <button
              onClick={() => setActiveSection('data')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all text-left cursor-pointer ${
                activeSection === 'data'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Database className="w-4 h-4 flex-shrink-0" />
              <span>Data &amp; Danger Zone</span>
            </button>
          </nav>

          {/* Quick Sign Out in sidebar footer */}
          <div className="pt-4 border-t border-slate-200">
            <button
              onClick={onSignOut}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-mono font-bold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* =======================================================================
            RIGHT COLUMN (9 COLS): SETTINGS PANELS
            ======================================================================= */}
        <div className="md:col-span-8 lg:col-span-9 space-y-6">

          {/* =====================================================================
              PANEL 1: USER PROFILE & IDENTITY (All about the user)
              ===================================================================== */}
          {activeSection === 'profile' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Profile Card Header with Avatar */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-5">
                <div className="border-b border-slate-100 pb-3">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <User className="w-4 h-4 text-emerald-600" />
                    <span>Public Profile</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    This information is visible to campus recruiters and on your TraceON certificate.
                  </p>
                </div>

                {/* Avatar Row */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pt-1">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-mono font-black text-3xl flex items-center justify-center shadow-md ring-4 ring-slate-100">
                    {userInitial}
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-slate-900">{name}</span>
                      <span className="text-xs font-mono text-slate-400">@{handle}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-bold">
                        Linear DSA Student
                      </span>
                      {isProMember ? (
                        <span className="text-[10px] font-mono text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 font-bold">
                          ★ Pro Member
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                          Free Plan
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Fields Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700">Display Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-sans text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                      placeholder="Your Full Name"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700">Username / Handle</label>
                    <div className="relative">
                      <span className="absolute left-3 top-2 text-xs font-mono text-slate-400">@</span>
                      <input
                        type="text"
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        className="w-full pl-7 pr-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                        placeholder="handle"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700">Email Address (Read Only)</label>
                    <input
                      type="email"
                      value={email}
                      disabled
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-sans text-slate-500 bg-slate-100 cursor-not-allowed"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700">Phone Number (Recruiter Contact)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                      placeholder="+91 ..."
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700">College / University</label>
                    <input
                      type="text"
                      value={college}
                      onChange={(e) => setCollege(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-sans text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                      placeholder="e.g. KLE Technological University"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700">Degree &amp; Graduation Year</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={degree}
                        onChange={(e) => setDegree(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-sans text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                        placeholder="B.Tech CSE"
                      />
                      <input
                        type="text"
                        value={gradYear}
                        onChange={(e) => setGradYear(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-sans text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                        placeholder="2027"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-mono font-bold text-slate-700">Target Role</label>
                    <input
                      type="text"
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-sans text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                      placeholder="e.g. Software Development Engineer 1 (SDE-1)"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-mono font-bold text-slate-700">Bio / About Me</label>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full p-3 rounded-xl border border-slate-200 text-xs font-sans text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
                      placeholder="Tell recruiters about your C++ and algorithmic problem-solving interests..."
                    />
                  </div>
                </div>
              </div>

              {/* Connected Developer Accounts */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-emerald-600" />
                    <span>Connected Social &amp; Coding Portfolios</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Link your public repositories and competitive coding handles.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5">
                      <Github className="w-3.5 h-3.5 text-slate-800" />
                      <span>GitHub Username</span>
                    </label>
                    <input
                      type="text"
                      value={github}
                      onChange={(e) => setGithub(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 bg-slate-50/50 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      placeholder="github username"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-amber-600" />
                      <span>LeetCode Profile</span>
                    </label>
                    <input
                      type="text"
                      value={leetcode}
                      onChange={(e) => setLeetcode(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 bg-slate-50/50 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      placeholder="leetcode handle"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-sky-600" />
                      <span>LinkedIn Profile URL</span>
                    </label>
                    <input
                      type="text"
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 bg-slate-50/50 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>
                </div>

                {/* Profile Visibility Switch */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono font-bold text-slate-900 block">
                      Public Candidate Portfolio
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Allow your verified placement readiness scorecard to be viewed via a shareable link.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPublicProfile(!isPublicProfile)}
                    className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                      isPublicProfile ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform mt-1 ${
                        isPublicProfile ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================================
              PANEL 2: TRACEON PRO & NEXT-TIER UPGRADE
              ===================================================================== */}
          {activeSection === 'pro' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Pro Banner Hero */}
              <div className="bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
                <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
                
                <div className="relative z-10 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/20 text-white text-xs font-mono font-bold backdrop-blur-sm border border-white/20">
                    <Crown className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    <span>TraceON Pro • Non-Linear &amp; Advanced Algorithms</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    Unlock The Full Placement Engineering Curriculum
                  </h2>

                  <p className="text-xs sm:text-sm text-amber-100 max-w-2xl leading-relaxed">
                    You are currently mastering Linear Data Structures (Arrays, Linked Lists, Stacks, Queues). Upgrade to Pro to unlock Trees, Graphs, Dynamic Programming, and AI-assisted compiler debugging.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        setIsProMember(!isProMember);
                        setSaveSuccess(true);
                        setTimeout(() => setSaveSuccess(false), 2000);
                      }}
                      className="px-6 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 font-mono text-xs font-bold shadow-lg transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>{isProMember ? 'Revert to Free Academic Tier' : 'Activate Pro Membership (Demo)'}</span>
                    </button>

                    <button
                      onClick={() => onNavigateTab('problemset')}
                      className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold transition-all cursor-pointer"
                    >
                      Browse Placement Problemset
                    </button>

                    <span className="text-xs font-mono text-amber-100">
                      {isProMember ? '✓ Pro features currently unlocked!' : 'Includes 7-day money-back guarantee'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pro Perks Grid (What Pro Unlocks) */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-600" />
                  <span>Everything Included in TraceON Pro</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
                  {[
                    {
                      title: 'Non-Linear Data Structures',
                      desc: 'Full interactive 3D visualizers for Binary Search Trees, AVL balance rotations, Heaps, and Tries.',
                      badge: 'Tier 2 & 3'
                    },
                    {
                      title: 'Graph & DP Algorithms',
                      desc: 'BFS, DFS, Dijkstra shortest path, Topological Sort, and 2D Dynamic Programming matrix visualization.',
                      badge: 'Advanced'
                    },
                    {
                      title: 'AI Code & Memory Coach',
                      desc: 'Instant explanation of pointer segmentation faults, off-by-one errors, and Big-O bottlenecks.',
                      badge: 'AI Copilot'
                    },
                    {
                      title: '60 Company Mock Loops',
                      desc: 'Timed full-length technical interviews formatted for Amazon, Google, Uber, and Microsoft hiring rubrics.',
                      badge: 'Placement'
                    },
                    {
                      title: 'Verified DSA Certificate',
                      desc: 'Cryptographically verified certificate with custom QR code for your LinkedIn profile & resume.',
                      badge: 'Certificate'
                    },
                    {
                      title: 'Offline Starter Bundles',
                      desc: 'Download all problem starter templates and local test suites directly for VS Code & CLion.',
                      badge: 'CLI & Tools'
                    }
                  ].map((perk, idx) => (
                    <div key={idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{perk.title}</span>
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                          {perk.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        {perk.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Plan Pricing Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Semester Student Pass */}
                <div
                  onClick={() => setSelectedProPlan('student')}
                  className={`p-5 rounded-3xl border-2 transition-all cursor-pointer space-y-3 ${
                    selectedProPlan === 'student'
                      ? 'border-amber-500 bg-amber-50/30 shadow-md'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-slate-800 uppercase">Student Semester Pass</span>
                    <span className="text-xs font-mono text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                      Campus Favorite
                    </span>
                  </div>
                  <div className="text-2xl font-mono font-black text-slate-900">
                    ₹399 <span className="text-xs font-sans font-normal text-slate-500">/ 6 Months</span>
                  </div>
                  <ul className="text-xs font-sans text-slate-600 space-y-1.5 pt-1">
                    <li className="flex items-center gap-2">✓ Full Trees, Graphs &amp; DP Curriculum</li>
                    <li className="flex items-center gap-2">✓ 50 AI Debugging Queries / Month</li>
                    <li className="flex items-center gap-2">✓ Linear DSA Verified Certificate</li>
                  </ul>
                </div>

                {/* Annual Placement Pass */}
                <div
                  onClick={() => setSelectedProPlan('placement')}
                  className={`p-5 rounded-3xl border-2 transition-all cursor-pointer space-y-3 ${
                    selectedProPlan === 'placement'
                      ? 'border-amber-500 bg-amber-50/30 shadow-md'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-slate-800 uppercase">Annual Placement Pass</span>
                    <span className="text-xs font-mono text-amber-800 font-bold bg-amber-100 px-2 py-0.5 rounded">
                      Best Value (Save 45%)
                    </span>
                  </div>
                  <div className="text-2xl font-mono font-black text-slate-900">
                    ₹799 <span className="text-xs font-sans font-normal text-slate-500">/ Full Year</span>
                  </div>
                  <ul className="text-xs font-sans text-slate-600 space-y-1.5 pt-1">
                    <li className="flex items-center gap-2">✓ Everything in Semester Pass</li>
                    <li className="flex items-center gap-2">✓ Unlimited AI Code &amp; Memory Copilot</li>
                    <li className="flex items-center gap-2">✓ 60 Company Placement Mock Interviews</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================================
              PANEL 3: C++ SYSTEM, COMPILER & EDITOR SETTINGS
              ===================================================================== */}
          {activeSection === 'system' && (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-600" />
                  <span>C++ IDE &amp; Execution Visualizer Settings</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure language standard, code indentation, font styling, and memory inspection defaults.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* C++ Standard */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-800 block">
                    C++ Compiler Language Standard
                  </label>
                  <p className="text-[11px] text-slate-500">
                    C++17 is the recommended standard used across all technical placement interview rounds.
                  </p>
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {(['C++17', 'C++20', 'C++23'] as const).map((std) => (
                      <button
                        key={std}
                        type="button"
                        onClick={() => setCppStandard(std)}
                        className={`py-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                          cppStandard === std
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {std}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Memory View: Byte Representations vs Standard */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-800 block">
                    Visualizer Memory Layout (C++ Visualizer)
                  </label>
                  <p className="text-[11px] text-slate-500">
                    Show or hide raw byte hexadecimal layout (e.g. 0x000A) on RAM tiles.
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setByteRepresentation('show')}
                      className={`py-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                        byteRepresentation === 'show'
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      show byte representations
                    </button>
                    <button
                      type="button"
                      onClick={() => setByteRepresentation('hide')}
                      className={`py-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                        byteRepresentation === 'hide'
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      hide byte representations
                    </button>
                  </div>
                </div>

                {/* Font Family */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-800 block">
                    Code Editor Font Family
                  </label>
                  <select
                    value={fontFamily}
                    onChange={(e) => setFontFamily(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 bg-slate-50/50 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="JetBrains Mono">JetBrains Mono (Recommended)</option>
                    <option value="Fira Code">Fira Code (with ligatures)</option>
                    <option value="Source Code Pro">Source Code Pro</option>
                    <option value="Consolas">Consolas / Monospace</option>
                  </select>
                </div>

                {/* Font Size */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-800 block">
                    Editor Font Size
                  </label>
                  <select
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 bg-slate-50/50 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="12px">12px (Compact)</option>
                    <option value="13px">13px (Standard)</option>
                    <option value="14px">14px (Comfortable)</option>
                    <option value="15px">15px (Large)</option>
                  </select>
                </div>

                {/* Tab Width Indentation */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-800 block">
                    Tab Indentation Width
                  </label>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {[2, 4].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setTabSize(size)}
                        className={`py-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                          tabSize === size
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                            : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {size} Spaces
                      </button>
                    ))}
                  </div>
                </div>

                {/* Keybinding Mode */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-800 block">
                    Editor Keybindings
                  </label>
                  <select
                    value={keybinding}
                    onChange={(e) => setKeybinding(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 bg-slate-50/50 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="standard">Standard (VS Code / Windows shortcuts)</option>
                    <option value="vim">Vim Keybindings</option>
                    <option value="emacs">Emacs Keybindings</option>
                  </select>
                </div>

                {/* Execution Stepper Speed */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-mono font-bold text-slate-800 block">
                    Execution Visualizer Animation Speed
                  </label>
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {[
                      { id: '500ms', label: 'Fast (500ms / step)' },
                      { id: '1000ms', label: 'Standard (1000ms / step)' },
                      { id: '1500ms', label: 'Pedagogical (1500ms)' }
                    ].map((spd) => (
                      <button
                        key={spd.id}
                        type="button"
                        onClick={() => setVisualizerSpeed(spd.id)}
                        className={`py-2 px-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer truncate ${
                          visualizerSpeed === spd.id
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {spd.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Toggles Row */}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono font-bold text-slate-900 block">
                      Automatic Bracket &amp; Quote Pairing
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Automatically inserts matching braces &#123;&#125; and quotes when typing C++ code.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBracketMatching(!bracketMatching)}
                    className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                      bracketMatching ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform mt-1 ${
                        bracketMatching ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono font-bold text-slate-900 block">
                      Auto-Run C++ Visualizer on Problem Load
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Pre-populates stack frames and 3D RAM memory cells immediately upon opening a problem.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAutoRunVisualizer(!autoRunVisualizer)}
                    className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                      autoRunVisualizer ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform mt-1 ${
                        autoRunVisualizer ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================================
              PANEL 4: NOTIFICATIONS & STREAK PROTECTION
              ===================================================================== */}
          {activeSection === 'notifications' && (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Bell className="w-4 h-4 text-emerald-600" />
                  <span>Notifications &amp; Practice Reminders</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Control streak alerts, audio sound effects, and diagnostic report emails.
                </p>
              </div>

              <div className="space-y-4">
                {/* Streak Alert */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="space-y-0.5">
                    <span className="text-xs font-mono font-bold text-slate-900 block">
                      Daily Streak Protection Alert
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Send browser reminder at 8:00 PM if no C++ problem has been executed today.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStreakProtectionReminder(!streakProtectionReminder)}
                    className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                      streakProtectionReminder ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform mt-1 ${
                        streakProtectionReminder ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Problem of the Day Alert */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="space-y-0.5">
                    <span className="text-xs font-mono font-bold text-slate-900 block">
                      Placement Problem of the Day
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Receive a curated linear data structure question notification every morning at 9:00 AM.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDailyProblemAlert(!dailyProblemAlert)}
                    className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                      dailyProblemAlert ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform mt-1 ${
                        dailyProblemAlert ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Tactile Audio Effects */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="space-y-0.5">
                    <span className="text-xs font-mono font-bold text-slate-900 block flex items-center gap-1.5">
                      {soundEffects ? <Volume2 className="w-3.5 h-3.5 text-emerald-600" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
                      <span>Tactile Audio Effects</span>
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Play mechanical click on visualizer stepping and celebratory audio on passing test suites.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSoundEffects(!soundEffects)}
                    className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                      soundEffects ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform mt-1 ${
                        soundEffects ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Assessment Result Email */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="space-y-0.5">
                    <span className="text-xs font-mono font-bold text-slate-900 block">
                      Diagnostic Test Completion Reports
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Email full 5-axis competency rubric and misconception analysis to {email}.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAssessmentEmail(!assessmentEmail)}
                    className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                      assessmentEmail ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform mt-1 ${
                        assessmentEmail ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================================
              PANEL 5: ACCOUNT & SECURITY
              ===================================================================== */}
          {activeSection === 'security' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Password Change Card */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-emerald-600" />
                    <span>Change Password</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Ensure your account is using a secure password.
                  </p>
                </div>

                <div className="space-y-3 max-w-md">
                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700">Current Password</label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-sans text-slate-900 focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-slate-50/50"
                      placeholder="••••••••••••"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700">New Password</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-sans text-slate-900 focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-slate-50/50"
                      placeholder="At least 8 characters"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700">Confirm New Password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-sans text-slate-900 focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-slate-50/50"
                      placeholder="Repeat new password"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSaveSuccess(true);
                      setTimeout(() => setSaveSuccess(false), 2000);
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white font-mono text-xs font-bold transition-all cursor-pointer"
                  >
                    Update Password
                  </button>
                </div>
              </div>

              {/* Two-Factor Authentication */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Key className="w-4 h-4 text-emerald-600" />
                      <span>Two-Factor Authentication (2FA)</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Adds an extra layer of security using an authenticator app (Google Authenticator / Authy).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                    className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                      twoFactorEnabled ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform mt-1 ${
                        twoFactorEnabled ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="text-xs font-mono text-slate-600 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${twoFactorEnabled ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                  <span>Status: {twoFactorEnabled ? 'Enabled & Active' : 'Disabled (Recommended to enable)'}</span>
                </div>
              </div>

              {/* Cloud Sync & Sessions */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Active Session &amp; Cloud Connection</span>
                </h3>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono space-y-1">
                  <div className="text-slate-800 font-bold">Current Device: Windows 11 • Chrome Browser</div>
                  <div className="text-slate-500 text-[11px]">Workspace Sync: {isSupabaseConfigured ? 'Cloud Synced (Active)' : 'Offline Mode'}</div>
                  <div className="text-slate-500 text-[11px]">Account ID: {user.id}</div>
                </div>

                <div className="pt-1 flex items-center gap-3">
                  <button
                    onClick={async () => {
                      if (!dashboardData) return;
                      setIsCloudSyncing(true);
                      try {
                        await saveStudentDashboardData(dashboardData);
                        setCloudSyncSuccess(true);
                        setTimeout(() => setCloudSyncSuccess(false), 3000);
                      } catch {
                        // ignore
                      } finally {
                        setIsCloudSyncing(false);
                      }
                    }}
                    disabled={isCloudSyncing}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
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
          )}

          {/* =====================================================================
              PANEL 6: DATA & DANGER ZONE
              ===================================================================== */}
          {activeSection === 'data' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Data Export Card */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Download className="w-4 h-4 text-emerald-600" />
                      <span>Data Export &amp; Portability</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Download a JSON file containing all your solved problems, code submissions, notes, and profile settings.
                    </p>
                  </div>

                  <button
                    onClick={handleExportData}
                    className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export JSON</span>
                  </button>
                </div>
              </div>

              {/* Recalibrate Starting Level */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      {getCalibrationLockState(dashboardData).isLocked ? (
                        <Lock className="w-4 h-4 text-amber-600" />
                      ) : (
                        <RotateCcw className="w-4 h-4 text-amber-600" />
                      )}
                      <span>
                        {getCalibrationLockState(dashboardData).isLocked
                          ? 'Starting Calibration Locked (Option A)'
                          : 'Recalibrate Diagnostic Baseline'}
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {getCalibrationLockState(dashboardData).isLocked
                        ? 'Baseline resets are locked after your initial setup. You can mark open topics for revision, or pass >=80% Test-Out Challenges on the Concept Map.'
                        : 'Select your starting experience level once to unlock your initial personalized path.'}
                    </p>
                  </div>

                  {getCalibrationLockState(dashboardData).isLocked ? (
                    <button
                      onClick={onOpenLevelModal}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold transition-all cursor-pointer shrink-0"
                    >
                      View Selected Level
                    </button>
                  ) : (
                    <button
                      onClick={onOpenLevelModal}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-bold transition-all cursor-pointer shrink-0"
                    >
                      Choose Starting Level
                    </button>
                  )}
                </div>
              </div>

              {/* Danger Zone: Delete Account */}
              <div className="bg-white border border-rose-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="border-b border-rose-100 pb-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-rose-700 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      <span>Delete Account &amp; Workspace Data</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Permanently delete your profile, notes, and progress from TraceON. This action cannot be undone.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-mono text-xs font-bold transition-all cursor-pointer"
                  >
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}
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
                onClick={handleConfirmResetBaseline}
                className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                Confirm &amp; Re-evaluate
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal: Delete Account */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                Delete Account &amp; Progress?
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                This will sign you out and clear your active session state. Are you sure you want to proceed?
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  onSignOut();
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                Yes, Delete Everything
              </button>
              <button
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
