import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Code2,
  Compass,
  FileCheck2,
  GitBranch,
  Lock,
  Maximize2,
  RotateCcw,
  Route,
  Search,
  Sparkles,
  Target,
  Terminal,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import {
  buildConceptGraphData,
  computeAllNodeProgress,
  getNodeModuleInfo,
  getNodeRelationships,
  LEVEL_RELATIONSHIPS,
  LINK_LABELS,
  MapStatus,
  NEXT_ROADMAP_EDGES,
  NEXT_ROADMAP_NODES,
  NODE_RELATIONS,
  NODE_TITLES,
  PREREQ_EDGES,
  RelationshipType
} from '../data/conceptMapGraph';
import { PLACEMENT_QUESTION_BANK } from '../data/placementQuestionBank';
import { NavigationTab, StudentDashboardData } from '../types';
import { getCalibrationLockState } from '../services/learnerEngine';
import {
  loadCompletedNotes,
  loadSolvedProblemIds,
  loadTopicPracticeScoped
} from '../services/userStorage';

export interface ConceptMapsViewProps {
  dashboardData?: StudentDashboardData | null;
  onNavigateToNote: (noteId: string, conceptId?: string) => void;
  onStartEvaluation: (topicId: string, mode?: 'practice' | 'evaluation') => void;
  onNavigateTab: (tab: NavigationTab) => void;
  onOpenProblem?: (problemId: string) => void;
  onOpenLevelModal?: () => void;
}

const STATUS_META: Record<
  MapStatus,
  {
    label: string;
    color: string;
    badgeBg: string;
    edgeStroke: string;
  }
> = {
  done: {
    label: 'Mastered',
    color: '#14a37a',
    badgeBg: 'rgba(20, 163, 122, 0.14)',
    edgeStroke: '#14a37a'
  },
  act: {
    label: 'In progress',
    color: '#2f9bdc',
    badgeBg: 'rgba(47, 155, 220, 0.14)',
    edgeStroke: '#2f9bdc'
  },
  weak: {
    label: 'Needs work',
    color: '#e5484d',
    badgeBg: 'rgba(229, 72, 77, 0.14)',
    edgeStroke: '#e5484d'
  },
  lock: {
    label: 'Not started',
    color: '#94a3b8',
    badgeBg: 'rgba(148, 163, 184, 0.15)',
    edgeStroke: '#b4bcc8'
  }
};

// Card geometry matched to existing F05 card size; alignment matches Improve-Level-Map Figma layout
const CARD_W = 216;
const CARD_H = 114;
const PAD_X = 28;
const PAD_RIGHT = 84;

interface NodePosition {
  x: number;
  y: number;
  ci: number;
  ri: number;
  subHeader?: string;
}

const FIGMA_NODE_LAYOUT: Record<
  string,
  { fx: number; fy: number; ci: number; ri: number; subHeader?: string }
> = {
  F01: { fx: 80, fy: 130, ci: 0, ri: 0 },
  F02: { fx: 80, fy: 330, ci: 0, ri: 1 },
  F03: { fx: 80, fy: 530, ci: 0, ri: 2 },
  F04: { fx: 80, fy: 730, ci: 0, ri: 3 },
  F06: { fx: 300, fy: 230, ci: 1, ri: 0 },
  F07: { fx: 300, fy: 530, ci: 1, ri: 1 },
  F05: { fx: 300, fy: 830, ci: 1, ri: 2 },
  A01: { fx: 540, fy: 130, ci: 2, ri: 0 },
  A02: { fx: 540, fy: 330, ci: 2, ri: 1 },
  A03: { fx: 540, fy: 530, ci: 2, ri: 2 },
  A04: { fx: 540, fy: 730, ci: 2, ri: 3 },
  STR: { fx: 760, fy: 280, ci: 3, ri: 0 },
  A06: { fx: 760, fy: 580, ci: 3, ri: 1 },
  A05: { fx: 760, fy: 830, ci: 3, ri: 2 },
  LL01: { fx: 980, fy: 130, ci: 4, ri: 0 },
  LL02: { fx: 980, fy: 330, ci: 4, ri: 1 },
  LL03: { fx: 980, fy: 530, ci: 4, ri: 2 },
  LL04: { fx: 980, fy: 730, ci: 4, ri: 3 },
  ST01: { fx: 1220, fy: 130, ci: 5, ri: 0 },
  ST02: { fx: 1220, fy: 330, ci: 5, ri: 1 },
  ST03: { fx: 1220, fy: 530, ci: 5, ri: 2 },
  LL05: { fx: 1200, fy: 830, ci: 5, ri: 3, subHeader: 'Linked Lists Capstone' },
  ST06: { fx: 1440, fy: 130, ci: 6, ri: 0 },
  ST05: { fx: 1440, fy: 430, ci: 6, ri: 1 },
  ST04: { fx: 1440, fy: 730, ci: 6, ri: 2 },
  Q01: { fx: 1660, fy: 130, ci: 7, ri: 0 },
  Q02: { fx: 1660, fy: 330, ci: 7, ri: 1 },
  Q03: { fx: 1660, fy: 530, ci: 7, ri: 2 },
  Q04: { fx: 1660, fy: 730, ci: 7, ri: 3 },
  Q06: { fx: 1880, fy: 580, ci: 8, ri: 0 },
  Q05: { fx: 1880, fy: 830, ci: 8, ri: 1 },
  HP01: { fx: 2100, fy: 130, ci: 9, ri: 0 },
  TR01: { fx: 2100, fy: 380, ci: 9, ri: 1 },
  GR01: { fx: 2100, fy: 630, ci: 9, ri: 2 },
  DP01: { fx: 2100, fy: 880, ci: 9, ri: 3 }
};

const FIGMA_COLUMN_HEADERS: { title: string; fx: number }[] = [
  { title: 'Foundation', fx: 80 },
  { title: 'Memory & Functions', fx: 300 },
  { title: 'Arrays', fx: 540 },
  { title: 'Strings & Array Mastery', fx: 760 },
  { title: 'Linked Lists', fx: 980 },
  { title: 'Stacks', fx: 1220 },
  { title: 'Stack Mastery', fx: 1440 },
  { title: 'Queues', fx: 1660 },
  { title: 'Queue Mastery', fx: 1880 },
  { title: 'After Queues • Next DSA', fx: 2100 }
];

const scaleFigmaX = (fx: number): number => PAD_X + Math.round((fx - 80) * 1.28);
const scaleFigmaY = (fy: number): number => fy - 62;

const computeLayout = () => {
  const positions: Record<string, NodePosition> = {};
  const headers: { title: string; x: number; y: number }[] = FIGMA_COLUMN_HEADERS.map((col) => ({
    title: col.title,
    x: scaleFigmaX(col.fx),
    y: 16
  }));
  let width = 0;
  let height = 0;

  Object.entries(FIGMA_NODE_LAYOUT).forEach(([id, coords]) => {
    const x = scaleFigmaX(coords.fx);
    const y = scaleFigmaY(coords.fy);
    positions[id] = {
      x,
      y,
      ci: coords.ci,
      ri: coords.ri,
      subHeader: coords.subHeader
    };
    if (coords.subHeader) {
      headers.push({ title: coords.subHeader, x, y: y - 24 });
    }
    width = Math.max(width, x + CARD_W + PAD_RIGHT);
    height = Math.max(height, y + CARD_H + 36);
  });

  return { positions, headers, width, height };
};

const buildEdgePath = (
  aId: string,
  bId: string,
  pos: Record<string, NodePosition>
): string => {
  const A = pos[aId];
  const B = pos[bId];
  if (!A || !B) return '';

  const allNodes = Object.entries(pos);

  // Vertical or curved edges inside the same column (supports both downward & upward paths)
  if (A.ci === B.ci) {
    const minY = Math.min(A.y, B.y);
    const maxY = Math.max(A.y, B.y);
    const hasCardBetween = allNodes.some(
      ([nid, np]) => nid !== aId && nid !== bId && np.ci === A.ci && np.y > minY && np.y < maxY
    );

    if (!hasCardBetween) {
      const cx = A.x + CARD_W / 2;
      return B.y > A.y
        ? `M${cx},${A.y + CARD_H} L${cx},${B.y}`
        : `M${cx},${A.y} L${cx},${B.y + CARD_H}`;
    }

    const rx = A.x + CARD_W;
    const y1 = A.y + CARD_H / 2;
    const y2 = B.y + CARD_H / 2;
    return `M${rx},${y1} C${rx + 48},${y1} ${rx + 48},${y2} ${rx},${y2}`;
  }

  const leftToRight = B.x >= A.x;
  const x1 = leftToRight ? A.x + CARD_W : A.x;
  const y1 = A.y + CARD_H / 2;
  const x2 = leftToRight ? B.x : B.x + CARD_W;
  const y2 = B.y + CARD_H / 2;
  const avgY = (y1 + y2) / 2;
  const minX = Math.min(A.x, B.x);
  const maxX = Math.max(A.x, B.x);

  // Gently arch multi-column skip edges if an intermediate card sits directly in the horizontal band
  const hasHorizontalBlocker = allNodes.some(
    ([nid, np]) =>
      nid !== aId &&
      nid !== bId &&
      np.x > minX &&
      np.x < maxX &&
      Math.abs(np.y + CARD_H / 2 - avgY) < CARD_H * 0.72
  );

  if (hasHorizontalBlocker) {
    const midX = (x1 + x2) / 2;
    const archOffset = avgY < 200 ? -74 : 74;
    return `M${x1},${y1} Q${midX},${avgY + archOffset} ${x2},${y2}`;
  }

  const d = Math.max(40, Math.abs(x2 - x1) * 0.5);
  const c1x = leftToRight ? x1 + d : x1 - d;
  const c2x = leftToRight ? x2 - d : x2 + d;
  return `M${x1},${y1} C${c1x},${y1} ${c2x},${y2} ${x2},${y2}`;
};

// Clean primary module spines shown faintly in Guided Routes mode so distant cross-cables never clutter
const CORE_BACKBONE_EDGES = new Set<string>([
  'F01>F02', 'F02>F03', 'F03>F04', 'F04>F05', 'F01>F06', 'F06>F07',
  'F04>A01', 'A01>A02', 'A02>A03', 'A02>A04', 'A03>A05', 'A04>A05', 'A04>A06', 'A05>A06', 'A05>STR',
  'F06>LL01', 'F07>LL01', 'LL01>LL02', 'LL02>LL03', 'LL02>LL04', 'LL03>LL05', 'LL04>LL05',
  'F05>ST01', 'ST01>ST02', 'ST01>ST03', 'ST02>ST04', 'ST03>ST04', 'ST01>ST05', 'ST04>ST06', 'ST05>ST06',
  'F05>Q01', 'Q01>Q02', 'Q01>Q03', 'Q02>Q04', 'Q03>Q04', 'Q01>Q05', 'Q04>Q06', 'Q05>Q06'
]);

export const ConceptMapsView: React.FC<ConceptMapsViewProps> = ({
  dashboardData,
  onNavigateToNote,
  onStartEvaluation,
  onNavigateTab,
  onOpenProblem,
  onOpenLevelModal
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLElement | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [activeModuleFilter, setActiveModuleFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | MapStatus>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showMyPathOnly, setShowMyPathOnly] = useState<boolean>(false);
  const [routeDisplayMode, setRouteDisplayMode] = useState<'guided' | 'all'>('guided');

  // Read live persisted per-user progress from scoped storage alongside dashboardData
  const userScope = dashboardData?.email || dashboardData?.studentId;
  const [completedNotes, setCompletedNotes] = useState<Record<string, boolean>>({});
  const [solvedProblemIds, setSolvedProblemIds] = useState<string[]>([]);
  const [practiceStore, setPracticeStore] = useState(() => loadTopicPracticeScoped(userScope));

  useEffect(() => {
    setCompletedNotes(loadCompletedNotes(userScope));
    setSolvedProblemIds(loadSolvedProblemIds(userScope));
    setPracticeStore(loadTopicPracticeScoped(userScope));
  }, [dashboardData, userScope]);

  const calibrationLockState = useMemo(
    () =>
      getCalibrationLockState(dashboardData, {
        completedNotes,
        solvedProblemIds,
        practiceStore
      }),
    [dashboardData, completedNotes, solvedProblemIds, practiceStore]
  );

  const graph = useMemo(() => buildConceptGraphData(), []);
  const layout = useMemo(() => computeLayout(), []);

  // Auto-fit full map into the available viewport on initial load
  const fitMapToViewport = () => {
    const sc = scrollRef.current;
    if (!sc) return;
    const availW = sc.clientWidth - 16;
    const availH = sc.clientHeight - 16;
    if (availW <= 0 || availH <= 0) return;
    const fitScale = Math.min(availW / layout.width, availH / layout.height, 1);
    setZoom(Number(Math.max(0.36, fitScale).toFixed(2)));
  };

  useEffect(() => {
    fitMapToViewport();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedNodeId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [layout.width, layout.height]);

  const progressSnapshot = useMemo(
    () =>
      computeAllNodeProgress({
        dashboardData,
        completedNotes,
        practiceStore,
        solvedProblemIds
      }),
    [dashboardData, completedNotes, practiceStore, solvedProblemIds]
  );

  const {
    nodeProgress,
    nextReadinessById,
    recommendedNodeId,
    recommendedReason,
    guidanceSummary,
    summaryCounts
  } = progressSnapshot;

  const focusAndScrollToNode = (nodeId: string) => {
    const isNextPhase = NEXT_ROADMAP_NODES.some((n) => n.id === nodeId);
    if (!isNextPhase) {
      setSelectedNodeId(nodeId);
    } else {
      setSelectedNodeId(null);
    }
    const p = layout.positions[nodeId];
    const sc = scrollRef.current;
    if (p && sc) {
      const targetLeft = Math.max(0, p.x * zoom - sc.clientWidth / 2 + (CARD_W * zoom) / 2);
      const targetTop = Math.max(0, p.y * zoom - sc.clientHeight / 2 + (CARD_H * zoom) / 2);
      sc.scrollTo({ left: targetLeft, top: targetTop, behavior: 'smooth' });
    }
  };

  // Focus neighborhood when a card, hover, search, module, status filter, or My Path mode is active
  const activeFocusId = selectedNodeId || hoveredNodeId;
  const neighborhoodSet = useMemo(() => {
    if (activeFocusId) {
      const neighbors = new Set<string>([
        activeFocusId,
        ...(graph.prerequisitesByNode[activeFocusId] || []),
        ...(graph.unlocksByNode[activeFocusId] || []),
        ...(NODE_RELATIONS[activeFocusId] || []).map((rel) => rel.targetId)
      ]);
      NEXT_ROADMAP_EDGES.forEach(([a, b]) => {
        if (a === activeFocusId) neighbors.add(b);
        if (b === activeFocusId) neighbors.add(a);
      });
      return neighbors;
    }
    const q = searchQuery.trim().toLowerCase();
    if (activeModuleFilter !== 'ALL' || statusFilter !== 'ALL' || q.length > 0) {
      const matching = new Set<string>();
      Object.keys(NODE_TITLES).forEach((id) => {
        const modMatch =
          activeModuleFilter === 'ALL' ||
          (activeModuleFilter === 'STR' && id === 'STR') ||
          (activeModuleFilter === 'F' && id.startsWith('F')) ||
          (activeModuleFilter === 'A' && id.startsWith('A')) ||
          (activeModuleFilter === 'LL' && id.startsWith('LL')) ||
          (activeModuleFilter === 'ST' && id.startsWith('ST')) ||
          (activeModuleFilter === 'Q' && id.startsWith('Q'));

        const stMatch =
          statusFilter === 'ALL' || nodeProgress[id]?.status === statusFilter;

        const searchMatch =
          !q ||
          id.toLowerCase().includes(q) ||
          NODE_TITLES[id].toLowerCase().includes(q) ||
          (graph.conceptsByNote[id] || []).some(
            (c) =>
              c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
          );

        if (modMatch && stMatch && searchMatch && (!showMyPathOnly || guidanceSummary.pathFocusNodeIds.includes(id))) {
          matching.add(id);
        }
      });
      if (statusFilter === 'ALL' && !showMyPathOnly) {
        NEXT_ROADMAP_NODES.forEach((n) => {
          const nextModMatch =
            activeModuleFilter === 'ALL' || activeModuleFilter === 'NEXT';
          const nextSearchMatch =
            !q ||
            n.id.toLowerCase().includes(q) ||
            n.title.toLowerCase().includes(q) ||
            n.nextConceptTopics.some((t) => t.toLowerCase().includes(q));
          if (nextModMatch && nextSearchMatch) matching.add(n.id);
        });
      }
      return matching;
    }
    if (showMyPathOnly) {
      return new Set<string>(guidanceSummary.pathFocusNodeIds);
    }
    return null;
  }, [
    activeFocusId,
    activeModuleFilter,
    statusFilter,
    searchQuery,
    showMyPathOnly,
    guidanceSummary.pathFocusNodeIds,
    nodeProgress,
    graph
  ]);

  const focusDirectionMaps = useMemo(() => {
    const incoming: Record<string, RelationshipType> = {};
    const outgoing: Record<string, RelationshipType> = {};
    const associations = new Set<string>();
    if (!activeFocusId) return { incoming, outgoing, associations };
    const rels = getNodeRelationships(activeFocusId);
    rels.backward.forEach((r) => {
      incoming[r.from] = r.type;
    });
    rels.forward.forEach((r) => {
      outgoing[r.to] = r.type;
    });
    rels.associations.forEach((r) => {
      const other = r.from === activeFocusId ? r.to : r.from;
      associations.add(other);
    });
    return { incoming, outgoing, associations };
  }, [activeFocusId]);

  const relationshipByPair = useMemo(() => {
    const rec: Record<string, (typeof LEVEL_RELATIONSHIPS)[number]> = {};
    LEVEL_RELATIONSHIPS.forEach((r) => {
      rec[`${r.from}>${r.to}`] = r;
    });
    return rec;
  }, []);

  const problemsById = useMemo(() => {
    const rec: Record<string, (typeof PLACEMENT_QUESTION_BANK)[number]> = {};
    PLACEMENT_QUESTION_BANK.forEach((p) => {
      rec[p.id] = p;
    });
    return rec;
  }, []);

  const selectedProgress = selectedNodeId ? nodeProgress[selectedNodeId] : null;
  const selectedModuleInfo = selectedNodeId ? getNodeModuleInfo(selectedNodeId) : null;
  const selectedConcepts = selectedNodeId ? graph.conceptsByNote[selectedNodeId] || [] : [];

  const renderStatusIcon = (status: MapStatus) => {
    if (status === 'done') return <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />;
    if (status === 'act') return <RotateCcw className="w-3.5 h-3.5 text-cyan-600 shrink-0" />;
    if (status === 'weak') return <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />;
    return <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] shrink-0 w-full bg-[#F8FAFC] text-slate-900 font-sans py-6 px-4 sm:px-8 space-y-5 flex flex-col">
      {/* Header: Original Clean Title & Status Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/90">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
              Concept Maps
            </span>
            <span className="text-slate-300">&bull;</span>
            <span className="text-xs font-mono text-slate-500 font-bold">
              Interactive Curriculum Graph
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mt-1">
            Curriculum Dependency Tree &amp; Prerequisite Graph
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
            Visual roadmap tracking your live notes, evaluations &amp; coding progress — click any card to inspect concepts and jump directly.
          </p>
        </div>

        {/* Status Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold self-start sm:self-auto bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-2xl">
          <span className="flex items-center gap-1.5 text-emerald-700">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Mastered</span>
          </span>
          <span className="flex items-center gap-1.5 text-cyan-700">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
            <span>In Progress</span>
          </span>
          <span className="flex items-center gap-1.5 text-rose-700">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span>Needs Work</span>
          </span>
          <span className="flex items-center gap-1.5 text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span>Not Started</span>
          </span>
          <span className="flex items-center gap-1.5 text-indigo-600">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <span>Next Phase</span>
          </span>
        </div>
      </div>

      {/* Toolbar: Search, Filters, Zoom & Recommended Step */}
      <div className="bg-white p-3.5 rounded-2xl border-2 border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedNodeId(null);
              }}
              placeholder="Search concepts..."
              className="w-full pl-9 pr-7 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            value={activeModuleFilter}
            onChange={(e) => {
              setActiveModuleFilter(e.target.value);
              setSelectedNodeId(null);
            }}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="ALL">All Modules ({summaryCounts.totalNodes} + Next)</option>
            <option value="F">Foundation (F01–F07)</option>
            <option value="A">Arrays (A01–A06)</option>
            <option value="STR">Strings Coding (12 Qs)</option>
            <option value="LL">Linked Lists (LL01–LL05)</option>
            <option value="ST">Stack (ST01–ST06)</option>
            <option value="Q">Queue (Q01–Q06)</option>
            <option value="NEXT">After Queues (Trees, Heaps, Graphs, DP)</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'ALL' | MapStatus);
              setSelectedNodeId(null);
            }}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="done">Mastered ({summaryCounts.done})</option>
            <option value="act">In Progress ({summaryCounts.act})</option>
            <option value="weak">Needs Work ({summaryCounts.weak})</option>
            <option value="lock">Not Started ({summaryCounts.lock})</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Zoom controls */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.36, Number((z - 0.1).toFixed(2))))}
              className="p-1.5 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-white transition-colors cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono font-bold text-slate-700 px-2 min-w-[42px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
              className="p-1.5 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-white transition-colors cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedNodeId(null);
                setActiveModuleFilter('ALL');
                setStatusFilter('ALL');
                setSearchQuery('');
                setShowMyPathOnly(false);
                fitMapToViewport();
              }}
              className="p-1.5 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-white transition-colors cursor-pointer"
              title="Fit Full Map"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => focusAndScrollToNode(recommendedNodeId)}
            title={recommendedReason}
            className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-mono font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-emerald-700" />
            <span>Next: {recommendedNodeId}</span>
          </button>
        </div>
      </div>

      {/* 1B. PERSONALIZED ONBOARDING GUIDED PATH STRIP */}
      <div className="bg-white border border-[#dde2ea] rounded-2xl px-4 py-2.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono text-[10.5px] font-bold">
              <Route className="w-3 h-3 text-emerald-700" />
              <span>{guidanceSummary.trackLabel}</span>
            </span>
            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-mono text-[10px] font-bold">
              Rule {guidanceSummary.ruleId}
            </span>
            <span className="text-xs font-bold text-slate-900">
              {guidanceSummary.ruleTitle}
            </span>
          </div>
          <p className="text-[11.5px] text-slate-600 leading-snug">
            {guidanceSummary.ruleExplanation}
          </p>
          {guidanceSummary.nextStepsQueue.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                Guided Queue:
              </span>
              {guidanceSummary.nextStepsQueue.map((stepId, idx) => {
                const stepProg = nodeProgress[stepId];
                const stepNext = NEXT_ROADMAP_NODES.find((n) => n.id === stepId);
                const stepTitle = NODE_TITLES[stepId] || stepNext?.title || stepId;
                const pillStyle =
                  stepProg?.status === 'weak'
                    ? 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
                    : idx === 0
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                      : 'bg-cyan-50 text-cyan-800 border-cyan-200 hover:bg-cyan-100';
                return (
                  <button
                    key={stepId}
                    type="button"
                    onClick={() => focusAndScrollToNode(stepId)}
                    title={stepTitle}
                    className={`px-2 py-0.5 rounded-lg border text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer transition-colors ${pillStyle}`}
                  >
                    <span className="opacity-70 text-[9.5px]">
                      {idx === 0 ? 'Next' : `#${idx + 1}`}
                    </span>
                    <span>{stepId}</span>
                    <span className="font-sans font-medium text-[10.5px] truncate max-w-[160px]">
                      · {stepTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex rounded-xl border border-[#dde2ea] bg-[#f4f6f9] p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setRouteDisplayMode('guided')}
              title="Clean view: highlights your active unlocked bridges + module spines; hover or click any card for 1-hop typed arrows"
              className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${routeDisplayMode === 'guided'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Guided Routes
            </button>
            <button
              type="button"
              onClick={() => setRouteDisplayMode('all')}
              title="Display all dependency edges across the map"
              className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${routeDisplayMode === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              All Edges
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowMyPathOnly((prev) => !prev)}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${showMyPathOnly
              ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
              : 'bg-[#f4f6f9] text-slate-700 border-[#dde2ea] hover:bg-slate-200/70'
              }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>{showMyPathOnly ? 'Showing My Path' : 'Highlight My Path'}</span>
          </button>

          {onOpenLevelModal && !calibrationLockState.isLocked && (
            <button
              type="button"
              onClick={onOpenLevelModal}
              className="px-2.5 py-1.5 rounded-xl border border-[#dde2ea] bg-white hover:bg-[#f4f6f9] text-slate-800 text-xs font-semibold cursor-pointer transition-colors inline-flex items-center gap-1.5"
              title="Choose your starting level and topics"
            >
              <span>
                {calibrationLockState.canGraceEdit
                  ? 'Edit Starting Path'
                  : 'Choose Starting Level'}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* 2. MAIN WORKSPACE: FULL-WIDTH CONCEPT MAP + BELOW-MAP DETAILS PANEL WHEN A CARD IS CLICKED */}
      <div className="relative lightning-border-emerald p-[2px] rounded-3xl shadow-md w-full">
        {/* FULL-WIDTH SCROLLABLE CONCEPT MAP CANVAS */}
        <div
          ref={scrollRef}
          onClick={(e) => {
            if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.canvasBg === '1') {
              setSelectedNodeId(null);
            }
          }}
          className="lightning-inner w-full h-[clamp(560px,78vh,860px)] overflow-auto rounded-[22px] bg-white relative"
        >
          <div
            data-canvas-bg="1"
            className="mx-auto"
            style={{
              width: layout.width * zoom,
              height: layout.height * zoom,
              position: 'relative'
            }}
          >
            <div
              data-canvas-bg="1"
              style={{
                width: layout.width,
                height: layout.height,
                position: 'relative',
                transform: `scale(${zoom})`,
                transformOrigin: 'top left'
              }}
            >
              {/* SVG Prerequisite Flow Edges */}
              <svg
                width={layout.width}
                height={layout.height}
                className="absolute left-0 top-0 pointer-events-none z-0"
              >
                <defs>
                  {(['done', 'act', 'weak', 'lock'] as MapStatus[]).map((sk) => (
                    <marker
                      key={sk}
                      id={`arrow-${sk}`}
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto-start-reverse"
                    >
                      <path
                        d="M 0 1.5 L 8 5 L 0 8.5 z"
                        fill={STATUS_META[sk].edgeStroke}
                      />
                    </marker>
                  ))}
                  <marker
                    id="arrow-next"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="5.5"
                    markerHeight="5.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#6366f1" />
                  </marker>
                  <marker
                    id="arrow-application"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="5.5"
                    markerHeight="5.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
                  </marker>
                  <marker
                    id="arrow-association"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#8b5cf6" />
                  </marker>
                </defs>

                {PREREQ_EDGES.map(([aId, bId]) => {
                  const pa = nodeProgress[aId];
                  const pb = nodeProgress[bId];
                  const pairKey = `${aId}>${bId}`;
                  const edgeRel = relationshipByPair[pairKey];
                  const isApplication = edgeRel?.type === 'application';
                  const edgeKind: MapStatus =
                    pa?.status === 'weak'
                      ? 'weak'
                      : pb?.status === 'lock'
                        ? 'lock'
                        : pa?.status || 'lock';

                  const isDirectFocusEdge =
                    activeFocusId !== null && (aId === activeFocusId || bId === activeFocusId);

                  // Highlight cross-module or local bridge when it sits on the student's active/unlocked route
                  const isActiveProgressBridge =
                    (pa?.masteryState === 'mastered' && pb?.accessState === 'open') ||
                    (pa?.accessState === 'open' &&
                      pb?.accessState === 'open' &&
                      (guidanceSummary.pathFocusNodeIds.includes(aId) || aId === recommendedNodeId) &&
                      (guidanceSummary.pathFocusNodeIds.includes(bId) || bId === recommendedNodeId));

                  const hasToolbarFilter =
                    activeModuleFilter !== 'ALL' ||
                    statusFilter !== 'ALL' ||
                    searchQuery.trim().length > 0;

                  const filterMatch = hasToolbarFilter
                    ? Boolean(neighborhoodSet?.has(aId) || neighborhoodSet?.has(bId))
                    : showMyPathOnly && neighborhoodSet
                      ? neighborhoodSet.has(aId) && neighborhoodSet.has(bId)
                      : false;

                  let edgeOpacity = 0;
                  let strokeW = edgeKind === 'weak' ? 2.8 : edgeKind === 'lock' ? 1.5 : 2;

                  if (activeFocusId !== null) {
                    edgeOpacity = isDirectFocusEdge ? 1 : 0.05;
                    if (isDirectFocusEdge) strokeW = 2.8;
                  } else if (hasToolbarFilter || showMyPathOnly) {
                    edgeOpacity = filterMatch ? (isActiveProgressBridge ? 1 : 0.78) : 0.06;
                    if (isActiveProgressBridge && filterMatch) strokeW = 2.8;
                  } else if (routeDisplayMode === 'all') {
                    edgeOpacity = 0.85;
                  } else {
                    if (isActiveProgressBridge) {
                      edgeOpacity = 0.96;
                      strokeW = 2.8;
                    } else if (CORE_BACKBONE_EDGES.has(pairKey)) {
                      edgeOpacity = 0.34;
                      strokeW = 1.5;
                    } else {
                      edgeOpacity = 0;
                    }
                  }

                  const useAppAccent = isDirectFocusEdge && isApplication && edgeKind !== 'weak';
                  const strokeColor = useAppAccent ? '#0284c7' : STATUS_META[edgeKind].edgeStroke;
                  const markerId = useAppAccent ? 'arrow-application' : `arrow-${edgeKind}`;
                  const dash = useAppAccent
                    ? '7 3'
                    : edgeKind === 'lock'
                      ? '5 4'
                      : undefined;

                  const d = buildEdgePath(aId, bId, layout.positions);
                  return (
                    <path
                      key={pairKey}
                      d={d}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={strokeW}
                      strokeDasharray={dash}
                      markerEnd={`url(#${markerId})`}
                      style={{
                        opacity: edgeOpacity,
                        transition: 'opacity 150ms ease'
                      }}
                    />
                  );
                })}

                {NEXT_ROADMAP_EDGES.map(([aId, bId]) => {
                  const pa = nodeProgress[aId];
                  const isDirectFocusEdge =
                    activeFocusId !== null && (aId === activeFocusId || bId === activeFocusId);
                  const isMasteredFeed = pa?.masteryState === 'mastered';
                  const hasToolbarFilter =
                    activeModuleFilter !== 'ALL' ||
                    statusFilter !== 'ALL' ||
                    searchQuery.trim().length > 0;

                  const filterMatch = hasToolbarFilter
                    ? Boolean(neighborhoodSet?.has(aId) || neighborhoodSet?.has(bId))
                    : showMyPathOnly && neighborhoodSet
                      ? neighborhoodSet.has(aId) && neighborhoodSet.has(bId)
                      : false;

                  let edgeOpacity = 0;
                  if (activeFocusId !== null) {
                    edgeOpacity = isDirectFocusEdge ? 0.95 : 0.05;
                  } else if (hasToolbarFilter || showMyPathOnly) {
                    edgeOpacity = filterMatch ? 0.8 : 0.05;
                  } else if (routeDisplayMode === 'all' || isMasteredFeed) {
                    edgeOpacity = isMasteredFeed ? 0.9 : 0.45;
                  } else {
                    edgeOpacity = 0.22;
                  }

                  const d = buildEdgePath(aId, bId, layout.positions);
                  return (
                    <path
                      key={`next-${aId}>${bId}`}
                      d={d}
                      fill="none"
                      stroke="#6366f1"
                      strokeWidth={isDirectFocusEdge || isMasteredFeed ? 2.4 : 1.5}
                      strokeDasharray="5 4"
                      markerEnd="url(#arrow-next)"
                      style={{
                        opacity: edgeOpacity,
                        transition: 'opacity 150ms ease'
                      }}
                    />
                  );
                })}

                {/* Type 3 Conceptual Association Arcs (shown cleanly on hover/click without spiderweb noise) */}
                {activeFocusId &&
                  LEVEL_RELATIONSHIPS.filter(
                    (r) => r.type === 'association' && (r.from === activeFocusId || r.to === activeFocusId)
                  ).map((rel) => {
                    const targetId = rel.from === activeFocusId ? rel.to : rel.from;
                    const d = buildEdgePath(activeFocusId, targetId, layout.positions);
                    if (!d) return null;
                    return (
                      <path
                        key={`assoc-${rel.id}`}
                        d={d}
                        fill="none"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        strokeDasharray="3 4"
                        markerEnd="url(#arrow-association)"
                        style={{ opacity: 0.9 }}
                      />
                    );
                  })}
              </svg>

              {/* Column Headers & Sub-headers */}
              {layout.headers.map((h, i) => (
                <div
                  key={`${h.title}-${i}`}
                  className="absolute font-bold text-[13px] text-slate-600 tracking-tight select-none pointer-events-none"
                  style={{ left: h.x, top: h.y }}
                >
                  {h.title}
                </div>
              ))}

              {/* Node Cards — Unified F05 Lightning Border & Solid White Box Design */}
              {Object.keys(NODE_TITLES).map((id) => {
                const pos = layout.positions[id];
                const prog = nodeProgress[id];
                if (!pos || !prog) return null;

                const statusMeta = STATUS_META[prog.status];
                const isSelected = selectedNodeId === id;
                const isRecommended = recommendedNodeId === id;
                const isDimmed =
                  neighborhoodSet !== null && !neighborhoodSet.has(id);
                const conceptsCount = (graph.conceptsByNote[id] || []).length;
                const isLocked = prog.status === 'lock';

                let borderClass = 'lightning-border-slate';
                let badgeClass = 'bg-slate-100 text-slate-600 border border-slate-200';
                if (prog.status === 'done') {
                  borderClass = 'lightning-border-emerald shadow-sm';
                  badgeClass = 'bg-emerald-50 text-emerald-800 border border-emerald-300';
                } else if (prog.status === 'weak') {
                  borderClass = 'lightning-border-rainbow shadow-md ring-2 ring-rose-500/20';
                  badgeClass = 'bg-rose-50 text-rose-800 border border-rose-300';
                } else if (prog.status === 'act') {
                  borderClass = 'lightning-border-cyan shadow-sm';
                  badgeClass = 'bg-cyan-50 text-cyan-800 border border-cyan-300';
                }

                if (isSelected) {
                  borderClass += ' ring-4 ring-emerald-500/30 scale-105 z-30';
                } else if (hoveredNodeId === id) {
                  borderClass += ' z-20';
                } else {
                  borderClass += ' z-10';
                }

                return (
                  <button
                    key={id}
                    type="button"
                    onMouseEnter={() => setHoveredNodeId(id)}
                    onMouseLeave={() =>
                      setHoveredNodeId((prev) => (prev === id ? null : prev))
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      const nextId = selectedNodeId === id ? null : id;
                      setSelectedNodeId(nextId);
                      if (nextId) {
                        requestAnimationFrame(() => {
                          detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        });
                      }
                    }}
                    aria-label={`${id} ${NODE_TITLES[id]}`}
                    style={{
                      position: 'absolute',
                      left: pos.x,
                      top: pos.y,
                      width: CARD_W,
                      height: CARD_H,
                      borderRadius: '1.75rem',
                      opacity: isDimmed ? 0.25 : 1
                    }}
                    className={`text-left transition-all duration-200 cursor-pointer select-none focus:outline-none ${borderClass}`}
                  >
                    <div className="lightning-inner-lg w-full h-full px-3.5 py-3 flex flex-col justify-between">
                      {/* Top Row: ID + Recommended Tag + Status Icon */}
                      <div className="flex items-center justify-between w-full gap-1.5 shrink-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${badgeClass}`}
                          >
                            {id}
                          </span>
                          {isRecommended && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[9px] font-mono font-bold uppercase tracking-wide flex items-center gap-0.5">
                              <Sparkles className="w-2.5 h-2.5" />
                              <span>Next</span>
                            </span>
                          )}
                          {activeFocusId &&
                            activeFocusId !== id &&
                            focusDirectionMaps.incoming[id] && (
                              <span
                                className={`px-1.5 py-0.5 rounded border text-[9px] font-mono font-bold ${prog.masteryState === 'mastered'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : focusDirectionMaps.incoming[id] === 'application'
                                    ? 'bg-sky-50 text-sky-700 border-sky-200'
                                    : 'bg-amber-50 text-amber-800 border-amber-200'
                                  }`}
                              >
                                {prog.masteryState === 'mastered'
                                  ? 'Prereq ✓'
                                  : focusDirectionMaps.incoming[id] === 'application'
                                    ? 'Skill Base'
                                    : 'Needs First'}
                              </span>
                            )}
                          {activeFocusId &&
                            activeFocusId !== id &&
                            !focusDirectionMaps.incoming[id] &&
                            focusDirectionMaps.outgoing[id] && (
                              <span
                                className={`px-1.5 py-0.5 rounded border text-[9px] font-mono font-bold ${focusDirectionMaps.outgoing[id] === 'application'
                                  ? 'bg-sky-50 text-sky-700 border-sky-200'
                                  : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                                  }`}
                              >
                                {focusDirectionMaps.outgoing[id] === 'application'
                                  ? 'Applies →'
                                  : 'Unlocks →'}
                              </span>
                            )}
                          {activeFocusId &&
                            activeFocusId !== id &&
                            !focusDirectionMaps.incoming[id] &&
                            !focusDirectionMaps.outgoing[id] &&
                            focusDirectionMaps.associations.has(id) && (
                              <span className="px-1.5 py-0.5 rounded bg-violet-50 text-violet-700 border border-violet-200 text-[9px] font-mono font-bold">
                                Pattern ↔
                              </span>
                            )}
                          {!activeFocusId &&
                            !isRecommended &&
                            prog.status === 'act' &&
                            prog.masteryState === 'unverified' && (
                              <span className="px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200 text-[9px] font-mono font-bold uppercase tracking-wide">
                                Verify
                              </span>
                            )}
                          {!activeFocusId &&
                            !isRecommended &&
                            !isLocked &&
                            prog.accessState === 'open' &&
                            prog.weakConceptCount > 0 &&
                            prog.weakConceptCount < prog.assessedConceptCount && (
                              <span className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[9px] font-mono font-bold">
                                {prog.weakConceptCount}/{prog.assessedConceptCount} weak
                              </span>
                            )}
                        </div>
                        {renderStatusIcon(prog.status)}
                      </div>

                      {/* Full Unclipped Card Title */}
                      <div
                        className={`text-[12px] font-bold leading-[1.28] my-auto py-0.5 ${isLocked ? 'text-slate-700' : 'text-slate-950'
                          }`}
                      >
                        {NODE_TITLES[id]}
                      </div>

                      {/* Meta Row & Progress Bar */}
                      <div className="w-full space-y-1 shrink-0">
                        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-500 w-full">
                          {id === 'STR' ? (
                            <span>
                              {prog.codingSolved}/{prog.codingTotal} problems
                            </span>
                          ) : (
                            <span>
                              {conceptsCount} concepts
                              {prog.codingTotal > 0
                                ? ` • ${prog.codingSolved}/${prog.codingTotal} code`
                                : ''}
                            </span>
                          )}
                          <span className={isLocked ? 'text-slate-500' : 'text-slate-800'}>
                            {prog.mastery}%
                          </span>
                        </div>

                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden w-full">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${prog.mastery}%`,
                              backgroundColor: statusMeta.color
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}

              {/* Column 6: After Queues Next-DSA Preview Cards (Non-clickable roadmap preview — not implemented yet) */}
              {NEXT_ROADMAP_NODES.map((nxt) => {
                const pos = layout.positions[nxt.id];
                if (!pos) return null;
                const readinessInfo = nextReadinessById[nxt.id] || {
                  readiness: 0,
                  unlocked: false,
                  missingLabel: ''
                };
                const readiness = readinessInfo.readiness;
                const isDimmed =
                  neighborhoodSet !== null && !neighborhoodSet.has(nxt.id);

                let borderClass = 'lightning-border-indigo opacity-95';
                if (hoveredNodeId === nxt.id) {
                  borderClass += ' z-20';
                } else {
                  borderClass += ' z-10';
                }

                return (
                  <div
                    key={nxt.id}
                    onMouseEnter={() => setHoveredNodeId(nxt.id)}
                    onMouseLeave={() =>
                      setHoveredNodeId((prev) => (prev === nxt.id ? null : prev))
                    }
                    aria-label={`${nxt.id} ${nxt.title} (Upcoming)`}
                    style={{
                      position: 'absolute',
                      left: pos.x,
                      top: pos.y,
                      width: CARD_W,
                      height: CARD_H,
                      borderRadius: '1.75rem',
                      opacity: isDimmed ? 0.25 : 1
                    }}
                    className={`text-left transition-all duration-200 cursor-default select-none ${borderClass}`}
                  >
                    <div className="lightning-inner-lg w-full h-full px-3.5 py-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between w-full gap-1 shrink-0">
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                            {nxt.id}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 text-[9px] font-mono font-bold">
                            {readinessInfo.unlocked ? 'Unlocked' : 'Upcoming'}
                          </span>
                        </div>
                        <Target className="w-4 h-4 text-indigo-500 shrink-0" />
                      </div>

                      <div className="text-[12px] font-bold text-slate-950 leading-[1.28] my-auto py-0.5">
                        {nxt.title}
                      </div>

                      <div className="w-full space-y-1 shrink-0">
                        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-500 w-full">
                          <span>Prereq ready</span>
                          <span className="text-indigo-700">{readiness}%</span>
                        </div>

                        <div className="h-1.5 bg-indigo-100 rounded-full overflow-hidden w-full">
                          <div
                            className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                            style={{ width: `${readiness}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* NODE DETAILS PANEL BELOW THE MAP (ONLY VISIBLE WHEN A NODE CARD IS SELECTED) */}
      {selectedNodeId && selectedProgress && selectedModuleInfo && (
        <section
          ref={detailsRef}
          aria-label={`Details for ${selectedNodeId} ${NODE_TITLES[selectedNodeId]}`}
          className="w-full border border-[#dde2ea] rounded-2xl bg-white p-5 sm:p-6 text-[13px] shadow-md space-y-5"
        >
          {/* Top Header Row: Node Title + Primary Action Buttons + Close */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#dde2ea]">
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="font-mono font-semibold text-[11px] px-2 py-0.5 rounded-[5px]"
                  style={{
                    backgroundColor: STATUS_META[selectedProgress.status].badgeBg,
                    color:
                      selectedProgress.status === 'lock'
                        ? '#6b7482'
                        : STATUS_META[selectedProgress.status].color
                  }}
                >
                  {selectedNodeId}
                </span>
                <span className="text-xs font-semibold text-[#6b7482] flex items-center gap-1">
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: selectedModuleInfo.color }}
                  />
                  <span>{selectedModuleInfo.label}</span>
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#18202b] leading-snug">
                {NODE_TITLES[selectedNodeId]}
              </h2>
            </div>

            <div className="flex items-center gap-2 flex-wrap shrink-0">
              {selectedNodeId === 'STR' ? (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigateToNote('A05')}
                    className="px-3 py-2 rounded-lg bg-[#14a37a] hover:bg-[#118c69] text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Revise A05 Patterns</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('problemset')}
                    className="px-3 py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284c7] text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>All Strings Qs</span>
                  </button>
                </>
              ) : (
                <>
                  {(() => {
                    const isNodeLocked = selectedProgress.accessState === 'locked';
                    const canChallenge = selectedProgress.canChallengeUnlock;
                    const lockHint = selectedProgress.missingPrereqsLabel
                      ? `Locked — pass ≥80% eval on: ${selectedProgress.missingPrereqsLabel}`
                      : 'Locked — complete prerequisites first';
                    return (
                      <>
                        <button
                          type="button"
                          disabled={isNodeLocked}
                          onClick={() => !isNodeLocked && onNavigateToNote(selectedNodeId)}
                          title={isNodeLocked ? lockHint : 'Open module notes'}
                          className={`px-3 py-2 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors ${
                            isNodeLocked
                              ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                              : 'bg-[#14a37a] hover:bg-[#118c69] text-white cursor-pointer'
                          }`}
                        >
                          {isNodeLocked ? (
                            <Lock className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <BookOpen className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>Notes</span>
                        </button>
                        <button
                          type="button"
                          disabled={isNodeLocked}
                          onClick={() => !isNodeLocked && onStartEvaluation(selectedNodeId, 'practice')}
                          title={isNodeLocked ? lockHint : 'Practice drills for this module'}
                          className={`px-3 py-2 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 border transition-colors ${
                            isNodeLocked
                              ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                              : 'bg-[#f4f6f9] hover:bg-[#e8ecf2] text-[#18202b] border-[#dde2ea] cursor-pointer'
                          }`}
                        >
                          {isNodeLocked ? (
                            <Lock className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Code2 className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>Practice</span>
                        </button>
                        <button
                          type="button"
                          disabled={isNodeLocked && !canChallenge}
                          onClick={() =>
                            (!isNodeLocked || canChallenge) &&
                            onStartEvaluation(selectedNodeId, 'evaluation')
                          }
                          title={
                            isNodeLocked
                              ? canChallenge
                                ? 'Pass ≥80% Test-Out Challenge to unlock this branch!'
                                : lockHint
                              : 'Take graded evaluation (≥80% for Mastery)'
                          }
                          className={`px-3 py-2 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors ${
                            isNodeLocked && !canChallenge
                              ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                              : isNodeLocked && canChallenge
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-sm'
                                : 'bg-[#2f9bdc] hover:bg-[#2388c7] text-white cursor-pointer'
                          }`}
                        >
                          {isNodeLocked && !canChallenge ? (
                            <Lock className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>
                            {isNodeLocked && canChallenge ? 'Test Out (≥80%)' : 'Evaluate'}
                          </span>
                        </button>
                      </>
                    );
                  })()}
                </>
              )}

              <button
                type="button"
                onClick={() => setSelectedNodeId(null)}
                title="Close details"
                className="p-2 rounded-lg border border-[#dde2ea] text-[#6b7482] hover:text-[#18202b] hover:bg-[#f4f6f9] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Details Body: Progress & Status (Left) + Directions, Problems & Concepts (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Real Progress Signals Box */}
            <div className="lg:col-span-5 p-4 rounded-xl bg-[#f4f6f9] border border-[#dde2ea] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#6b7482]">Node Mastery</span>
                <span
                  className="font-mono font-bold"
                  style={{
                    color:
                      selectedProgress.status === 'lock'
                        ? '#6b7482'
                        : STATUS_META[selectedProgress.status].color
                  }}
                >
                  {selectedProgress.mastery}% &bull; {STATUS_META[selectedProgress.status].label}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[#dde2ea] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${selectedProgress.mastery}%`,
                    backgroundColor: STATUS_META[selectedProgress.status].color
                  }}
                />
              </div>

              {/* 4 Independent Learning Axes */}
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <div className="bg-white px-2.5 py-2 rounded-lg border border-[#dde2ea]">
                  <span className="text-[#6b7482] block text-[9.5px] uppercase font-mono">
                    Access
                  </span>
                  <strong className="text-[#18202b]">
                    {selectedProgress.accessState === 'open' ? 'Open to explore' : 'Locked'}
                  </strong>
                </div>
                <div className="bg-white px-2.5 py-2 rounded-lg border border-[#dde2ea]">
                  <span className="text-[#6b7482] block text-[9.5px] uppercase font-mono">
                    Verified Mastery
                  </span>
                  <strong
                    className={
                      selectedProgress.masteryState === 'mastered'
                        ? 'text-[#14a37a]'
                        : selectedProgress.masteryState === 'needs_revision'
                          ? 'text-[#e11d48]'
                          : 'text-[#18202b]'
                    }
                  >
                    {selectedProgress.masteryState === 'mastered'
                      ? 'Mastered ✓'
                      : selectedProgress.masteryState === 'needs_revision'
                        ? 'Needs revision'
                        : 'Unverified · 0%'}
                  </strong>
                </div>
                <div className="bg-white px-2.5 py-2 rounded-lg border border-[#dde2ea]">
                  <span className="text-[#6b7482] block text-[9.5px] uppercase font-mono">
                    Activity
                  </span>
                  <strong className="text-[#18202b]">
                    {selectedProgress.learningState === 'eval_attempted'
                      ? 'Eval attempted'
                      : selectedProgress.learningState === 'coding'
                        ? 'Coding lab'
                        : selectedProgress.learningState === 'practice'
                          ? 'Practice drill'
                          : selectedProgress.learningState === 'notes'
                            ? 'Notes read'
                            : 'Not started'}
                  </strong>
                </div>
                <div className="bg-white px-2.5 py-2 rounded-lg border border-[#dde2ea]">
                  <span className="text-[#6b7482] block text-[9.5px] uppercase font-mono">
                    Guidance
                  </span>
                  <strong className="text-[#18202b]">
                    {selectedProgress.recommendationState === 'recommended'
                      ? 'Recommended next'
                      : selectedProgress.recommendationState === 'challenge'
                        ? 'Verify challenge'
                        : selectedProgress.recommendationState === 'revisit'
                          ? 'Priority revisit'
                          : 'Optional'}
                  </strong>
                </div>
              </div>

              {selectedProgress.weakConceptCount > 0 && (
                <div className="rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-[11px] text-rose-900">
                  <span className="font-bold">
                    Needs attention: {selectedProgress.weakConceptCount} of{' '}
                    {selectedProgress.assessedConceptCount || selectedProgress.weakConceptCount}{' '}
                    assessed concept
                    {selectedProgress.assessedConceptCount === 1 ? '' : 's'}
                  </span>
                  {selectedProgress.weakConceptNames.length > 0 && (
                    <div className="text-[10.5px] text-rose-700 mt-0.5">
                      {selectedProgress.weakConceptNames.join(', ')}
                    </div>
                  )}
                </div>
              )}

              {selectedProgress.accessState === 'locked' &&
                selectedProgress.missingPrereqsLabel && (
                  <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] text-amber-950 space-y-1">
                    <div className="font-semibold flex items-center gap-1">
                      <Lock className="w-3 h-3 text-amber-700 shrink-0" />
                      <span>Unlock requirements not met</span>
                    </div>
                    <p className="text-[10.5px] text-amber-900 font-mono">
                      Pass ≥80% eval on: {selectedProgress.missingPrereqsLabel}
                    </p>
                  </div>
                )}

              {selectedNodeId === 'STR' ? (
                <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono">
                  <div className="bg-white p-2.5 rounded-lg border border-[#dde2ea]">
                    <span className="text-[#6b7482] block text-[10px]">Coding Solved</span>
                    <strong className="text-[#18202b]">
                      {selectedProgress.codingSolved} / {selectedProgress.codingTotal}
                    </strong>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-[#dde2ea]">
                    <span className="text-[#6b7482] block text-[10px]">Onboarding</span>
                    <strong className="text-[#18202b]">
                      {selectedProgress.onboardingBaseline !== null
                        ? `${selectedProgress.onboardingBaseline}%`
                        : 'Not calibrated'}
                    </strong>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono">
                  <div className="bg-white p-2.5 rounded-lg border border-[#dde2ea]">
                    <span className="text-[#6b7482] block text-[10px]">Note Status</span>
                    <strong className={selectedProgress.noteCompleted ? 'text-[#14a37a]' : 'text-[#18202b]'}>
                      {selectedProgress.noteCompleted ? 'Mastered ✓' : 'In Reading'}
                    </strong>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-[#dde2ea]">
                    <span className="text-[#6b7482] block text-[10px]">
                      Practice Drill{selectedProgress.practiceAttempts > 0 ? ` • ${selectedProgress.practiceAttempts} attempt${selectedProgress.practiceAttempts === 1 ? '' : 's'}` : ''}
                    </span>
                    <strong className="text-[#18202b]">
                      {selectedProgress.practiceGotIt}/{selectedProgress.practiceTotal} OK
                      {selectedProgress.practiceNeedsReview > 0
                        ? ` (${selectedProgress.practiceNeedsReview} retry)`
                        : ''}
                    </strong>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-[#dde2ea]">
                    <span className="text-[#6b7482] block text-[10px]">Evaluation</span>
                    <strong className="text-[#18202b]">
                      {selectedProgress.evalScore !== null
                        ? `${selectedProgress.evalScore}%`
                        : 'Not taken'}
                    </strong>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-[#dde2ea]">
                    <span className="text-[#6b7482] block text-[10px]">Coding Lab</span>
                    <strong className="text-[#18202b]">
                      {selectedProgress.codingTotal > 0
                        ? `${selectedProgress.codingSolved}/${selectedProgress.codingTotal} solved`
                        : 'Theory node'}
                    </strong>
                  </div>
                </div>
              )}
            </div>

            {/* Right Columns: Directions, Mapped Coding Problems & Concepts */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {/* Column A: Backward, Forward & Conceptual Associations */}
              {(() => {
                const rels = getNodeRelationships(selectedNodeId);
                const hasAnyRels =
                  rels.backward.length > 0 ||
                  rels.forward.length > 0 ||
                  rels.associations.length > 0;
                if (!hasAnyRels) return null;
                return (
                  <div className="space-y-4">
                    {rels.backward.length > 0 && (
                      <div className="space-y-1.5">
                        <h3 className="text-xs font-semibold text-[#6b7482]">
                          Needs Before This (Backward)
                        </h3>
                        <ul className="space-y-1.5">
                          {rels.backward.map((edge) => {
                            const pStatus = nodeProgress[edge.from]?.status || 'lock';
                            return (
                              <li key={edge.id}>
                                <div className="w-full text-left px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50/40 flex items-start gap-2 cursor-default select-none text-xs">
                                  <span
                                    className="w-2.5 h-2.5 rounded-full shrink-0 mt-1"
                                    style={{ backgroundColor: STATUS_META[pStatus].color }}
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-1.5">
                                      <span className="text-[#18202b] font-semibold truncate">
                                        {edge.from} · {NODE_TITLES[edge.from]}
                                      </span>
                                      <span
                                        className={`text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${edge.type === 'application'
                                          ? 'bg-sky-50 text-sky-700 border border-sky-200'
                                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                                          }`}
                                      >
                                        {edge.type === 'application' ? 'Skill Reuse' : 'Prereq'}
                                      </span>
                                    </div>
                                    <div className="text-[10.5px] text-[#6b7482] leading-snug mt-0.5">
                                      {edge.reason}
                                    </div>
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    {rels.forward.length > 0 && (
                      <div className="space-y-1.5">
                        <h3 className="text-xs font-semibold text-[#6b7482]">
                          Where This Leads (Forward)
                        </h3>
                        <ul className="space-y-1.5">
                          {rels.forward.map((edge) => {
                            const nProg = nodeProgress[edge.to];
                            const nextMatch = NEXT_ROADMAP_NODES.find((x) => x.id === edge.to);
                            const nTitle = NODE_TITLES[edge.to] || nextMatch?.title || edge.to;
                            const dotColor = nProg
                              ? STATUS_META[nProg.status].color
                              : '#6366f1';
                            return (
                              <li key={edge.id}>
                                <div
                                  className={`w-full text-left px-2.5 py-2 rounded-lg border flex items-start gap-2 cursor-default select-none text-xs ${nextMatch
                                    ? 'bg-indigo-50/60 border-indigo-200'
                                    : 'border-slate-200 bg-slate-50/40'
                                    }`}
                                >
                                  <span
                                    className="w-2.5 h-2.5 rounded-full shrink-0 mt-1"
                                    style={{ backgroundColor: dotColor }}
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-1.5">
                                      <span className="text-[#18202b] font-semibold truncate">
                                        {edge.to} · {nTitle}
                                      </span>
                                      <span
                                        className={`text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${edge.type === 'application'
                                          ? 'bg-sky-50 text-sky-700 border border-sky-200'
                                          : nextMatch
                                            ? 'bg-indigo-100 text-indigo-700'
                                            : 'bg-cyan-50 text-cyan-800 border border-cyan-200'
                                          }`}
                                      >
                                        {edge.type === 'application' ? 'Applies →' : 'Unlocks →'}
                                      </span>
                                    </div>
                                    <div className="text-[10.5px] text-[#6b7482] leading-snug mt-0.5">
                                      {edge.reason}
                                    </div>
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    {rels.associations.length > 0 && (
                      <div className="space-y-1.5">
                        <h3 className="text-xs font-semibold text-[#6b7482]">
                          Conceptual Associations (Sideways &amp; Patterns)
                        </h3>
                        <ul className="space-y-1.5">
                          {rels.associations.map((edge) => {
                            const targetId = edge.from === selectedNodeId ? edge.to : edge.from;
                            const targetProg = nodeProgress[targetId];
                            const nextMatch = NEXT_ROADMAP_NODES.find((x) => x.id === targetId);
                            const targetTitle =
                              NODE_TITLES[targetId] || nextMatch?.title || targetId;
                            return (
                              <li key={edge.id}>
                                <div className="w-full text-left px-2.5 py-2 rounded-lg border border-violet-200/80 bg-violet-50/30 flex items-start gap-2 cursor-default select-none text-xs">
                                  <span
                                    className="w-2.5 h-2.5 rounded-full shrink-0 mt-1"
                                    style={{
                                      backgroundColor: targetProg
                                        ? STATUS_META[targetProg.status].color
                                        : '#6366f1'
                                    }}
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-1.5">
                                      <span className="text-[#18202b] font-semibold truncate">
                                        {targetId} · {targetTitle}
                                      </span>
                                      <span className="text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded bg-violet-100 text-violet-700 shrink-0">
                                        Pattern ↔
                                      </span>
                                    </div>
                                    <div className="text-[10.5px] text-[#6b7482] leading-snug mt-0.5">
                                      {edge.reason}
                                    </div>
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Column B: Mapped Coding Problems + Concepts in this Note */}
              <div className="space-y-4">
                {selectedProgress.codingProblemIds.length > 0 && (
                  <div className="space-y-1.5">
                    <h3 className="text-xs font-semibold text-[#6b7482]">
                      Mapped Coding Problems ({selectedProgress.codingSolved}/
                      {selectedProgress.codingTotal})
                    </h3>
                    <div className="space-y-1.5">
                      {selectedProgress.codingProblemIds.map((pid) => {
                        const prob = problemsById[pid];
                        const isSolved = solvedProblemIds.includes(pid);
                        if (!prob) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() =>
                              onOpenProblem ? onOpenProblem(pid) : onNavigateTab('coding-lab')
                            }
                            className="w-full text-left px-2.5 py-2 rounded-lg border border-[#dde2ea] hover:border-[#14a37a] hover:bg-emerald-50/40 flex items-center gap-2 cursor-pointer transition-colors"
                          >
                            {isSolved ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#14a37a] shrink-0" />
                            ) : (
                              <Circle className="w-3.5 h-3.5 text-[#94a3b8] shrink-0" />
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-[10px] font-bold text-[#2f9bdc]">
                                  {pid}
                                </span>
                                <span className="text-[11px] font-semibold text-[#18202b] truncate">
                                  {prob.title}
                                </span>
                              </div>
                            </div>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#6b7482] shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="space-y-1">
                  <h3 className="text-xs font-semibold text-[#6b7482]">
                    {selectedNodeId === 'STR'
                      ? `Shared Pattern Concepts in A05 (${selectedConcepts.length})`
                      : `Concepts in this note (${selectedConcepts.length})`}
                  </h3>

                  {selectedNodeId === 'STR' && (
                    <p className="text-[11px] text-[#6b7482] pb-1">
                      No dedicated Strings notes yet. These 3 concepts from <strong>A05</strong> directly power STR-002/003/004/006/007/011/012:
                    </p>
                  )}

                  <div className="border border-[#dde2ea] rounded-xl px-3 py-1 bg-slate-50/50 max-h-80 overflow-y-auto">
                    {selectedConcepts.map((c) => (
                      <div key={c.id} className="py-2 border-t border-[#dde2ea] first:border-t-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <b className="font-mono text-xs text-[#18202b]">{c.code}</b>{' '}
                            <span className="text-xs text-[#18202b]">{c.name}</span>{' '}
                            <span className="text-[11px] text-[#6b7482]">&middot; {c.level}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onNavigateToNote(c.noteId, c.code)}
                            title={`Jump directly to ${c.code} in ${c.noteId}`}
                            className="shrink-0 text-[10px] font-mono font-semibold text-[#14a37a] hover:underline cursor-pointer flex items-center gap-0.5"
                          >
                            <span>{c.noteId}</span>
                            <ArrowUpRight className="w-2.5 h-2.5" />
                          </button>
                        </div>

                        {c.connections.map((conn, idx) => (
                          <div
                            key={`${c.id}-${conn.target.id}-${idx}`}
                            className="w-full text-left mt-1 ml-2.5 pl-2 pr-1.5 py-1 border-l-2 border-[#b4bcc8] text-[#6b7482] text-xs cursor-default select-none block"
                          >
                            <span>{LINK_LABELS[conn.kind][conn.outgoing ? 0 : 1]} </span>
                            <b className="text-[#18202b] font-semibold">{conn.target.code}</b>{' '}
                            <span>{conn.target.name}</span>{' '}
                            <span className="text-[10px] font-mono text-[#2f9bdc]">
                              ({conn.target.noteId})
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
