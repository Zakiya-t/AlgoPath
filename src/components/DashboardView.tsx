import React, { useState, useMemo, useEffect } from 'react';
import {
  StudentDashboardData,
  NavigationTab,
  ActivityDay,
  OnboardingConfidence,
  OnboardingLevel
} from '../types';
import {
  Sparkles,
  Terminal,
  Flame,
  ArrowRight,
  Code2,
  Cpu,
  Zap,
  Award,
  Trophy,
  Coins,
  Target,
  BarChart3,
  AlertTriangle
} from 'lucide-react';
import { OnboardingLevelModal } from './OnboardingLevelModal';
import {
  computeAllNodeProgress,
  getNodeModuleInfo,
  NODE_TITLES
} from '../data/conceptMapGraph';
import {
  computeProgressedLevel,
  getCalibrationLockState,
  syncWeeklyActivityWindow
} from '../services/learnerEngine';
import {
  loadCompletedNotes,
  loadSolvedProblemIds,
  loadTopicPracticeScoped
} from '../services/userStorage';
import {
  fetchAllStudentSubmissions,
  fetchPublishedProblems,
  CodingSubmissionRow
} from '../services/questionBankService';
import { PLACEMENT_QUESTION_BANK, PlacementProblem } from '../data/placementQuestionBank';
import {
  buildSkillMapSnapshot,
  SkillMapSnapshot
} from '../services/skillMapEngine';
import { analyzeCppComplexity } from '../utils/cppComplexityAnalyzer';

interface DashboardViewProps {
  data: StudentDashboardData;
  onNavigateTab: (tab: NavigationTab) => void;
  onCompleteOnboarding?: (input: {
    level: OnboardingLevel;
    selectedTopics: string[];
    confidenceByTopic: Record<string, OnboardingConfidence>;
  }) => void;
  onDowngradeTopics?: (revisionTopicIds: string[]) => void;
  onResetLevel?: () => void;
  isOpenChooseLevel?: boolean;
  onCloseChooseLevel?: () => void;
}

// =========================================================================
// 1. 3D SPIDER-WEB SKILL & PATTERN MAP
// =========================================================================
const SkillPatternMapPanel: React.FC<{
  snapshot: SkillMapSnapshot;
}> = ({ snapshot }) => {
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);

  const nodes = snapshot.nodes;
  const focusedId = hoveredSkillId;
  const focusedNode = focusedId ? nodes.find((n) => n.id === focusedId) || null : null;

  // 3D-tilted Spider Web Geometry (elliptical Y-compression creates isometric depth)
  const width = 410;
  const height = 296;
  const cx = width / 2;
  const cy = 148;
  const rx = 114;
  const ry = 88;
  const totalAxes = nodes.length;
  const angleStep = (Math.PI * 2) / Math.max(1, totalAxes);

  const getWebPoint = (idx: number, ratio: number, zDrop = 0) => {
    const angle = idx * angleStep - Math.PI / 2;
    return {
      x: cx + rx * ratio * Math.cos(angle),
      y: cy + zDrop + ry * ratio * Math.sin(angle)
    };
  };

  // True 0% rests at exact center (0), while >0% gets minimum visibility above center hub
  const toEarnedRatio = (pct: number) => (pct > 0 ? 0.14 + (pct / 100) * 0.86 : 0);
  const toBaselineRatio = (pct: number) => (pct > 0 ? Math.min(1, pct / 100) : 0);

  const depthRings = [
    { ratio: 1.0, label: '100%', zDrop: 10, fill: 'rgba(241, 245, 249, 0.50)', stroke: '#CBD5E1', dash: '0' },
    { ratio: 0.75, label: '75%', zDrop: 7, fill: 'rgba(248, 250, 252, 0.60)', stroke: '#DCE4EE', dash: '2,2' },
    { ratio: 0.5, label: '50%', zDrop: 4, fill: 'rgba(241, 245, 249, 0.55)', stroke: '#DCE4EE', dash: '2,2' },
    { ratio: 0.25, label: '25%', zDrop: 1, fill: 'rgba(255, 255, 255, 0.80)', stroke: '#CBD5E1', dash: '2,2' }
  ];

  const hasAnyProgress = nodes.some((n) => n.percentage > 0);
  const activeVertices = nodes.map((n, i) => getWebPoint(i, toEarnedRatio(n.percentage), 0));
  const activeShadowVertices = nodes.map((n, i) => getWebPoint(i, toEarnedRatio(n.percentage), 10));
  const baselineVertices = nodes.map((n, i) => getWebPoint(i, toBaselineRatio(n.baselinePercentage), 2));

  const activePoly = activeVertices.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const shadowPoly = activeShadowVertices.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const baselinePoly = baselineVertices.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="flex flex-col justify-between h-full space-y-3">
      {/* Subheader: Real Accumulated Gains + Clear Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-slate-800 font-black">
            {snapshot.activeSkillsCount}/{nodes.length} Active
          </span>
          <span className="text-slate-300">&bull;</span>
          <span className="text-emerald-700 font-bold">
            {snapshot.totalCodingSolved} Solved
          </span>
          <span className="text-slate-300">&bull;</span>
          <span className="text-cyan-700 font-bold">
            {snapshot.totalNotesDone} Notes
          </span>
          <span className="text-slate-300">&bull;</span>
          <span className="text-indigo-700 font-bold">
            {snapshot.totalEvalsMastered} Verified
          </span>
        </div>

        <div className="flex items-center gap-2.5 text-[10px] font-bold">
          <span className="inline-flex items-center gap-1 text-emerald-700">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            Earned ({snapshot.avgScore}%)
          </span>
          {snapshot.hasBaseline && (
            <span className="inline-flex items-center gap-1 text-amber-700">
              <span className="w-3 border-t-2 border-dashed border-amber-500 inline-block" />
              Starting ({snapshot.avgBaseline}%)
            </span>
          )}
        </div>
      </div>

      {/* 3D Depth Spider Web Canvas */}
      <div className="relative w-full flex-1 flex items-center justify-center bg-gradient-to-b from-slate-50/80 via-white to-emerald-50/30 rounded-2xl border border-slate-200/80 py-2 overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-[440px] h-[310px] overflow-visible select-none">
          <defs>
            <linearGradient id="webFill3D" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.32" />
            </linearGradient>
            <filter id="webDotGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 3D Elevation Concentric Spider Rings */}
          {depthRings.map((ring, idx) => {
            const pts = nodes
              .map((_, i) => {
                const p = getWebPoint(i, ring.ratio, ring.zDrop);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              })
              .join(' ');
            const scalePt = getWebPoint(0, ring.ratio, ring.zDrop);
            return (
              <g key={idx}>
                <polygon
                  points={pts}
                  fill={ring.fill}
                  stroke={ring.stroke}
                  strokeWidth="1.1"
                  strokeDasharray={ring.dash}
                />
                <text
                  x={scalePt.x + 5}
                  y={scalePt.y + 3}
                  className="text-[8px] font-mono font-bold fill-slate-400"
                >
                  {ring.label}
                </text>
              </g>
            );
          })}

          {/* 3D Vertical Pillar Depth Lines & Radial Spokes */}
          {nodes.map((_, i) => {
            const topPt = getWebPoint(i, 1.0, 0);
            const basePt = getWebPoint(i, 1.0, 10);
            return (
              <g key={`pillar-${i}`}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={topPt.x}
                  y2={topPt.y}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
                <line
                  x1={topPt.x}
                  y1={topPt.y}
                  x2={basePt.x}
                  y2={basePt.y}
                  stroke="#CBD5E1"
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {/* Origin Center Hub Dot (0%) */}
          <circle cx={cx} cy={cy} r="2.5" fill="#94A3B8" />

          {/* Starting Calibration Reference Polygon (Dashed — shows prior/initial level) */}
          {snapshot.hasBaseline && (
            <polygon
              points={baselinePoly}
              fill="rgba(245, 158, 11, 0.06)"
              stroke="#F59E0B"
              strokeWidth="1.5"
              strokeDasharray="4,3"
              strokeLinejoin="round"
            />
          )}

          {/* Connect-the-Dots Dependency Threads when Hovering a Skill */}
          {focusedNode &&
            nodes.map((target, idx) => {
              if (!focusedNode.connectedTo.includes(target.id)) return null;
              const srcIdx = nodes.findIndex((n) => n.id === focusedNode.id);
              if (srcIdx < 0) return null;
              const p1 = activeVertices[srcIdx];
              const p2 = activeVertices[idx];
              return (
                <line
                  key={`link-${target.id}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={focusedNode.color}
                  strokeWidth="1.6"
                  strokeDasharray="3,2"
                  strokeOpacity="0.7"
                />
              );
            })}

          {/* 3D Shadow Layer Polygon */}
          {hasAnyProgress && (
            <polygon
              points={shadowPoly}
              fill="rgba(15, 23, 42, 0.08)"
              stroke="none"
            />
          )}

          {/* Elevated Student Earned Skill Polygon */}
          <polygon
            points={activePoly}
            fill={hasAnyProgress ? 'url(#webFill3D)' : 'rgba(203, 213, 225, 0.14)'}
            stroke={hasAnyProgress ? '#059669' : '#94A3B8'}
            strokeWidth="2.3"
            strokeLinejoin="round"
            className="transition-all duration-500"
          />

          {/* Interactive Skill Vertex Dots + Clear Evidence Labels */}
          {nodes.map((node, i) => {
            const pt = activeVertices[i];
            const labelPt = getWebPoint(i, 1.24, 2);
            const isFocused = focusedNode?.id === node.id;
            const isNeighbor = focusedNode?.connectedTo.includes(node.id);

            const cosA = Math.cos(i * angleStep - Math.PI / 2);
            const anchor: 'start' | 'middle' | 'end' =
              cosA > 0.25 ? 'start' : cosA < -0.25 ? 'end' : 'middle';

            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredSkillId(node.id)}
                onMouseLeave={() => setHoveredSkillId(null)}
              >
                {node.percentage > 0 && (
                  <line
                    x1={pt.x}
                    y1={pt.y}
                    x2={activeShadowVertices[i].x}
                    y2={activeShadowVertices[i].y}
                    stroke={node.color}
                    strokeOpacity="0.45"
                    strokeWidth="1.3"
                  />
                )}

                {isFocused && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={10}
                    fill={node.color}
                    fillOpacity="0.22"
                  />
                )}

                {node.percentage > 0 && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isFocused ? 5.8 : 4.5}
                    fill={node.color}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    filter="url(#webDotGlow)"
                  />
                )}

                {/* Invisible generous hit area near axis label & spoke endpoint */}
                <circle cx={labelPt.x} cy={labelPt.y} r="22" fill="transparent" />

                {/* Axis Title + Exact Percentage + Earned Concrete Evidence */}
                <text
                  x={labelPt.x}
                  y={labelPt.y - 4}
                  textAnchor={anchor}
                  className={`text-[10px] font-mono font-black transition-colors ${isFocused
                      ? 'fill-slate-950'
                      : isNeighbor
                        ? 'fill-cyan-800'
                        : node.percentage > 0
                          ? 'fill-slate-900'
                          : 'fill-slate-500'
                    }`}
                >
                  {node.shortLabel}
                </text>
                <text
                  x={labelPt.x}
                  y={labelPt.y + 8}
                  textAnchor={anchor}
                  fill={node.percentage > 0 ? node.color : '#94A3B8'}
                  className="text-[9px] font-mono font-extrabold"
                >
                  {node.percentage > 0 && node.evidenceSummary
                    ? `${node.percentage}% (${node.evidenceSummary})`
                    : node.baselinePercentage > 0
                      ? `0% (Start ${node.baselinePercentage}%)`
                      : '0%'}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Compact Hover Overlay Tooltip inside Web Card */}
        {focusedNode && (
          <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 mx-auto max-w-sm px-3 py-2 rounded-xl bg-slate-900/95 text-white shadow-lg border border-slate-700 font-mono text-[10px] space-y-0.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-black text-emerald-300">{focusedNode.name}</span>
              <span className="text-slate-300">
                Earned <strong className="text-white">{focusedNode.percentage}%</strong>
                {focusedNode.baselinePercentage > 0 ? ` • Start ${focusedNode.baselinePercentage}%` : ''}
              </span>
            </div>
            <div className="text-slate-300 flex flex-wrap gap-x-2.5">
              {focusedNode.codingTotal > 0 && <span>Code {focusedNode.codingSolved}/{focusedNode.codingTotal}</span>}
              {focusedNode.notesTotal > 0 && <span>Notes {focusedNode.notesDone}/{focusedNode.notesTotal}</span>}
              <span>Eval {focusedNode.evalMastered}/{focusedNode.evalTotal}</span>
              <span>Practice {focusedNode.practiceScorePct !== null ? `${focusedNode.practiceScorePct}%` : '—'}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// =========================================================================
// 2. MINIMALIST REAL-TIME 7-DAY ACTIVITY BAR GRAPH (NO NESTED BOX CLUTTER)
// =========================================================================
const formatMinutesDuration = (mins: number): string => {
  if (!mins || mins <= 0) return '0m';
  if (mins < 60) return `${Math.round(mins)}m`;
  const h = Math.floor(mins / 60);
  const rem = Math.round(mins % 60);
  return rem > 0 ? `${h}h ${rem}m` : `${h}h`;
};

const getDayActiveMinutes = (day?: ActivityDay): number => {
  if (!day) return 0;
  if (typeof day.activeMinutes === 'number') return day.activeMinutes;
  return Math.round((day.hoursSpent || 0) * 60);
};

const ActiveDaysBarGraph: React.FC<{
  weeklyActivity?: ActivityDay[];
  streak?: number;
  lastActiveDate?: string | null;
}> = ({ weeklyActivity, streak = 0, lastActiveDate }) => {
  // Always align bars to today's rolling 7-day local window (automatically shifts tomorrow!)
  const days: ActivityDay[] = useMemo(
    () => syncWeeklyActivityWindow(weeklyActivity),
    [weeklyActivity]
  );

  const maxMinutes = useMemo(() => {
    const highest = Math.max(30, ...days.map(getDayActiveMinutes));
    return Math.ceil(highest / 15) * 15;
  }, [days]);

  const totalWeeklyMinutes = useMemo(
    () => days.reduce((sum, d) => sum + getDayActiveMinutes(d), 0),
    [days]
  );

  const totalWeeklyActions = useMemo(
    () => days.reduce((sum, d) => sum + (d.submissionsCount || 0), 0),
    [days]
  );

  const activeDaysCount = useMemo(
    () =>
      days.filter(
        (d) => d.hasActivity || getDayActiveMinutes(d) > 0 || (d.submissionsCount || 0) > 0
      ).length,
    [days]
  );

  const todayLocalKey = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  const todayDay = days[days.length - 1];
  const todayMinutes = getDayActiveMinutes(todayDay);
  const todayActions = todayDay?.submissionsCount || 0;
  const hasStudyStreakToday = Boolean(
    (lastActiveDate && lastActiveDate === todayLocalKey) || todayActions > 0
  );
  const isPresentToday = hasStudyStreakToday || todayMinutes > 0;

  return (
    <div className="lightning-border-emerald h-full">
      <div className="lightning-inner p-6 flex flex-col justify-between space-y-4 h-full">
        {/* Clean Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-600" />
            <div>
              <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-900">
                7-Day Practice &amp; Active Time
              </h4>
              <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                {formatMinutesDuration(totalWeeklyMinutes)} this week &bull; {totalWeeklyActions} actions &bull; {activeDaysCount}/7 days active
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono font-bold self-start sm:self-auto">
            <span
              className={`inline-flex items-center gap-1.5 ${hasStudyStreakToday
                  ? 'text-emerald-700'
                  : isPresentToday
                    ? 'text-cyan-700'
                    : 'text-slate-500'
                }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${hasStudyStreakToday
                    ? 'bg-emerald-500 animate-pulse'
                    : isPresentToday
                      ? 'bg-cyan-500 animate-pulse'
                      : 'bg-slate-300'
                  }`}
              />
              {hasStudyStreakToday
                ? `Active ${formatMinutesDuration(todayMinutes)} today • ${streak}d streak`
                : isPresentToday
                  ? `On site ${formatMinutesDuration(todayMinutes)} today`
                  : 'No activity today'}
            </span>
          </div>
        </div>

        {/* Simple Smooth Real-Time Spline Area Graph (100% Dynamic from Real 7-Day Activity) */}
        {(() => {
          const baselineY = 112;
          const topY = 24;
          const pts = days.map((day, idx) => {
            const x = days.length > 1 ? 30 + (idx / (days.length - 1)) * 400 : 230;
            const mins = getDayActiveMinutes(day);
            const actions = day.submissionsCount || 0;
            const isActive = Boolean(day.hasActivity || mins > 0 || actions > 0);
            const ratio = Math.min(1, mins / maxMinutes);
            const y = isActive
              ? Math.round(baselineY - Math.max(0.06, ratio) * (baselineY - topY))
              : baselineY;
            return {
              x: Math.round(x),
              y,
              mins,
              actions,
              isActive,
              isToday: idx === days.length - 1,
              label: mins > 0 ? formatMinutesDuration(mins) : actions > 0 ? '1m' : '0',
              dayName: day.dayName,
              date: day.date
            };
          });

          const buildSmoothSpline = () => {
            if (pts.length === 0) return '';
            let d = `M ${pts[0].x} ${pts[0].y}`;
            for (let i = 1; i < pts.length; i++) {
              const p0 = pts[i - 1];
              const p1 = pts[i];
              const cx = Math.round((p0.x + p1.x) / 2);
              d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
            }
            return d;
          };

          const lineD = buildSmoothSpline();
          const areaD =
            pts.length > 0
              ? `${lineD} L ${pts[pts.length - 1].x} ${baselineY} L ${pts[0].x} ${baselineY} Z`
              : '';

          return (
            <div className="pt-3 pb-1 space-y-2">
              <div className="relative h-36">
                {/* Horizontal Reference Lines */}
                <div className="absolute inset-x-0 top-3 bottom-4 flex flex-col justify-between pointer-events-none">
                  <div className="border-b border-dashed border-slate-200/80 w-full flex justify-end">
                    <span className="text-[9px] font-mono text-slate-400 pr-1 -mt-3">
                      {formatMinutesDuration(maxMinutes)}
                    </span>
                  </div>
                  <div className="border-b border-dashed border-slate-200/80 w-full flex justify-end">
                    <span className="text-[9px] font-mono text-slate-400 pr-1 -mt-3">
                      {formatMinutesDuration(Math.round(maxMinutes / 2))}
                    </span>
                  </div>
                  <div className="border-b border-slate-200 w-full" />
                </div>

                <svg viewBox="0 0 460 124" className="w-full h-36 overflow-visible select-none relative z-10">
                  <defs>
                    <linearGradient id="actSplineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {/* Baseline */}
                  <line x1="20" y1={baselineY} x2="440" y2={baselineY} stroke="#CBD5E1" strokeWidth="1.2" />

                  {/* Smooth Area + Line */}
                  {areaD && <path d={areaD} fill="url(#actSplineGrad)" />}
                  {lineD && (
                    <path
                      d={lineD}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Interactive Day Vertices */}
                  {pts.map((pt, i) => (
                    <g key={`${pt.date}-${i}`} className="group cursor-pointer">
                      <title>
                        {pt.isToday ? 'Today' : pt.dayName} ({pt.date}): {formatMinutesDuration(pt.mins)} active • {pt.actions} {pt.actions === 1 ? 'action' : 'actions'}
                      </title>
                      {pt.isToday && pt.isActive && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={8.5}
                          fill="#10B981"
                          opacity="0.2"
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={pt.isActive ? (pt.isToday ? 5 : 4) : 3}
                        fill={pt.isActive ? (pt.isToday ? '#059669' : '#10B981') : '#CBD5E1'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 9}
                        textAnchor="middle"
                        className={`text-[10px] font-mono font-bold ${pt.isActive
                            ? pt.isToday
                              ? 'fill-emerald-700'
                              : 'fill-slate-700'
                            : 'fill-slate-400'
                          }`}
                      >
                        {pt.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Bottom Day Labels */}
              <div className="flex items-center justify-between text-center px-2 pt-1 border-t border-slate-100">
                {pts.map((pt, idx) => (
                  <div key={`${pt.date}-${idx}`} className="leading-tight">
                    <span
                      className={`text-[11px] font-mono font-bold block ${pt.isToday ? 'text-emerald-700' : 'text-slate-700'
                        }`}
                    >
                      {pt.isToday ? 'Today' : pt.dayName}
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 block">
                      {pt.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* Minimal Footer */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
          <span>
            {hasStudyStreakToday
              ? `Streak secured today (${streak}d)`
              : streak > 0
                ? `${streak}d streak • complete 1 study action today`
                : 'Complete 1 study action today to earn a streak'}
          </span>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 3. COMPLEXITY PROFILE ACROSS SOLVED SUMS (SINGLE REAL-DB CHART)
// =========================================================================
const COMPLEXITY_TIERS = [
  { rank: 1, label: 'O(1)', y: 120 },
  { rank: 2, label: 'O(log N)', y: 96 },
  { rank: 3, label: 'O(N)', y: 72 },
  { rank: 4, label: 'O(N log N)', y: 48 },
  { rank: 5, label: 'O(N²)', y: 24 }
];

const rankComplexityExpr = (expr?: string | null): number => {
  if (!expr) return 3;
  const s = expr.toLowerCase().replace(/\s+/g, '');
  if (s.includes('o(1)')) return 1;
  if (s.includes('o(log')) return 2;
  if (s.includes('o(nlogn)') || s.includes('o(nlog(n))') || s.includes('o(klog')) return 4;
  if (s.includes('o(n^2)') || s.includes('o(n²)') || s.includes('o(n^3)') || s.includes('o(2^n)')) return 5;
  return 3;
};

const mostFrequentExpr = (list: string[], fallback: string): string => {
  if (list.length === 0) return fallback;
  const counts = new Map<string, number>();
  list.forEach((v) => counts.set(v, (counts.get(v) || 0) + 1));
  let best = list[0];
  let bestCount = -1;
  counts.forEach((c, k) => {
    if (c > bestCount) {
      best = k;
      bestCount = c;
    }
  });
  return best;
};

const CodeQualityComplexityGraph: React.FC<{
  codingStats?: StudentDashboardData['codingStats'];
  submissions?: CodingSubmissionRow[];
  problemsCatalog?: PlacementProblem[];
  onOpenLab: () => void;
}> = ({ codingStats, submissions = [], problemsCatalog = [], onOpenLab }) => {
  const stats = codingStats || {
    totalSolved: 0,
    totalAvailable: 60,
    easyCount: 0,
    mediumCount: 0,
    hardCount: 0,
    acceptanceRate: null,
    compilationPassRate: null,
    codeQualityScore: null,
    optimalComplexityRate: null,
    timeComplexityGrade: null,
    spaceComplexityGrade: null
  };

  const problemById = useMemo(
    () => new Map(problemsCatalog.map((p) => [p.id, p])),
    [problemsCatalog]
  );

  // Build real chronological accepted submission history (up to last 10 solved runs)
  const acceptedPoints = useMemo(() => {
    const accepted = submissions
      .filter((s) => s.status === 'accepted')
      .slice()
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      .slice(-10);

    return accepted.map((sub, idx) => {
      const prob = problemById.get(sub.problemId);
      const analyzed =
        !sub.timeComplexity || !sub.spaceComplexity
          ? analyzeCppComplexity(sub.submittedCode || '', prob?.timeComplexity, prob?.spaceComplexity)
          : null;
      const timeComp = sub.timeComplexity || analyzed?.timeComplexity || prob?.timeComplexity || 'O(N)';
      const spaceComp = sub.spaceComplexity || analyzed?.spaceComplexity || prob?.spaceComplexity || 'O(1)';
      const rank = rankComplexityExpr(timeComp);
      const tier = COMPLEXITY_TIERS.find((t) => t.rank === rank) || COMPLEXITY_TIERS[2];
      return {
        index: idx + 1,
        problemId: sub.problemId,
        timeComp,
        spaceComp,
        runtimeMs: sub.executionTimeMs || 0,
        isOptimal: sub.isOptimal,
        rank,
        y: tier.y
      };
    });
  }, [submissions, problemById]);

  const hasBenchmark = acceptedPoints.length > 0 || (stats.totalSolved > 0 && Boolean(stats.timeComplexityGrade));

  // Average & Latest Complexities across all accepted sums done
  const avgTimeRank =
    acceptedPoints.length > 0
      ? Math.round(acceptedPoints.reduce((sum, p) => sum + p.rank, 0) / acceptedPoints.length)
      : rankComplexityExpr(stats.timeComplexityGrade);
  const avgTier = COMPLEXITY_TIERS.find((t) => t.rank === avgTimeRank) || COMPLEXITY_TIERS[2];

  const avgTimeComplexity =
    acceptedPoints.length > 0
      ? mostFrequentExpr(acceptedPoints.map((p) => p.timeComp), avgTier.label)
      : stats.timeComplexityGrade || '—';

  const avgSpaceComplexity =
    acceptedPoints.length > 0
      ? mostFrequentExpr(acceptedPoints.map((p) => p.spaceComp), 'O(1)')
      : stats.spaceComplexityGrade || '—';

  const latestPoint = acceptedPoints[acceptedPoints.length - 1];
  const latestSummary = latestPoint
    ? `Latest: ${latestPoint.problemId} (${latestPoint.timeComp}, ${latestPoint.spaceComp}, ${latestPoint.runtimeMs}ms)`
    : hasBenchmark
      ? `Latest: ${stats.timeComplexityGrade || '—'} time • ${stats.spaceComplexityGrade || '—'} space`
      : 'Solve a challenge in Coding Lab to populate complexity metrics';

  const optimalRate =
    acceptedPoints.length > 0
      ? Math.round((acceptedPoints.filter((p) => p.isOptimal).length / acceptedPoints.length) * 100)
      : typeof stats.optimalComplexityRate === 'number'
        ? stats.optimalComplexityRate
        : null;
  const optimalRateText = optimalRate !== null ? `${optimalRate}%` : '—';

  const plottedPts = useMemo(() => {
    if (acceptedPoints.length === 0) {
      if (!hasBenchmark) return [];
      const rank = rankComplexityExpr(stats.timeComplexityGrade);
      const tier = COMPLEXITY_TIERS.find((t) => t.rank === rank) || COMPLEXITY_TIERS[2];
      return [
        {
          index: 1,
          problemId: 'Latest',
          timeComp: stats.timeComplexityGrade || tier.label,
          spaceComp: stats.spaceComplexityGrade || 'O(1)',
          runtimeMs: 0,
          isOptimal: (stats.optimalComplexityRate ?? 100) >= 80,
          rank,
          y: tier.y,
          x: 245
        }
      ];
    }
    return acceptedPoints.map((pt, i) => ({
      ...pt,
      x:
        acceptedPoints.length === 1
          ? 245
          : Math.round(70 + (i / (acceptedPoints.length - 1)) * 355)
    }));
  }, [acceptedPoints, hasBenchmark, stats.timeComplexityGrade, stats.spaceComplexityGrade, stats.optimalComplexityRate]);

  const pathD = plottedPts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');

  return (
    <div className="lightning-border-cyan h-full">
      <div className="lightning-inner p-6 flex flex-col justify-between space-y-4 h-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-600" />
            <div>
              <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-900">
                Big-O Complexity Across Solved Sums
              </h4>
              <p className="text-[11px] text-slate-500 font-semibold">
                Average &amp; per-submission C++17 asymptotic complexity history
              </p>
            </div>
          </div>

          <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 self-start sm:self-auto">
            {acceptedPoints.length > 0
              ? `${acceptedPoints.length} Accepted Sums`
              : hasBenchmark
                ? '1 Verified Run'
                : 'Awaiting Runs'}
          </span>
        </div>

        {/* Single Clear Complexity History & Average Line Chart */}
        <div className="relative bg-slate-50/70 rounded-2xl p-3 border border-slate-200/90 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono font-bold px-2 pb-1.5 border-b border-slate-200/60 mb-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-emerald-700">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                Each Solved Sum
              </span>
              {hasBenchmark && (
                <span className="flex items-center gap-1.5 text-cyan-700">
                  <span className="w-3 border-t-2 border-dashed border-cyan-600 inline-block" />
                  Avg: {avgTimeComplexity}
                </span>
              )}
            </div>
            <span className="text-slate-400">Lower = Faster &darr;</span>
          </div>

          <svg viewBox="0 0 460 140" className="w-full h-36 overflow-visible select-none">
            {/* Tier Grid Lines */}
            {COMPLEXITY_TIERS.map((tier) => (
              <g key={tier.rank}>
                <line
                  x1="62"
                  y1={tier.y}
                  x2="440"
                  y2={tier.y}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x="56"
                  y={tier.y + 3}
                  textAnchor="end"
                  className="text-[8.5px] font-mono font-bold fill-slate-500"
                >
                  {tier.label}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line x1="62" y1="16" x2="62" y2="128" stroke="#CBD5E1" strokeWidth="1.3" />
            <line x1="62" y1="128" x2="440" y2="128" stroke="#CBD5E1" strokeWidth="1.3" />

            {/* Average Complexity Dashed Benchmark Line */}
            {hasBenchmark && (
              <line
                x1="62"
                y1={avgTier.y}
                x2="440"
                y2={avgTier.y}
                stroke="#0891B2"
                strokeWidth="1.8"
                strokeDasharray="5 3"
              />
            )}

            {/* Polyline Connecting Solved Submissions */}
            {plottedPts.length > 1 && (
              <path
                d={pathD}
                fill="none"
                stroke="#10B981"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Plotted Submission Vertices */}
            {plottedPts.map((pt, idx) => {
              const fill = pt.isOptimal ? '#10B981' : '#F59E0B';
              return (
                <g key={`${pt.problemId}-${idx}`} className="cursor-pointer">
                  <title>
                    {pt.problemId}: {pt.timeComp} Time • {pt.spaceComp} Space • {pt.runtimeMs}ms
                  </title>
                  <circle cx={pt.x} cy={pt.y} r="8" fill={fill} opacity="0.18" />
                  <circle cx={pt.x} cy={pt.y} r="4.5" fill={fill} stroke="#FFFFFF" strokeWidth="2" />
                  <text
                    x={pt.x}
                    y={pt.y - 10}
                    textAnchor="middle"
                    className="text-[8.5px] font-mono font-black fill-slate-800"
                  >
                    {pt.timeComp}
                  </text>
                  <text
                    x={pt.x}
                    y="138"
                    textAnchor="middle"
                    className="text-[8px] font-mono font-bold fill-slate-500"
                  >
                    {pt.problemId}
                  </text>
                </g>
              );
            })}
          </svg>

          {!hasBenchmark && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/75 backdrop-blur-2xs">
              <span className="text-[11px] font-mono font-bold text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-xs">
                Submit a passing C++ solution to chart your complexity
              </span>
            </div>
          )}
        </div>

        {/* 3 Real Complexity Summary Cards (Average Time, Average Space, Optimal %) */}
        <div className="grid grid-cols-3 gap-2.5 text-center font-mono">
          <div className="p-2.5 rounded-xl bg-cyan-50 border border-cyan-200">
            <span className="text-[9px] text-cyan-800 font-bold block uppercase truncate">
              Avg Time Complexity
            </span>
            <span className="text-sm font-black text-cyan-950 block truncate">
              {hasBenchmark ? avgTimeComplexity : '—'}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200">
            <span className="text-[9px] text-indigo-800 font-bold block uppercase truncate">
              Avg Space Complexity
            </span>
            <span className="text-sm font-black text-indigo-950 block truncate">
              {hasBenchmark ? avgSpaceComplexity : '—'}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <span className="text-[9px] text-emerald-800 font-bold block uppercase truncate">
              Optimal Big-O Rate
            </span>
            <span className="text-sm font-black text-emerald-950 block">
              {optimalRateText}
            </span>
          </div>
        </div>

        {/* Footer with Latest Solved Problem Breakdown */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <span className="text-[10px] font-mono text-slate-500 font-semibold truncate">
            {latestSummary}
          </span>
          <button
            onClick={onOpenLab}
            className="text-xs font-mono font-bold text-cyan-700 hover:text-cyan-900 flex items-center gap-1 cursor-pointer flex-shrink-0"
          >
            <span>Benchmark in Coding Lab</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// MAIN DASHBOARD VIEW
// =========================================================================
export const DashboardView: React.FC<DashboardViewProps> = ({
  data,
  onNavigateTab,
  onCompleteOnboarding,
  onDowngradeTopics,
  onResetLevel,
  isOpenChooseLevel,
  onCloseChooseLevel
}) => {
  const [internalChooseLevelModal, setInternalChooseLevelModal] = useState<boolean>(false);
  const showChooseLevelModal = isOpenChooseLevel !== undefined ? (isOpenChooseLevel || internalChooseLevelModal) : internalChooseLevelModal;
  const setShowChooseLevelModal = (val: boolean) => {
    setInternalChooseLevelModal(val);
    if (!val && onCloseChooseLevel) {
      onCloseChooseLevel();
    }
  };
  const safeData = data || ({} as any);

  const userScope = safeData.email || safeData.studentId;
  const completedNotes = useMemo(() => loadCompletedNotes(userScope), [userScope, safeData]);
  const solvedProblemIds = useMemo(() => loadSolvedProblemIds(userScope), [userScope, safeData]);
  const practiceStore = useMemo(() => loadTopicPracticeScoped(userScope), [userScope, safeData]);

  const calibrationLockState = useMemo(
    () =>
      getCalibrationLockState(safeData, {
        completedNotes,
        solvedProblemIds,
        practiceStore
      }),
    [safeData, completedNotes, solvedProblemIds, practiceStore]
  );

  const mapSummary = useMemo(() => {
    return computeAllNodeProgress({
      dashboardData: safeData,
      completedNotes,
      practiceStore,
      solvedProblemIds
    });
  }, [safeData, completedNotes, practiceStore, solvedProblemIds]);

  const chosenLevelMeta = useMemo(
    () =>
      computeProgressedLevel(
        safeData.onboardingProfile?.level,
        mapSummary.summaryCounts.done
      ),
    [safeData.onboardingProfile?.level, mapSummary.summaryCounts.done]
  );

  const [dbSubmissions, setDbSubmissions] = useState<CodingSubmissionRow[]>([]);
  const [problemsCatalog, setProblemsCatalog] = useState<PlacementProblem[]>(PLACEMENT_QUESTION_BANK);

  const totalLoggedActions = (safeData.activityHistory || []).reduce(
    (sum: number, h: any) => sum + (h?.count || 0),
    0
  );

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchAllStudentSubmissions(), fetchPublishedProblems()])
      .then(([subs, catalogRes]) => {
        if (cancelled) return;
        if (Array.isArray(subs)) setDbSubmissions(subs);
        if (catalogRes?.problems?.length > 0) setProblemsCatalog(catalogRes.problems);
      })
      .catch(() => { });
    return () => {
      cancelled = true;
    };
  }, [userScope, safeData.codingStats?.totalSolved, safeData.solvedProblemIds?.length, totalLoggedActions]);

  // Compute authoritative Coding Hub stats directly from Supabase `coding_submissions` + solved catalog
  const liveCodingMetrics = useMemo(() => {
    const base = safeData.codingStats || {
      totalSolved: 0,
      totalAvailable: 60,
      easyCount: 0,
      mediumCount: 0,
      hardCount: 0,
      acceptanceRate: null,
      compilationPassRate: null,
      codeQualityScore: null,
      optimalComplexityRate: null
    };

    const mergedSolvedSet = new Set<string>([
      ...(safeData.solvedProblemIds || []),
      ...(solvedProblemIds || [])
    ]);
    dbSubmissions.forEach((s) => {
      if (s.status === 'accepted' && s.problemId) {
        mergedSolvedSet.add(s.problemId);
      }
    });

    let easyCount = 0;
    let mediumCount = 0;
    let hardCount = 0;
    let totalEasy = 0;
    let totalMedium = 0;
    let totalHard = 0;

    problemsCatalog.forEach((p) => {
      if (p.difficulty === 'Beginner') totalEasy += 1;
      else if (p.difficulty === 'Intermediate') totalMedium += 1;
      else totalHard += 1;

      if (mergedSolvedSet.has(p.id)) {
        if (p.difficulty === 'Beginner') easyCount += 1;
        else if (p.difficulty === 'Intermediate') mediumCount += 1;
        else hardCount += 1;
      }
    });

    const totalSolved = Math.max(mergedSolvedSet.size, base.totalSolved || 0);
    const totalAvailable = problemsCatalog.length || 60;
    const totalSubmissions = dbSubmissions.length;
    const acceptedSubmissions = dbSubmissions.filter((s) => s.status === 'accepted').length;
    const cleanCompiled = dbSubmissions.filter((s) => s.status !== 'compilation_error').length;
    const optimalAccepted = dbSubmissions.filter((s) => s.status === 'accepted' && s.isOptimal).length;

    const acceptanceRate =
      totalSubmissions > 0
        ? Math.round((acceptedSubmissions / totalSubmissions) * 100)
        : base.acceptanceRate;
    const compilationPassRate =
      totalSubmissions > 0
        ? Math.round((cleanCompiled / totalSubmissions) * 100)
        : base.compilationPassRate;
    const optimalComplexityRate =
      acceptedSubmissions > 0
        ? Math.round((optimalAccepted / acceptedSubmissions) * 100)
        : base.optimalComplexityRate;

    const avgRuntimeMs =
      acceptedSubmissions > 0
        ? Math.round(
          dbSubmissions
            .filter((s) => s.status === 'accepted')
            .reduce((acc, s) => acc + (s.executionTimeMs || 0), 0) / acceptedSubmissions
        )
        : null;

    return {
      ...base,
      totalSolved,
      totalAvailable,
      easyCount: mergedSolvedSet.size > 0 ? easyCount : base.easyCount,
      mediumCount: mergedSolvedSet.size > 0 ? mediumCount : base.mediumCount,
      hardCount: mergedSolvedSet.size > 0 ? hardCount : base.hardCount,
      totalEasy: totalEasy || 24,
      totalMedium: totalMedium || 24,
      totalHard: totalHard || 12,
      totalSubmissions,
      acceptedSubmissions,
      avgRuntimeMs,
      acceptanceRate,
      compilationPassRate,
      optimalComplexityRate,
      codeQualityScore: optimalComplexityRate ?? base.codeQualityScore
    };
  }, [safeData.codingStats, safeData.solvedProblemIds, solvedProblemIds, dbSubmissions, problemsCatalog]);

  const codingStats = liveCodingMetrics;

  const skillMapSnapshot = useMemo(
    () =>
      buildSkillMapSnapshot({
        problemsCatalog,
        solvedProblemIds: Array.from(
          new Set([...(safeData.solvedProblemIds || []), ...(solvedProblemIds || [])])
        ),
        completedNotes,
        practiceStore,
        nodeProgress: mapSummary.nodeProgress,
        submissions: dbSubmissions,
        onboardingProfile: safeData.onboardingProfile
      }),
    [problemsCatalog, safeData.solvedProblemIds, solvedProblemIds, completedNotes, practiceStore, mapSummary.nodeProgress, dbSubmissions, safeData.onboardingProfile]
  );

  const recommendation = useMemo(() => {
    const onboarding = safeData.onboardingProfile;
    if (!onboarding) {
      return {
        module: 'Onboarding Calibration',
        topic: 'Choose Your Starting Level (3 Steps)',
        whyRecommended:
          'Select your experience level, studied DSA topics, and topic confidence to unlock your personalized Concept Map path.',
        weaknessAddressed:
          'No initial calibration set yet — your starting skill baseline and topic openings are unconfigured.',
        concreteEvidence:
          'Uncalibrated profile • 0 topics configured • Complete the 3-step calibration to generate your guided path.'
      };
    }

    const recNodeId = mapSummary.recommendedNodeId || 'F01';
    const recNode = mapSummary.nodeProgress[recNodeId];
    const nodeTitle = NODE_TITLES[recNodeId] || recNodeId;
    const modInfo = getNodeModuleInfo(recNodeId);
    const { guidanceSummary } = mapSummary;

    const levelLabel = onboarding.level.charAt(0).toUpperCase() + onboarding.level.slice(1);
    const selectedCount = onboarding.selectedTopics?.length || 0;
    const queueLabel =
      guidanceSummary.nextStepsQueue.length > 0
        ? guidanceSummary.nextStepsQueue.slice(0, 4).join(' → ')
        : recNodeId;

    let weaknessAddressed = '';
    if (recNode?.evalScore !== null && recNode?.evalScore !== undefined && recNode.evalScore < 80) {
      weaknessAddressed = `${recNodeId} (${nodeTitle}) scored ${recNode.evalScore}% on Graded Evaluation — review weak concepts and retake for >= 80% Mastery.`;
    } else if (recNode?.weakConceptNames && recNode.weakConceptNames.length > 0) {
      weaknessAddressed = `Weak concepts detected in ${recNodeId}: ${recNode.weakConceptNames.join(', ')}.`;
    } else if (recNode?.onboardingConfidence === 'needs_revision') {
      weaknessAddressed = `Marked "Needs Revision" in your ${levelLabel} setup for ${modInfo.label}. Focus on fundamentals in ${recNodeId} first.`;
    } else if (
      recNode?.onboardingConfidence === 'solve_basic' ||
      recNode?.onboardingConfidence === 'solve_complex'
    ) {
      weaknessAddressed = `Self-rated "${recNode.onboardingConfidence.replace('_', ' ')}" for ${modInfo.label} — verify with a >= 80% Graded Evaluation on ${recNodeId} to unlock dependent nodes.`;
    } else if (onboarding.isFresher) {
      weaknessAddressed = `Fresher progression gate at ${recNodeId} (${nodeTitle}) — master prerequisites before advancing.`;
    } else {
      weaknessAddressed = `Next unverified node on your ${levelLabel} path: ${recNodeId} (${nodeTitle}).`;
    }

    const nodeStatsParts = [
      recNode ? `Note: ${recNode.noteCompleted ? 'Completed' : 'Pending'}` : null,
      recNode && recNode.practiceTotal > 0
        ? `Practice: ${recNode.practiceAttempts > 0 ? `${recNode.practiceGotIt}/${recNode.practiceTotal} got it` : 'Not attempted'}`
        : null,
      recNode ? `Eval: ${recNode.evalScore !== null ? `${recNode.evalScore}%` : 'Pending'}` : null,
      recNode && recNode.codingSolved > 0 ? `Coding: ${recNode.codingSolved} solved` : null
    ].filter(Boolean);

    const concreteEvidence = `${levelLabel} (${onboarding.isFresher
        ? 'guided from F01'
        : selectedCount > 0
          ? `${selectedCount} topics selected`
          : '0 DSA topics selected'
      }) • ${nodeStatsParts.join(' • ')} • Path Queue: ${queueLabel}`;

    return {
      module: `${modInfo.label} • ${guidanceSummary.trackLabel}`,
      topic: `${recNodeId}: ${nodeTitle}`,
      whyRecommended: guidanceSummary.ruleExplanation,
      weaknessAddressed,
      concreteEvidence
    };
  }, [safeData.onboardingProfile, mapSummary]);

  return (
    <div className="flex-1 py-8 px-6 sm:px-10 max-w-7xl mx-auto w-full space-y-8 animate-in fade-in duration-300 font-sans">

      {/* =====================================================================
          1. HEADER: GREETING & CONTEXT
          ===================================================================== */}
      <div className="border-b border-slate-200/80 pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
              My Dashboard
            </span>
            <span className="text-slate-300">&bull;</span>
            <span className="text-xs font-mono text-slate-500 font-semibold">
              Real-Time Growth &amp; Diagnostic Matrix
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Welcome back, <span className="text-emerald-600">{safeData.name || 'Learner'}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Track your algorithmic progress, verified concept mastery, and daily consistency.
          </p>
        </div>

        {/* Right side aligned with "Welcome back, {name}": Choose Starting Level / Locked Tier Button */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={() => setShowChooseLevelModal(true)}
            className={`px-4 py-2.5 rounded-2xl font-mono font-bold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] border ${calibrationLockState.isLocked
                ? 'bg-slate-900 hover:bg-slate-800 text-white border-slate-700 shadow-slate-900/15'
                : 'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:to-teal-700 text-white border-emerald-400/40 shadow-emerald-500/25'
              }`}
            title={
              calibrationLockState.isLocked
                ? 'Starting path is locked — click to view your selected level & topics'
                : 'Click to select your level, studied topics, and confidence'
            }
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>
              {calibrationLockState.isLocked
                ? `${safeData.levelBadge} • Locked`
                : '✨ Choose Your Level'}
            </span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          2. TOP GAMIFIED 4-KPI METRIC ROW
          ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* KPI 1: PROGRESSED LEVEL & ALGOTOKEN RANK */}
        <div
          title={`Level: ${chosenLevelMeta.label} (${chosenLevelMeta.nextMilestoneLabel}) • Rank ${safeData.level ?? 1} from AlgoTokens`}
          className="lightning-border-cyan"
        >
          <div className="lightning-inner p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-black uppercase text-slate-500">
                LEVEL &amp; RANK
              </span>
              <Award className="w-4 h-4 text-cyan-600" />
            </div>
            <div className="flex items-baseline justify-between gap-1.5">
              <span className="text-2xl font-black font-mono text-slate-950 truncate">
                {chosenLevelMeta.label}
              </span>
              <span
                className={`text-[9px] font-mono font-black px-1.5 py-0.5 rounded border shrink-0 ${chosenLevelMeta.badgeClass}`}
              >
                Rank {safeData.level ?? 1}
              </span>
            </div>
            {/* AlgoTokens Rank Progress Bar */}
            <div className="space-y-1">
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-500 rounded-full transition-all"
                  style={{ width: `${Math.min(100, ((safeData.xp ?? 0) / (safeData.xpToNextLevel || 100)) * 100)}%` }}
                />
              </div>
              <span className="text-[9px] font-mono text-slate-500 block truncate">
                {safeData.xp ?? 0}/{safeData.xpToNextLevel || 100} Tokens to Rank {(safeData.level ?? 1) + 1} &bull; {chosenLevelMeta.nextMilestoneLabel}
              </span>
            </div>
          </div>
        </div>

        {/* KPI 3: STUDY STREAK (REAL STUDY ACTIONS ONLY) */}
        <div
          title="Counts 1+ completed Note, Practice Drill, Coding submission, or Evaluation per day (not passive visits)"
          className="lightning-border-emerald"
        >
          <div className="lightning-inner p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-black uppercase text-slate-500">
                STUDY STREAK
              </span>
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            </div>
            <div className="text-3xl font-black font-mono text-slate-950">
              {safeData.streakDays ?? 0}d
            </div>
            <div className="text-[10px] font-mono text-slate-600 font-semibold truncate">
              Best: {safeData.bestStreak ?? 0}d &bull; {safeData.activeDays ?? 0} study days
            </div>
          </div>
        </div>

        {/* KPI 3: ALGOTOKENS (SINGLE CURRENCY DRIVING RANK) */}
        <div
          title="Earned from Notes (+15), Practice (+10), Coding Solves (+40), and Graded Evals (+50) — levels up your Rank"
          className="lightning-border-rainbow"
        >
          <div className="lightning-inner p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-black uppercase text-slate-500">
                ALGOTOKENS
              </span>
              <Coins className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-3xl font-black font-mono text-slate-950">
              {safeData.coins ?? 20}
            </div>
            <div className="text-[10px] font-mono text-amber-800 font-semibold truncate">
              Powers Rank Progression &bull; Rank {safeData.level ?? 1}
            </div>
          </div>
        </div>

        {/* KPI 4: VERIFIED MASTERY (CONCEPT GRAPH NODES VERIFIED >= 80%, NON-CLICKABLE) */}
        <div
          title="Concept Map nodes verified with Graded Evaluations (>= 80%)"
          className="lightning-border-emerald"
        >
          <div className="lightning-inner p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-black uppercase text-slate-500">
                VERIFIED MASTERY
              </span>
              <Trophy className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-slate-950">
                {mapSummary.summaryCounts.done}
              </span>
              <span className="text-xs font-mono font-bold text-slate-500">
                / {mapSummary.summaryCounts.totalNodes} Nodes
              </span>
              <span className="text-[9px] font-mono font-black px-1.5 py-0.5 rounded border text-cyan-800 bg-cyan-50 border-cyan-200 ml-auto">
                {mapSummary.summaryCounts.openCount} Open
              </span>
            </div>
            <div className="text-[10px] font-mono text-emerald-800 font-semibold truncate">
              Eval &ge; 80% verified &bull; Next: {mapSummary.recommendedNodeId}
            </div>
          </div>
        </div>

      </div>

      {/* =====================================================================
          3. CODING PRACTICE PERFORMANCE HUB & SKILL RADAR CHART
          ===================================================================== */}
      <div className="grid lg:grid-cols-2 gap-6 items-stretch">

        {/* LEFT: CODING PERFORMANCE & DONUT BREAKDOWN (FULL BOX FIT & ANIMATED LIGHTNING) */}
        <div className="lightning-border-cyan h-full">
          <div className="lightning-inner p-6 flex flex-col justify-between h-full space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-600" />
                <div>
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-slate-900">
                    Coding Practice Performance Hub
                  </h3>
                  <p className="text-[11px] text-slate-500 font-semibold">
                    Real algorithmic benchmarks &amp; execution metrics
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold">
                <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200">
                  C++17 Verified
                </span>
              </div>
            </div>

            {/* Donut Ring & Difficulty Spectrum Box */}
            <div className="grid sm:grid-cols-2 gap-4 items-center bg-slate-50/70 p-4 rounded-2xl border border-slate-200/80">
              {/* Circular Donut Ring for Solved Problems */}
              <div className="flex items-center gap-3.5 justify-center sm:justify-start">
                <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="10"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="10"
                      strokeDasharray={`${(codingStats.totalSolved / (codingStats.totalAvailable || 60)) * 251.2} 251.2`}
                      strokeLinecap="round"
                      className="transition-all duration-700"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-xl font-black font-mono text-slate-950">
                      {codingStats.totalSolved}
                    </span>
                    <span className="text-[8px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                      SOLVED
                    </span>
                  </div>
                </div>

                <div className="space-y-0.5 text-xs font-mono">
                  <span className="text-slate-500 font-bold block text-[10px]">Total Available</span>
                  <span className="text-slate-900 font-black text-xs block">{codingStats.totalAvailable} Challenges</span>
                  <span className="text-[10px] text-emerald-700 font-bold block">
                    {codingStats.totalSolved > 0
                      ? `${Math.round((codingStats.totalSolved / (codingStats.totalAvailable || 60)) * 100)}% Completed`
                      : '0% Completed'}
                  </span>
                </div>
              </div>

              {/* Easy, Medium, Hard Progress Bars */}
              <div className="space-y-2 text-xs font-mono">
                <div>
                  <div className="flex items-center justify-between text-[10px] mb-0.5">
                    <span className="text-emerald-700 font-bold">Easy</span>
                    <span className="font-black text-slate-800">{codingStats.easyCount} / {codingStats.totalEasy}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(100, (codingStats.easyCount / (codingStats.totalEasy || 24)) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[10px] mb-0.5">
                    <span className="text-amber-700 font-bold">Medium</span>
                    <span className="font-black text-slate-800">{codingStats.mediumCount} / {codingStats.totalMedium}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(100, (codingStats.mediumCount / (codingStats.totalMedium || 24)) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[10px] mb-0.5">
                    <span className="text-rose-700 font-bold">Hard</span>
                    <span className="font-black text-slate-800">{codingStats.hardCount} / {codingStats.totalHard}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-rose-500 rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(100, (codingStats.hardCount / (codingStats.totalHard || 12)) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Real Coding Execution Metric Cards (Zero Redundancy with Verified Mastery KPI) */}
            <div className="grid grid-cols-2 gap-2.5 font-mono">
              <div className="p-3 rounded-2xl bg-cyan-50/60 border border-cyan-200 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase text-cyan-800 font-bold block">
                    Acceptance Rate
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold block truncate">
                    {codingStats.totalSubmissions > 0
                      ? `${codingStats.acceptedSubmissions} of ${codingStats.totalSubmissions} accepted`
                      : codingStats.acceptanceRate !== null
                        ? 'Successful test runs'
                        : 'No submissions yet'}
                  </span>
                </div>
                <span className="text-xl font-black text-cyan-900">
                  {codingStats.acceptanceRate !== null ? `${codingStats.acceptanceRate}%` : '—'}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase text-emerald-800 font-bold block">
                    Compilation Rate
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold block truncate">
                    {codingStats.compilationPassRate !== null ? 'Clean C++17 builds' : 'No submissions yet'}
                  </span>
                </div>
                <span className="text-xl font-black text-emerald-900">
                  {codingStats.compilationPassRate !== null ? `${codingStats.compilationPassRate}%` : '—'}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50/90 border border-slate-200 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase text-slate-700 font-bold block">
                    Total Submissions
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold block truncate">
                    {codingStats.avgRuntimeMs !== null
                      ? `Avg ${codingStats.avgRuntimeMs} ms runtime`
                      : codingStats.totalSubmissions > 0
                        ? 'Evaluated runs logged'
                        : 'Run & submit in Lab'}
                  </span>
                </div>
                <span className="text-xl font-black text-slate-900">
                  {codingStats.totalSubmissions}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-indigo-50/60 border border-indigo-200 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase text-indigo-800 font-bold block">
                    Optimal Big-O Rate
                  </span>
                  <span className="text-[10px] text-indigo-700 font-semibold block truncate">
                    {codingStats.optimalComplexityRate !== null ? 'Complexity verified' : 'Pending accepted run'}
                  </span>
                </div>
                <span className="text-xl font-black text-indigo-900">
                  {codingStats.optimalComplexityRate !== null ? `${codingStats.optimalComplexityRate}%` : '—'}
                </span>
              </div>
            </div>

            {/* Action Footer & Environment Badges */}
            <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                onClick={() => onNavigateTab('coding-lab')}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs flex items-center gap-2 transition-all shadow-xs cursor-pointer self-start sm:self-auto"
              >
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>Practice in C++ Coding Lab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-[10px] font-mono text-slate-500 font-semibold">
                Evaluated on C++17 Online Judge
              </span>
            </div>

          </div>
        </div>

        {/* RIGHT: 3D SPIDER-WEB SKILL & PATTERN MAP + SKILL CIRCLES */}
        <div className="lightning-border-emerald h-full">
          <div className="lightning-inner p-6 flex flex-col justify-between h-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-emerald-600" />
                <div>
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-slate-900">
                    DSA Skill &amp; Pattern Map
                  </h3>
                  <p className="text-[10px] text-slate-500 font-semibold">
                    Live proficiency across Structures, Patterns &amp; Coding Roles
                  </p>
                </div>
              </div>
              <button
                onClick={() => onNavigateTab('concept-maps')}
                className="text-xs font-mono font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer flex-shrink-0"
              >
                <span>Concept Map</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <SkillPatternMapPanel snapshot={skillMapSnapshot} />
          </div>
        </div>

      </div>

      {/* =====================================================================
          4. PERFORMANCE MATRIX ROW: 
             LEFT: 7-Day Activity & Consistency Bar Chart (Sleek, Compact, Animated)
             RIGHT: Code Quality & Asymptotic Big-O Performance Graph (Interactive SVG)
          ===================================================================== */}
      <div className="grid lg:grid-cols-2 gap-6 items-stretch">
        <ActiveDaysBarGraph
          weeklyActivity={safeData.weeklyActivity}
          streak={safeData.streakDays}
          lastActiveDate={safeData.lastActiveDate}
        />
        <CodeQualityComplexityGraph
          codingStats={codingStats}
          submissions={dbSubmissions}
          problemsCatalog={problemsCatalog}
          onOpenLab={() => onNavigateTab('coding-lab')}
        />
      </div>

      {/* =====================================================================
          5. EVIDENCE-BASED ADAPTIVE RECOMMENDATION (LIVE ONBOARDING & GRAPH PATH)
          ===================================================================== */}
      <div className="lightning-border-rainbow">
        <div className="lightning-inner-lg p-7 sm:p-9 space-y-6 relative overflow-hidden bg-gradient-to-br from-emerald-50/60 via-teal-50/40 to-white">

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300 text-xs font-mono font-black uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 text-emerald-700 fill-emerald-600 animate-bounce" />
                <span>DOUBTTRACE ADAPTIVE RECOMMENDATION &bull; {recommendation.module}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                Recommended Next Step: <span className="text-emerald-700">{recommendation.topic}</span>
              </h2>

              <p className="text-sm text-slate-800 leading-relaxed max-w-3xl font-semibold">
                <strong className="text-emerald-900 font-extrabold">Why this is recommended: </strong>
                {recommendation.whyRecommended}
              </p>
            </div>

            <button
              onClick={() => {
                if (!safeData.onboardingProfile) {
                  setShowChooseLevelModal(true);
                } else {
                  onNavigateTab('concept-maps');
                }
              }}
              className="neon-btn-primary px-7 py-3.5 rounded-2xl text-sm font-extrabold flex items-center gap-3 shadow-lg hover:scale-105 transition-all flex-shrink-0 self-start lg:self-auto cursor-pointer"
            >
              <span>{safeData.onboardingProfile ? 'Open Concept Map Path' : 'Choose Starting Level'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4 pt-2">
            <div className="bg-rose-50/70 p-5 rounded-2xl border-2 border-rose-400 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-xs font-black text-rose-900 uppercase font-mono">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Focus &amp; Verification Target</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-900 font-semibold leading-relaxed">
                {recommendation.weaknessAddressed}
              </p>
            </div>

            <div className="bg-blue-50/70 p-5 rounded-2xl border-2 border-blue-400 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-xs font-black text-blue-900 uppercase font-mono">
                <Code2 className="w-4 h-4 text-blue-600" />
                <span>Current Evidence &amp; Path Queue</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-900 font-semibold leading-relaxed">
                {recommendation.concreteEvidence}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* =====================================================================
          3-STEP SMART ONBOARDING MODAL (LEVEL -> TOPICS -> CONFIDENCE)
          ===================================================================== */}
      <OnboardingLevelModal
        isOpen={showChooseLevelModal}
        existingProfile={safeData.onboardingProfile}
        hasExistingCalibration={Boolean(safeData.onboardingProfile || safeData.diagnosticCompleted)}
        calibrationLockState={calibrationLockState}
        onClose={() => setShowChooseLevelModal(false)}
        onComplete={(input) => {
          if (onCompleteOnboarding) {
            onCompleteOnboarding(input);
          } else {
            onNavigateTab('concept-maps');
          }
        }}
        onDowngradeTopics={onDowngradeTopics}
        onResetLevel={onResetLevel}
      />

    </div>
  );
};
