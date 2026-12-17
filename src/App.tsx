import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { AppHeader } from './components/AppHeader';
import { LandingHero } from './components/LandingHero';
import { StudentJourney } from './components/StudentJourney';
import { CoreFeatures } from './components/CoreFeatures';
import { InteractiveTracerDemo } from './components/InteractiveTracerDemo';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { LearningPathView } from './components/LearningPathView';
import { EvaluationView } from './components/EvaluationView';
import { MySpaceView } from './components/MySpaceView';
import { ConceptMapsView } from './components/ConceptMapsView';
import { CodingLabView } from './components/CodingLabView';
import { VisualizerPageView } from './components/VisualizerPageView';
import { ProblemCatalogView } from './components/ProblemCatalogView';
import { ProfileSettingsView } from './components/ProfileSettingsView';
import { DsaTutorChatbot } from './components/DsaTutorChatbot';
import {
  AuthMode,
  NavigationTab,
  StudentProfile,
  StudentDashboardData,
  AssessmentRecord,
  OnboardingConfidence,
  OnboardingLevel
} from './types';
import {
  authService,
  getSavedProfile,
  saveProfile,
  clearSavedProfile,
  createDefaultProfile
} from './services/authStore';
import {
  fetchStudentDashboardData,
  createInitialStudentData,
  recordNoteToggle,
  recordPracticeAttempt,
  recordPracticeFinish,
  recordCompletedAssessment,
  recordCodingLabExecution,
  applyOnboardingAssessment,
  downgradeOnboardingTopics,
  clearOnboardingLevelData,
  getCalibrationLockState,
  saveStudentDashboardData,
  saveMySpaceToDashboard,
  toggleBookmarkedNoteInDashboard,
  toggleSavedQuestionInDashboard,
  subscribeToProfileRealtime,
  recordActiveSessionMinute
} from './services/learnerEngine';
import { computeAllNodeProgress } from './data/conceptMapGraph';
import {
  setActiveUserScope,
  loadCompletedNotes,
  loadSolvedProblemIds,
  loadTopicPracticeScoped,
  ScopedPracticeEntry
} from './services/userStorage';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('App render error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center font-sans">
          <div className="bg-white p-8 rounded-3xl border-2 border-slate-300 shadow-xl max-w-md space-y-4">
            <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mx-auto border border-rose-200 text-xl font-black">
              !
            </div>
            <h2 className="text-xl font-black text-slate-900">Workspace Update Detected</h2>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              We updated the real-time analytics engine and gamified metrics. Click below to refresh your dashboard with the new schema.
            </p>
            <button
              onClick={() => {
                window.location.reload();
              }}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all cursor-pointer"
            >
              Sync &amp; Reload Workspace
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
};

const AppContent: React.FC = () => {
  const [authMode, setAuthMode] = useState<AuthMode>(null);
  const [user, setUser] = useState<StudentProfile | null>(null);
  const [currentTab, setCurrentTab] = useState<NavigationTab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isLevelModalOpen, setIsLevelModalOpen] = useState<boolean>(false);
  const [dashboardData, setDashboardData] = useState<StudentDashboardData | null>(null);
  const [evaluationTopic, setEvaluationTopic] = useState<string>('F01');
  const [evaluationEntryMode, setEvaluationEntryMode] = useState<'overview' | 'practice' | 'evaluation'>('overview');
  const [isFormalExamActive, setIsFormalExamActive] = useState<boolean>(false);
  const [isPracticeTestActive, setIsPracticeTestActive] = useState<boolean>(false);
  const [examLockNotice, setExamLockNotice] = useState<boolean>(false);

  useEffect(() => {
    if (!isFormalExamActive) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isFormalExamActive]);
  const [activeNoteId, setActiveNoteId] = useState<string>('F01');
  const [activeConceptId, setActiveConceptId] = useState<string | null>(null);
  const [noteNavNonce, setNoteNavNonce] = useState<number>(0);
  const [activeProblemId, setActiveProblemId] = useState<string>('ARR-001');
  const [visualizerCode, setVisualizerCode] = useState<string>('');
  const [visualizerInput, setVisualizerInput] = useState<string>('');
  const [settingsSection, setSettingsSection] = useState<'profile' | 'pro'>('profile');
  const [settingsSectionNonce, setSettingsSectionNonce] = useState<number>(0);

  const handleOpenProblem = (problemId: string) => {
    setActiveProblemId(problemId);
    setCurrentTab('coding-lab');
  };

  const handleOpenVisualizer = (code: string, input: string) => {
    setVisualizerCode(code);
    setVisualizerInput(input);
    setCurrentTab('visualizer');
  };

  const handleOpenProSettings = () => {
    setSettingsSection('pro');
    setSettingsSectionNonce((n) => n + 1);
    setCurrentTab('profile-settings');
  };

  // Restore active Supabase session (in-memory only, no localStorage)
  useEffect(() => {
    let cancelled = false;
    authService
      .restoreSession()
      .then((restored) => {
        if (cancelled) return;
        const active = restored || getSavedProfile();
        if (active) {
          setActiveUserScope(active.email || active.id);
          setUser(active);
        }
      })
      .catch(() => {
        if (cancelled) return;
        const saved = getSavedProfile();
        if (saved) {
          setActiveUserScope(saved.email || saved.id);
          setUser(saved);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Fetch dashboard data only when the signed-in user identity changes (not on badge/profile metadata edits)
  const userIdentityId = user?.id || '';
  const userIdentityEmail = user?.email || '';
  const userIdentityName = user?.name || '';

  useEffect(() => {
    if (!userIdentityId) return;
    setActiveUserScope(userIdentityEmail || userIdentityId);
    let cancelled = false;

    const loadLatest = () => {
      fetchStudentDashboardData(userIdentityEmail, userIdentityName, userIdentityId)
        .then((loaded) => {
          if (!cancelled) setDashboardData(loaded);
        })
        .catch(() => {
          if (!cancelled) {
            setDashboardData((prev) =>
              prev || createInitialStudentData(userIdentityId, userIdentityEmail, userIdentityName)
            );
          }
        });
    };

    loadLatest();

    const unsubscribeRealtime = subscribeToProfileRealtime(
      userIdentityId,
      userIdentityEmail,
      userIdentityName,
      (nextData) => {
        if (!cancelled) setDashboardData(nextData);
      }
    );

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        loadLatest();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelled = true;
      unsubscribeRealtime();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [userIdentityId, userIdentityEmail]);

  // Track active foreground time on the site (e.g. scrolling/reading/coding for 30m -> shows 30m active today)
  const lastActivityPingRef = useRef<number>(Date.now());
  useEffect(() => {
    if (!userIdentityId) return;
    lastActivityPingRef.current = Date.now();

    const markActive = () => {
      lastActivityPingRef.current = Date.now();
    };
    const events: (keyof WindowEventMap)[] = [
      'mousemove',
      'mousedown',
      'keydown',
      'scroll',
      'touchstart'
    ];
    events.forEach((ev) => window.addEventListener(ev, markActive, { passive: true }));

    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      // Count 1 active minute only if user interacted within the last 2 minutes
      if (Date.now() - lastActivityPingRef.current <= 120_000) {
        setDashboardData((prev) => (prev ? recordActiveSessionMinute(prev, 1) : prev));
      }
    }, 60_000);

    return () => {
      window.clearInterval(timer);
      events.forEach((ev) => window.removeEventListener(ev, markActive));
    };
  }, [userIdentityId]);

  const handleOpenAuth = (mode: AuthMode) => {
    setAuthMode(mode);
  };

  const handleCloseAuth = () => {
    setAuthMode(null);
  };

  const handleAuthSuccess = (userData: { id?: string; email: string; name: string; profile?: StudentProfile }) => {
    const nextProfile =
      userData.profile || createDefaultProfile(userData.email, userData.name, userData.id);
    setActiveUserScope(nextProfile.email || nextProfile.id);
    setUser(nextProfile);
    saveProfile(nextProfile);
    setAuthMode(null);
  };

  const handleSignOut = () => {
    clearSavedProfile();
    setActiveUserScope('guest');
    setUser(null);
    setDashboardData(null);
    setCurrentTab('dashboard');
  };

  const handleSelectTab = (tab: NavigationTab) => {
    if (isFormalExamActive && currentTab === 'evaluation' && tab !== 'evaluation') {
      setIsSidebarOpen(false);
      setExamLockNotice(true);
      window.setTimeout(() => setExamLockNotice(false), 4000);
      return;
    }
    if (tab === 'evaluation') {
      setEvaluationEntryMode('overview');
    }
    if (tab === 'learning-path') {
      setActiveConceptId(null);
      setNoteNavNonce(0);
    }
    setCurrentTab(tab);
    setIsSidebarOpen(false); // Whole page window for all pages!
  };

  const handleStartEvaluation = (topicId: string, mode: 'practice' | 'evaluation' = 'evaluation') => {
    if (isFormalExamActive && currentTab === 'evaluation') {
      setExamLockNotice(true);
      window.setTimeout(() => setExamLockNotice(false), 4000);
      return;
    }
    setEvaluationTopic(topicId);
    setEvaluationEntryMode(mode);
    setCurrentTab('evaluation');
  };

  const handleCompleteOnboarding = (input: {
    level: OnboardingLevel;
    selectedTopics: string[];
    confidenceByTopic: Record<string, OnboardingConfidence>;
  }) => {
    const base =
      dashboardData ||
      (user ? createInitialStudentData(user.id, user.email, user.name) : null);
    if (!base) return;

    const updated = applyOnboardingAssessment(base, input);
    setDashboardData(updated);

    if (user) {
      const updatedProfile: StudentProfile = {
        ...user,
        levelBadge: updated.levelBadge,
        selfAssessedTier: updated.selfAssessedTier,
        diagnosticCompleted: true,
        diagnosticScore: updated.diagnosticScore
      };
      setUser(updatedProfile);
      saveProfile(updatedProfile);
    }
    setCurrentTab('concept-maps');
  };

  const handleDowngradeTopics = (revisionTopicIds: string[]) => {
    if (!dashboardData) return;
    const updated = downgradeOnboardingTopics(dashboardData, revisionTopicIds);
    setDashboardData(updated);
    setCurrentTab('concept-maps');
  };

  const handleResetOnboarding = () => {
    if (!dashboardData) return;
    if (getCalibrationLockState(dashboardData).isLocked) return;
    const cleared = clearOnboardingLevelData(dashboardData);
    setDashboardData(cleared);

    if (user) {
      const resetProfile: StudentProfile = {
        ...user,
        levelBadge: cleared.levelBadge,
        selfAssessedTier: null,
        diagnosticCompleted: false,
        diagnosticScore: null
      };
      setUser(resetProfile);
      saveProfile(resetProfile);
    }
  };

  const handleNavigateToNote = (noteId: string, conceptId?: string) => {
    if (isFormalExamActive && currentTab === 'evaluation') {
      setExamLockNotice(true);
      window.setTimeout(() => setExamLockNotice(false), 4000);
      return;
    }
    setActiveNoteId(noteId);
    setActiveConceptId(conceptId || null);
    setNoteNavNonce((n) => n + 1);
    setCurrentTab('learning-path');
  };

  const handleRecordNoteCompletion = (noteId: string, isCompleted = true) => {
    setDashboardData((prev) => {
      if (!prev) return prev;
      return recordNoteToggle(prev, noteId, isCompleted);
    });
  };

  const handleRecordPracticeAttempt = (
    topicId: string,
    questionId: string,
    isCorrect: boolean
  ) => {
    setDashboardData((prev) => {
      if (!prev) return prev;
      return recordPracticeAttempt(prev, topicId, questionId, isCorrect);
    });
  };

  const handleRecordPracticeFinish = (topicId: string, entry: ScopedPracticeEntry) => {
    setDashboardData((prev) => {
      if (!prev) return prev;
      return recordPracticeFinish(prev, topicId, entry);
    });
  };

  const handleRecordAssessment = (record: AssessmentRecord) => {
    setDashboardData((prev) => {
      if (!prev) return prev;
      return recordCompletedAssessment(prev, record);
    });
  };

  const handleRecordCodingLab = (details: {
    programId: string;
    title: string;
    category: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Hard';
    timeComplexity: string;
    spaceComplexity: string;
    isOptimal: boolean;
  }) => {
    setDashboardData((prev) => {
      if (!prev) return prev;
      return recordCodingLabExecution(prev, details);
    });
  };

  // If user is authenticated, render the Student Learning Environment
  if (user) {
    const data = dashboardData || createInitialStudentData(user.id, user.email, user.name);
    const isProMember = Boolean(data.preferences?.isProMember);
    const activeScope = data.email || data.studentId;
    const scopedNotes = loadCompletedNotes(activeScope);
    const scopedSolved = loadSolvedProblemIds(activeScope);
    const scopedPractice = loadTopicPracticeScoped(activeScope);
    const currentProgressSnapshot = computeAllNodeProgress({
      dashboardData: data,
      completedNotes: scopedNotes,
      practiceStore: scopedPractice,
      solvedProblemIds: scopedSolved
    });

    return (
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 selection:bg-emerald-500 selection:text-white relative overflow-hidden">

        {/* 1. High-End Persistent Top Header (Brand, Navigation, Streak & Starting Level) */}
        <AppHeader
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
          user={user}
          onSignOut={handleSignOut}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
          isSidebarOpen={isSidebarOpen}
          streakDays={data.streakDays}
          levelBadge={data.levelBadge}
          diagnosticCompleted={data.diagnosticCompleted}
          onOpenLevelModal={() => {
            if (isFormalExamActive && currentTab === 'evaluation') {
              setExamLockNotice(true);
              window.setTimeout(() => setExamLockNotice(false), 4000);
              return;
            }
            if (currentTab !== 'dashboard') {
              setCurrentTab('dashboard');
            }
            setIsLevelModalOpen(true);
          }}
        />

        {examLockNotice && (
          <div className="fixed top-20 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-950 text-amber-200 border border-amber-400/50 shadow-xl text-xs font-mono font-bold">
            Formal Graded Exam in progress — click End Test or Submit Evaluation to navigate away.
          </div>
        )}

        {/* 2. SLIDE-OUT NAVIGATION DRAWER (ACCESSIBLE VIA 3 BARS ON EVERY PAGE) */}
        {isSidebarOpen && (
          <>
            {/* Backdrop blur */}
            <div
              className="fixed inset-0 bg-slate-950/30 backdrop-blur-xs z-40 transition-opacity animate-in fade-in"
              onClick={() => setIsSidebarOpen(false)}
            />
            {/* Slide-out Drawer */}
            <div className="fixed top-0 left-0 h-screen z-50 shadow-2xl transition-transform duration-300 ease-out transform translate-x-0">
              <Sidebar
                currentTab={currentTab}
                onSelectTab={(tab) => {
                  handleSelectTab(tab);
                  setIsSidebarOpen(false);
                }}
                userName={user.name}
                userEmail={user.email}
                isProMember={isProMember}
                onSignOut={handleSignOut}
                onClose={() => setIsSidebarOpen(false)}
              />
            </div>
          </>
        )}

        {/* 3. Main Content Workspace (Full Width Whole Page Window on Every Page) */}
        <main className="flex-1 flex flex-col min-w-0 w-full overflow-y-auto max-h-[calc(100vh-4rem)] relative z-10">
          {currentTab === 'dashboard' && (
            <DashboardView
              data={data}
              onNavigateTab={handleSelectTab}
              onCompleteOnboarding={handleCompleteOnboarding}
              onDowngradeTopics={handleDowngradeTopics}
              onResetLevel={handleResetOnboarding}
              isOpenChooseLevel={isLevelModalOpen}
              onCloseChooseLevel={() => setIsLevelModalOpen(false)}
            />
          )}

          {currentTab === 'learning-path' && (
            <LearningPathView
              initialNoteId={activeNoteId}
              initialConceptId={activeConceptId}
              noteNavNonce={noteNavNonce}
              nodeProgress={currentProgressSnapshot.nodeProgress}
              bookmarkedNoteIds={Array.isArray(data.preferences?.bookmarkedNoteIds) ? data.preferences!.bookmarkedNoteIds : []}
              onToggleBookmarkNote={(noteId) =>
                setDashboardData((prev) => (prev ? toggleBookmarkedNoteInDashboard(prev, noteId) : prev))
              }
              onStartEvaluation={handleStartEvaluation}
              onNavigateTab={handleSelectTab}
              onNoteCompleted={handleRecordNoteCompletion}
            />
          )}

          {currentTab === 'evaluation' && (
            <EvaluationView
              initialTopicId={evaluationTopic}
              initialEntryMode={evaluationEntryMode}
              dashboardData={data}
              nodeProgress={currentProgressSnapshot.nodeProgress}
              onboardingProfile={data.onboardingProfile}
              completedNoteIds={Object.keys(scopedNotes).filter((k) => scopedNotes[k])}
              solvedProblemIds={scopedSolved}
              mistakeVault={data.mistakeVault || []}
              savedQuestions={data.savedQuestions || []}
              onToggleSaveQuestion={(qItem) =>
                setDashboardData((prev) => (prev ? toggleSavedQuestionInDashboard(prev, qItem) : prev))
              }
              onNavigateToNote={handleNavigateToNote}
              onNavigateTab={handleSelectTab}
              onRecordAssessment={handleRecordAssessment}
              onPracticeAttempt={handleRecordPracticeAttempt}
              onPracticeFinish={handleRecordPracticeFinish}
              onExamLockChange={setIsFormalExamActive}
              onPracticeLockChange={setIsPracticeTestActive}
            />
          )}

          {currentTab === 'my-space' && (
            <MySpaceView
              onNavigateToNote={handleNavigateToNote}
              onStartEvaluation={handleStartEvaluation}
              onNavigateTab={handleSelectTab}
              initialNotes={data.personalNotes}
              initialMistakes={data.mistakeVault}
              initialSavedQuestions={data.savedQuestions}
              bookmarkedNoteIds={Array.isArray(data.preferences?.bookmarkedNoteIds) ? data.preferences!.bookmarkedNoteIds : []}
              onToggleBookmarkNote={(noteId) =>
                setDashboardData((prev) => (prev ? toggleBookmarkedNoteInDashboard(prev, noteId) : prev))
              }
              onSaveMySpace={(patch) =>
                setDashboardData((prev) => (prev ? saveMySpaceToDashboard(prev, patch) : prev))
              }
            />
          )}

          {currentTab === 'concept-maps' && (
            <ConceptMapsView
              dashboardData={data}
              onNavigateToNote={handleNavigateToNote}
              onStartEvaluation={handleStartEvaluation}
              onNavigateTab={handleSelectTab}
              onOpenProblem={handleOpenProblem}
              onOpenLevelModal={() => {
                setIsLevelModalOpen(true);
                setCurrentTab('dashboard');
              }}
            />
          )}

          {currentTab === 'problemset' && (
            <ProblemCatalogView
              onSelectProblem={handleOpenProblem}
              onNavigateToNote={handleNavigateToNote}
              onNavigateTab={handleSelectTab}
            />
          )}

          {currentTab === 'coding-lab' && (
            <CodingLabView
              initialProblemId={activeProblemId}
              isProMember={isProMember}
              onNavigateToNote={handleNavigateToNote}
              onNavigateTab={handleSelectTab}
              onOpenVisualizer={handleOpenVisualizer}
              onRecordCodingRun={handleRecordCodingLab}
            />
          )}

          {currentTab === 'visualizer' && (
            <VisualizerPageView
              initialCode={visualizerCode}
              initialInput={visualizerInput}
              problemId={activeProblemId}
              isProMember={isProMember}
              onOpenProUpgrade={handleOpenProSettings}
              onNavigateTab={handleSelectTab}
            />
          )}

          {currentTab === 'profile-settings' && user && (
            <ProfileSettingsView
              user={user}
              dashboardData={dashboardData}
              initialSection={settingsSection}
              sectionNavNonce={settingsSectionNonce}
              onUpdateUser={(updated) => {
                setUser(updated);
                saveProfile(updated);
              }}
              onUpdateDashboardData={(updated) => {
                setDashboardData(updated);
                saveStudentDashboardData(updated);
              }}
              onNavigateTab={handleSelectTab}
              onOpenLevelModal={() => setIsLevelModalOpen(true)}
              onSignOut={handleSignOut}
            />
          )}

          {currentTab !== 'dashboard' &&
            currentTab !== 'problemset' &&
            currentTab !== 'learning-path' &&
            currentTab !== 'evaluation' &&
            currentTab !== 'my-space' &&
            currentTab !== 'concept-maps' &&
            currentTab !== 'coding-lab' &&
            currentTab !== 'visualizer' &&
            currentTab !== 'profile-settings' && (
              <div className="flex items-center justify-center h-64 text-slate-400">
                <p>Page not found</p>
              </div>
            )}
        </main>

        {/* Strict C++ DSA & App Navigation AI Tutor (automatically hidden during Practice & Formal Tests) */}
        <DsaTutorChatbot
          isFormalExamActive={isFormalExamActive || isPracticeTestActive}
          currentTab={currentTab}
          dashboardData={data}
          onNavigateTab={handleSelectTab}
          onNavigateToNote={handleNavigateToNote}
          onOpenVisualizer={handleOpenVisualizer}
        />
      </div>
    );
  }

  // Otherwise, render the Landing Page experience
  return (
    <div className="min-h-screen relative flex flex-col bg-[#F8FAFC] text-slate-900 selection:bg-emerald-500 selection:text-white overflow-x-hidden">

      {/* 1. Sleek Navbar with single Log In button */}
      <Navbar
        onOpenAuth={handleOpenAuth}
        user={null}
        onSignOut={handleSignOut}
      />

      {/* 3. Main Landing Experience */}
      <main className="flex-1 max-w-7xl mx-auto px-6 w-full relative z-10 space-y-6">

        {/* 1. Hero: Personal Teacher vs Static Website with the ONE Get Started for Free button */}
        <LandingHero
          onOpenAuth={handleOpenAuth}
        />

        {/* 2. The Core Storytelling Section: Student's Learning Journey */}
        <StudentJourney />

        {/* 3. The 7 Intelligent Differentiating Features of DoubtTrace */}
        <CoreFeatures />

        {/* 4. Interactive Memory & Pointer Visualizer */}
        <InteractiveTracerDemo />

      </main>

      {/* 4. Footer */}
      <Footer />

      {/* 5. Sign Up ("Get Started for Free") / Log In Modal */}
      <AuthModal
        mode={authMode}
        onClose={handleCloseAuth}
        onAuthSuccess={handleAuthSuccess}
        onSwitchMode={(mode) => setAuthMode(mode)}
      />

    </div>
  );
};

export default App;
