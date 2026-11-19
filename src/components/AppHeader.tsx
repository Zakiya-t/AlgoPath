import React, { useState, useRef, useEffect } from 'react';
import { NavigationTab } from '../types';
import {
  GitMerge,
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  Terminal,
  Bookmark,
  Network,
  Settings,
  Flame,
  Sparkles,
  LogOut,
  ChevronDown,
  Code2,
  Cpu
} from 'lucide-react';

interface AppHeaderProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  user: { email: string; name: string };
  onSignOut: () => void;
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
  streakDays: number;
  levelBadge: string;
  diagnosticCompleted: boolean;
  onOpenLevelModal?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  currentTab,
  onSelectTab,
  user,
  onSignOut,
  onToggleSidebar,
  isSidebarOpen,
  streakDays,
  levelBadge,
  diagnosticCompleted,
  onOpenLevelModal
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const metaMap: Record<NavigationTab, { label: string; icon: any }> = {
    'dashboard': { label: 'My Dashboard', icon: LayoutDashboard },
    'problemset': { label: 'DSA Problemset (60 Qs)', icon: Code2 },
    'learning-path': { label: 'Learning Path', icon: BookOpen },
    'evaluation': { label: 'Evaluation', icon: CheckSquare },
    'coding-lab': { label: 'Coding Lab', icon: Terminal },
    'visualizer': { label: 'C++ Visualizer (Python Tutor)', icon: Cpu },
    'my-space': { label: 'My Space', icon: Bookmark },
    'concept-maps': { label: 'Concept Maps', icon: Network },
    'profile-settings': { label: 'Profile & Settings', icon: Settings }
  };

  const currentMeta = metaMap[currentTab] || {
    label: currentTab.charAt(0).toUpperCase() + currentTab.slice(1).replace('-', ' '),
    icon: LayoutDashboard
  };
  const CurrentIcon = currentMeta.icon;

  const userInitial = (user.name || user.email || 'U').charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-xs h-16 flex items-center justify-between px-4 sm:px-8 transition-all select-none">

      {/* 1. LEFT: Single Unified 3-Bars Menu Button + Brand Logo + Current Page Breadcrumb */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className={`p-2.5 rounded-2xl border transition-all cursor-pointer flex-shrink-0 shadow-xs ${isSidebarOpen
              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 ring-2 ring-emerald-400/20'
              : 'bg-white hover:bg-slate-50 border-slate-300 hover:border-emerald-500 text-slate-800'
              }`}
            title="Menu (3 bars)"
            aria-label="Toggle navigation drawer"
          >
            <svg
              className={`w-5 h-5 transition-colors ${isSidebarOpen ? 'text-emerald-600' : 'text-slate-800'}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        )}

        {/* Website Brand Logo */}
        <button
          onClick={() => onSelectTab('dashboard')}
          className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 p-[1.5px] shadow-sm shadow-emerald-500/20 group-hover:scale-105 transition-transform flex-shrink-0">
            <div className="w-full h-full bg-white rounded-[9px] flex items-center justify-center">
              <GitMerge className="w-4 h-4 text-emerald-600 rotate-90 transition-transform group-hover:rotate-180 duration-500" />
            </div>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Trace<span className="text-emerald-600">ON</span>
          </span>
        </button>

        {/* Current Active Page Breadcrumb Indicator */}
        <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
          <span className="text-slate-300 text-xs font-mono">/</span>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100/90 border border-slate-200/80 text-xs font-mono text-slate-800 font-bold shadow-2xs">
            <CurrentIcon className="w-3.5 h-3.5 text-emerald-600" />
            <span>{currentMeta.label}</span>
          </div>
        </div>
      </div>

      {/* 2. RIGHT: Streak + Starting Level Capsule + User Profile (Profile & Settings, Sign Out) */}
      <div className="flex items-center gap-3 flex-shrink-0">

        {/* Real Streak Capsule */}
        <div
          className="bg-[#FFFBEB] px-3.5 py-1.5 rounded-full border border-[#FDE68A] text-xs font-mono text-[#92400E] flex items-center gap-2 shadow-xs"
          title={`Active Streak: ${streakDays} Consecutive Days`}
        >
          <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span className="font-bold text-xs">
            {streakDays > 0 ? `${streakDays} Day Streak` : '0 Day Streak'}
          </span>
        </div>

        {/* Starting Level Capsule (Mint/Cyan Capsule) */}
        {onOpenLevelModal && (
          <button
            onClick={onOpenLevelModal}
            className="bg-[#E6FFFA] hover:bg-[#D1FAE5] border border-[#6EE7B7] text-[#065F46] px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-2 shadow-xs cursor-pointer transition-all hover:shadow-sm"
            title="Click to choose your starting level"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span className="truncate max-w-[150px] sm:max-w-none">
              {diagnosticCompleted ? levelBadge : '✨ Choose Starting Level'}
            </span>
          </button>
        )}

        {/* User Profile Pill & Dropdown */}
        <div className="relative" ref={profileMenuRef}>
          <button
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition-all cursor-pointer shadow-xs group"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-bold text-xs flex items-center justify-center shadow-xs">
              {userInitial}
            </div>
            <span className="hidden sm:inline-block text-xs font-bold text-slate-800 max-w-[110px] truncate">
              {user.name || user.email.split('@')[0]}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 transition-colors" />
          </button>

          {/* Minimalist Profile Dropdown (Only Profile & Settings and Sign Out) */}
          {isProfileMenuOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-50 animate-in fade-in duration-150 space-y-1">
              <div className="px-3 py-2 border-b border-slate-100">
                <div className="text-xs font-bold text-slate-900 truncate">{user.name || 'Learner'}</div>
                <div className="text-[10px] font-mono text-slate-500 truncate">{user.email}</div>
              </div>

              <button
                onClick={() => {
                  onSelectTab('profile-settings');
                  setIsProfileMenuOpen(false);
                }}
                className="w-full px-3 py-2.5 rounded-xl text-left text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-900 flex items-center gap-2.5 transition-colors cursor-pointer"
              >
                <Settings className="w-4 h-4 text-emerald-600" />
                <span>Profile &amp; Settings</span>
              </button>

              <div className="pt-1 border-t border-slate-100">
                <button
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    onSignOut();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-rose-500" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

    </header>
  );
};
