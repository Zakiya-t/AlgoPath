// =========================================================================
// AlgoPath Real-Time DSA Skill & Pattern Map Engine
// Computes honest, evidence-based proficiency across 8 Skills, Patterns,
// Structures & Roles from actual user activity (Coding Lab + Notes +
// Practice Drills + Graded Evaluations). Zero unverified inflation.
// =========================================================================

import { PlacementProblem, PLACEMENT_QUESTION_BANK } from '../data/placementQuestionBank';
import { LEARNING_NOTES } from '../data/learningNotes';
import { MapStatus, NODE_TITLES } from '../data/conceptMapGraph';
import { OnboardingProfile } from '../types';
import { TopicPracticeProgress } from '../components/TopicPracticeTest';
import { CodingSubmissionRow } from './questionBankService';

export type SkillRole = 'Core Pillar' | 'Data Structure' | 'Coding Pattern' | 'Engineering Role';

export interface SkillMapNode {
  id: string;
  name: string;
  shortLabel: string;
  role: SkillRole;
  color: string;
  percentage: number;
  baselinePercentage: number;
  evidenceSummary: string;
  codingSolved: number;
  codingTotal: number;
  notesDone: number;
  notesTotal: number;
  evalMastered: number;
  evalTotal: number;
  practiceScorePct: number | null;
  connectedTo: string[];
  description: string;
  nextStep: string;
}

export interface SkillMapSnapshot {
  nodes: SkillMapNode[];
  avgScore: number;
  avgBaseline: number;
  hasBaseline: boolean;
  activeSkillsCount: number;
  totalNotesDone: number;
  totalCodingSolved: number;
  totalEvalsMastered: number;
  strongestSkill: SkillMapNode | null;
}

const NODE_PREFIX_TO_SKILL: { prefix: string; skillId: string }[] = [
  { prefix: 'F', skillId: 'foundations' },
  { prefix: 'A', skillId: 'arrays' },
  { prefix: 'LL', skillId: 'linked_lists' },
  { prefix: 'ST', skillId: 'stacks' },
  { prefix: 'Q', skillId: 'queues' }
];

const isTwoPointerOrWindowProblem = (p: PlacementProblem): boolean => {
  const hay = `${p.subtopic} ${p.pattern} ${p.title}`.toLowerCase();
  return (
    hay.includes('two pointer') ||
    hay.includes('two-pointer') ||
    hay.includes('sliding window') ||
    hay.includes('sliding-window') ||
    hay.includes('window') ||
    hay.includes('slow & fast') ||
    hay.includes('tortoise') ||
    hay.includes('opposite')
  );
};

export const buildSkillMapSnapshot = (params: {
  problemsCatalog?: PlacementProblem[];
  solvedProblemIds?: string[];
  completedNotes?: Record<string, boolean>;
  practiceStore?: Record<string, TopicPracticeProgress>;
  nodeProgress?: Record<string, { status: MapStatus; evalScore?: number | null }>;
  submissions?: CodingSubmissionRow[];
  onboardingProfile?: OnboardingProfile | null;
}): SkillMapSnapshot => {
  const problems =
    params.problemsCatalog && params.problemsCatalog.length > 0
      ? params.problemsCatalog
      : PLACEMENT_QUESTION_BANK;

  const solvedSet = new Set<string>(params.solvedProblemIds || []);
  (params.submissions || []).forEach((s) => {
    if (s.status === 'accepted' && s.problemId) solvedSet.add(s.problemId);
  });

  const completedNotes = params.completedNotes || {};
  const practiceStore = params.practiceStore || {};
  const nodeStates = params.nodeProgress || {};

  // Extract starting onboarding baseline % per skill axis (so user can compare Starting Calibration vs Earned Progress)
  const topicScores = params.onboardingProfile?.topicScores || {};
  const getBaseline = (...keys: string[]): number => {
    if (!params.onboardingProfile || params.onboardingProfile.isFresher) return 0;
    const vals = keys
      .map((k) => topicScores[k])
      .filter((v): v is number => typeof v === 'number' && v > 0);
    if (vals.length === 0) return 0;
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  };

  // Build map of optimal solved problems from submissions
  const optimalSolvedSet = new Set<string>();
  (params.submissions || []).forEach((s) => {
    if (s.status === 'accepted' && s.isOptimal) {
      optimalSolvedSet.add(s.problemId);
    }
  });

  // Helper to compute Notes / Practice / Eval stats for a list of Concept Map node IDs
  const computeNodeGroupMetrics = (nodeIds: string[]) => {
    const validNoteIds = nodeIds.filter((id) => LEARNING_NOTES.some((n) => n.id === id));
    const notesTotal = validNoteIds.length;
    const notesDone = validNoteIds.filter((id) => Boolean(completedNotes[id])).length;

    const evalTotal = nodeIds.length;
    const evalMastered = nodeIds.filter((id) => nodeStates[id]?.status === 'done').length;

    const practiceScores: number[] = [];
    nodeIds.forEach((id) => {
      const entry = practiceStore[id];
      if (!entry) return;
      if (typeof entry.lastScorePct === 'number' && (entry.attempts || 0) > 0) {
        practiceScores.push(entry.lastScorePct);
      } else {
        const subKeys = Object.keys(entry.submitted || {}).filter((k) => entry.submitted[k]);
        if (subKeys.length > 0) {
          const gotIt = subKeys.filter((k) => entry.ratings?.[k] === 'got_it').length;
          practiceScores.push(Math.round((gotIt / subKeys.length) * 100));
        }
      }
    });

    const practiceScorePct =
      practiceScores.length > 0
        ? Math.round(practiceScores.reduce((a, b) => a + b, 0) / practiceScores.length)
        : null;

    return { notesDone, notesTotal, evalMastered, evalTotal, practiceScorePct };
  };

  // Helper for Coding Problem counts on a filter predicate
  const computeProblemStats = (pred: (p: PlacementProblem) => boolean) => {
    const matched = problems.filter(pred);
    const codingTotal = matched.length;
    const codingSolved = matched.filter((p) => solvedSet.has(p.id)).length;
    return { codingSolved, codingTotal };
  };

  // Weighted evidence formula using ONLY applicable modalities (returns 0–100)
  const computeSkillPct = (opts: {
    codingSolved: number;
    codingTotal: number;
    notesDone: number;
    notesTotal: number;
    evalMastered: number;
    evalTotal: number;
    practiceScorePct: number | null;
  }): number => {
    let weightedSum = 0;
    let totalWeight = 0;

    if (opts.codingTotal > 0) {
      weightedSum += (opts.codingSolved / opts.codingTotal) * 100 * 0.4;
      totalWeight += 0.4;
    }
    if (opts.evalTotal > 0) {
      weightedSum += (opts.evalMastered / opts.evalTotal) * 100 * 0.3;
      totalWeight += 0.3;
    }
    if (opts.notesTotal > 0) {
      weightedSum += (opts.notesDone / opts.notesTotal) * 100 * 0.15;
      totalWeight += 0.15;
    }
    if (opts.practiceScorePct !== null) {
      weightedSum += opts.practiceScorePct * 0.15;
      totalWeight += 0.15;
    } else if (opts.evalTotal > 0 || opts.notesTotal > 0) {
      totalWeight += 0.15; // untouched practice counts as 0 when module has practice drills
    }

    if (totalWeight === 0) return 0;
    return Math.min(100, Math.round(weightedSum / totalWeight));
  };

  const allNodeIds = Object.keys(NODE_TITLES).filter((id) => id !== 'STR');
  const getNodesForPrefix = (prefix: string) =>
    allNodeIds.filter((id) =>
      NODE_PREFIX_TO_SKILL.find((m) => id.startsWith(m.prefix))?.prefix === prefix
    );

  // 1. Foundations & Core Logic
  const fNodes = getNodesForPrefix('F');
  const fMetrics = computeNodeGroupMetrics(fNodes);
  const fCoding = computeProblemStats((p) => p.difficulty === 'Beginner' && p.topic === 'Arrays');
  const fPct = computeSkillPct({ ...fMetrics, codingSolved: 0, codingTotal: 0 });

  // 2. Arrays & Subarray Patterns
  const aNodes = getNodesForPrefix('A');
  const aMetrics = computeNodeGroupMetrics(aNodes);
  const aCoding = computeProblemStats((p) => p.topic === 'Arrays');
  const aPct = computeSkillPct({ ...aMetrics, ...aCoding });

  // 3. Two Pointers & Sliding Window (Cross-Topic Pattern)
  const tpNodes = ['A05', 'LL03'];
  const tpMetrics = computeNodeGroupMetrics(tpNodes);
  const tpCoding = computeProblemStats(isTwoPointerOrWindowProblem);
  const tpPct = computeSkillPct({ ...tpMetrics, ...tpCoding });

  // 4. Strings & Frequency Hashing
  const strCoding = computeProblemStats((p) => p.topic === 'Strings');
  const strNodeDone = nodeStates['STR']?.status === 'done' ? 1 : 0;
  const strPct = computeSkillPct({
    ...strCoding,
    notesDone: 0,
    notesTotal: 0,
    evalMastered: strNodeDone,
    evalTotal: 1,
    practiceScorePct: null
  });

  // 5. Linked Lists & Pointers
  const llNodes = getNodesForPrefix('LL');
  const llMetrics = computeNodeGroupMetrics(llNodes);
  const llCoding = computeProblemStats((p) => p.topic === 'Linked Lists');
  const llPct = computeSkillPct({ ...llMetrics, ...llCoding });

  // 6. Stacks & Monotonic Stack
  const stNodes = getNodesForPrefix('ST');
  const stMetrics = computeNodeGroupMetrics(stNodes);
  const stCoding = computeProblemStats((p) => p.topic === 'Stacks');
  const stPct = computeSkillPct({ ...stMetrics, ...stCoding });

  // 7. Queues, Deques & BFS
  const qNodes = getNodesForPrefix('Q');
  const qMetrics = computeNodeGroupMetrics(qNodes);
  const qCoding = computeProblemStats((p) => p.topic === 'Queues & Deques');
  const qPct = computeSkillPct({ ...qMetrics, ...qCoding });

  // 8. Big-O & Optimal Design (Derived from optimal submissions + Intermediate/Advanced problems + F05/A05/A06)
  const advCoding = computeProblemStats((p) => p.difficulty !== 'Beginner');
  const optNodes = ['F05', 'F06', 'A05', 'A06'];
  const optMetrics = computeNodeGroupMetrics(optNodes);
  const optimalSolvedCount =
    optimalSolvedSet.size > 0
      ? optimalSolvedSet.size
      : problems.filter((p) => solvedSet.has(p.id) && p.difficulty !== 'Beginner').length;
  const optCodingTotal = advCoding.codingTotal;
  const optPct = computeSkillPct({
    ...optMetrics,
    codingSolved: Math.min(optCodingTotal, optimalSolvedCount),
    codingTotal: optCodingTotal
  });

  const nodes: SkillMapNode[] = [
    {
      id: 'foundations',
      name: 'Foundations & Logic',
      shortLabel: 'Foundations',
      role: 'Core Pillar',
      color: '#7C3AED',
      percentage: fPct,
      baselinePercentage: getBaseline('fundamentals', 'pointers', 'recursion'),
      evidenceSummary:
        fMetrics.evalMastered > 0
          ? `${fMetrics.evalMastered}/${fMetrics.evalTotal} verified`
          : fMetrics.notesDone > 0
            ? `${fMetrics.notesDone}/${fMetrics.notesTotal} notes`
            : fMetrics.practiceScorePct !== null
              ? `${fMetrics.practiceScorePct}% drill`
              : '',
      codingSolved: fCoding.codingSolved,
      codingTotal: 0,
      ...fMetrics,
      connectedTo: ['arrays', 'big_o'],
      description: 'Variables, loops, functions, recursion, and C++ pointer memory fundamentals.',
      nextStep:
        fMetrics.notesDone < fMetrics.notesTotal
          ? `Study F0${Math.min(7, fMetrics.notesDone + 1)} notes`
          : 'Verify Foundations in Graded Eval'
    },
    {
      id: 'arrays',
      name: 'Arrays & Prefix Sums',
      shortLabel: 'Arrays',
      role: 'Data Structure',
      color: '#10B981',
      percentage: aPct,
      baselinePercentage: getBaseline('arrays', 'searching', 'sorting'),
      evidenceSummary:
        aCoding.codingSolved > 0
          ? `${aCoding.codingSolved}/${aCoding.codingTotal} solved`
          : aMetrics.notesDone > 0
            ? `${aMetrics.notesDone}/${aMetrics.notesTotal} notes`
            : aMetrics.evalMastered > 0
              ? `${aMetrics.evalMastered}/${aMetrics.evalTotal} verified`
              : '',
      ...aCoding,
      ...aMetrics,
      connectedTo: ['foundations', 'two_pointers', 'stacks', 'queues'],
      description: 'Contiguous memory traversal, subarray prefix sums, rotations, and in-place compaction.',
      nextStep:
        aCoding.codingSolved < aCoding.codingTotal
          ? `Solve ${aCoding.codingTotal - aCoding.codingSolved} more Array challenges`
          : 'Complete Array Graded Evaluations'
    },
    {
      id: 'two_pointers',
      name: 'Two Pointers & Window',
      shortLabel: 'Two Pointers',
      role: 'Coding Pattern',
      color: '#06B6D4',
      percentage: tpPct,
      baselinePercentage: getBaseline('two_pointers', 'arrays', 'strings'),
      evidenceSummary:
        tpCoding.codingSolved > 0 ? `${tpCoding.codingSolved}/${tpCoding.codingTotal} solved` : '',
      ...tpCoding,
      ...tpMetrics,
      connectedTo: ['arrays', 'strings', 'linked_lists', 'big_o'],
      description: 'Opposite pointers, sliding windows, and slow/fast Hare-Tortoise pointer patterns.',
      nextStep: `Solve Two Pointers / Sliding Window problems (${tpCoding.codingSolved}/${tpCoding.codingTotal})`
    },
    {
      id: 'strings',
      name: 'Strings & Hashing',
      shortLabel: 'Strings',
      role: 'Coding Pattern',
      color: '#0EA5E9',
      percentage: strPct,
      baselinePercentage: getBaseline('strings'),
      evidenceSummary:
        strCoding.codingSolved > 0 ? `${strCoding.codingSolved}/${strCoding.codingTotal} solved` : '',
      ...strCoding,
      notesDone: 0,
      notesTotal: 0,
      evalMastered: strNodeDone,
      evalTotal: 1,
      practiceScorePct: null,
      connectedTo: ['two_pointers', 'arrays'],
      description: 'Frequency counting, palindrome expansion, string parsing, and character hashing.',
      nextStep: `Solve String placement problems (${strCoding.codingSolved}/${strCoding.codingTotal})`
    },
    {
      id: 'linked_lists',
      name: 'Linked Lists & Pointers',
      shortLabel: 'Linked Lists',
      role: 'Data Structure',
      color: '#F97316',
      percentage: llPct,
      baselinePercentage: getBaseline('linked_lists', 'pointers'),
      evidenceSummary:
        llCoding.codingSolved > 0
          ? `${llCoding.codingSolved}/${llCoding.codingTotal} solved`
          : llMetrics.notesDone > 0
            ? `${llMetrics.notesDone}/${llMetrics.notesTotal} notes`
            : '',
      ...llCoding,
      ...llMetrics,
      connectedTo: ['two_pointers', 'stacks', 'queues'],
      description: 'Pointer rewiring, Floyd cycle detection, merging, and in-place reversal.',
      nextStep:
        llCoding.codingSolved === 0
          ? 'Solve your first Linked List challenge'
          : `Master Linked Lists (${llMetrics.evalMastered}/${llMetrics.evalTotal} verified)`
    },
    {
      id: 'stacks',
      name: 'Stacks & Monotonic',
      shortLabel: 'Stacks',
      role: 'Data Structure',
      color: '#3B82F6',
      percentage: stPct,
      baselinePercentage: getBaseline('stacks'),
      evidenceSummary:
        stCoding.codingSolved > 0
          ? `${stCoding.codingSolved}/${stCoding.codingTotal} solved`
          : stMetrics.notesDone > 0
            ? `${stMetrics.notesDone}/${stMetrics.notesTotal} notes`
            : '',
      ...stCoding,
      ...stMetrics,
      connectedTo: ['arrays', 'linked_lists', 'queues'],
      description: 'LIFO invariants, bracket matching, expression parsing, and monotonic stacks.',
      nextStep: `Practice Stack & Monotonic Stack problems (${stCoding.codingSolved}/${stCoding.codingTotal})`
    },
    {
      id: 'queues',
      name: 'Queues, Deques & BFS',
      shortLabel: 'Queues',
      role: 'Data Structure',
      color: '#F59E0B',
      percentage: qPct,
      baselinePercentage: getBaseline('queues'),
      evidenceSummary:
        qCoding.codingSolved > 0
          ? `${qCoding.codingSolved}/${qCoding.codingTotal} solved`
          : qMetrics.notesDone > 0
            ? `${qMetrics.notesDone}/${qMetrics.notesTotal} notes`
            : '',
      ...qCoding,
      ...qMetrics,
      connectedTo: ['arrays', 'linked_lists', 'stacks'],
      description: 'Circular ring buffers, monotonic deques, sliding-window maximums, and FIFO queues.',
      nextStep: `Solve Queue & Deque problems (${qCoding.codingSolved}/${qCoding.codingTotal})`
    },
    {
      id: 'big_o',
      name: 'Big-O & Optimal Design',
      shortLabel: 'Big-O Design',
      role: 'Engineering Role',
      color: '#6366F1',
      percentage: optPct,
      baselinePercentage: getBaseline('complexity'),
      evidenceSummary: optimalSolvedCount > 0 ? `${optimalSolvedCount} optimal` : '',
      codingSolved: Math.min(optCodingTotal, optimalSolvedCount),
      codingTotal: optCodingTotal,
      ...optMetrics,
      connectedTo: ['foundations', 'two_pointers', 'arrays'],
      description: 'Optimal asymptotic complexity compliance on Intermediate & Advanced problems.',
      nextStep: 'Submit O(N) / O(N log N) optimal solutions in Coding Lab'
    }
  ];

  const avgScore =
    nodes.length > 0
      ? Math.round(nodes.reduce((sum, n) => sum + n.percentage, 0) / nodes.length)
      : 0;
  const avgBaseline =
    nodes.length > 0
      ? Math.round(nodes.reduce((sum, n) => sum + n.baselinePercentage, 0) / nodes.length)
      : 0;
  const hasBaseline = nodes.some((n) => n.baselinePercentage > 0);
  const activeSkillsCount = nodes.filter((n) => n.percentage > 0).length;
  const totalNotesDone = Object.values(completedNotes).filter(Boolean).length;
  const totalCodingSolved = solvedSet.size;
  const totalEvalsMastered = Object.values(nodeStates).filter((n) => n?.status === 'done').length;
  const strongestSkill =
    nodes.slice().sort((a, b) => b.percentage - a.percentage)[0] || null;

  return {
    nodes,
    avgScore,
    avgBaseline,
    hasBaseline,
    activeSkillsCount,
    totalNotesDone,
    totalCodingSolved,
    totalEvalsMastered,
    strongestSkill
  };
};
