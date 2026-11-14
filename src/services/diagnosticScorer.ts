/**
 * TraceON Diagnostic Assessment Scoring Engine
 * Ported from initial-assessment/basic/scorer.py
 * 
 * Computes:
 * 1. Overall Score %
 * 2. 5-Axis Skill Breakdown (Knowledge, Tracing, Debugging, Reasoning, Implementation)
 * 3. Misconception Detection (DoubtTrace)
 * 4. Concept Mastery (Weak / Developing / Strong)
 * 5. Implementation Gatekeeper (Prevents high MCQ score from hiding weak coding)
 */

import { BASIC_DIAGNOSTIC_BANK, DiagnosticBank } from '../data/basicDiagnosticBank';

export interface DiagnosticSubmission {
  studentId?: string;
  answers: Record<string, { choice: string; hintsUsed?: number }>;
  coding?: Record<
    string,
    {
      tests: Record<string, boolean>;
      efficiency?: number;
      quality?: number;
      hintsUsed?: number;
    }
  >;
}

export interface DiagnosticResult {
  bankId: string;
  bankVersion: string;
  overallScorePct: number;
  level: 'foundation_gap' | 'basic' | 'ready_for_intermediate';
  levelLabel: string;
  skills: {
    knowledge: number;
    tracing: number;
    debugging: number;
    reasoning: number;
    implementation: number;
  };
  concepts: Record<
    string,
    {
      mastery: number;
      confidence: number;
      label: 'weak' | 'developing' | 'strong' | 'insufficient_evidence';
    }
  >;
  misconceptions: Array<{
    questionId: string;
    concepts: string[];
    misconception: string;
  }>;
  recommendations: string[];
  correctCount: number;
  totalQuestions: number;
  codingPassedCount: number;
  codingTotalCount: number;
}

const HINT_EVIDENCE = 0.5;
const WEAK_THRESHOLD = 0.45;
const STRONG_THRESHOLD = 0.75;

export const scoreDiagnosticAttempt = (
  bank: DiagnosticBank = BASIC_DIAGNOSTIC_BANK,
  sub: DiagnosticSubmission
): DiagnosticResult => {
  const skillNum: Record<string, number> = {
    knowledge: 0,
    tracing: 0,
    debugging: 0,
    reasoning: 0,
    implementation: 0
  };
  const skillDen: Record<string, number> = {
    knowledge: 0,
    tracing: 0,
    debugging: 0,
    reasoning: 0,
    implementation: 0
  };

  const conceptEv: Record<string, Array<{ score: number; weight: number }>> = {};
  bank.concepts.forEach((c) => {
    conceptEv[c] = [];
  });

  const misconceptions: Array<{ questionId: string; concepts: string[]; misconception: string }> = [];
  let correctCount = 0;

  // 1. Score Objective & Code-Tracing Questions (30 questions)
  for (const q of bank.questions) {
    const a = sub.answers[q.id];
    const choice = a?.choice;
    const isCorrect = choice === q.answer;
    const hinted = (a?.hintsUsed || 0) > 0;
    const credit = isCorrect ? (hinted ? HINT_EVIDENCE : 1.0) : 0.0;

    if (isCorrect) correctCount++;

    // Accumulate skills
    for (const [sk, weight] of Object.entries(q.skills)) {
      if (skillNum[sk] !== undefined) {
        skillNum[sk] += weight * credit;
        skillDen[sk] += weight;
      }
    }

    // Accumulate concepts
    for (const c of q.concepts) {
      if (conceptEv[c]) {
        conceptEv[c].push({ score: credit, weight: 1.0 });
      }
    }

    // Capture misconception if wrong
    if (choice && !isCorrect) {
      const opt = q.options.find((o) => o.id === choice);
      if (opt && opt.misconception) {
        misconceptions.push({
          questionId: q.id,
          concepts: q.concepts,
          misconception: opt.misconception
        });
      }
    }
  }

  // 2. Score Practical Coding Tasks (2 tasks)
  let codingPassedCount = 0;
  let codingTotalCount = 0;

  for (const t of bank.coding_tasks) {
    const s = sub.coding?.[t.id];
    const tests = t.tests;
    codingTotalCount += tests.length;

    let score = 0;
    if (s && s.tests) {
      const passedResults = tests.map((c) => Boolean(s.tests[c.category]));
      const passedSum = passedResults.filter(Boolean).length;
      codingPassedCount += passedSum;

      const correctness = passedSum / tests.length;
      const edgeCases = tests.filter((c) => c.category !== 'sample');
      const edgePassed = edgeCases.filter((c) => Boolean(s.tests[c.category])).length;
      const edgeScore = edgeCases.length > 0 ? edgePassed / edgeCases.length : 0.0;

      const r = t.rubric;
      let raw = r.correctness * correctness + r.edge_cases * edgeScore;
      if (correctness === 1.0) {
        raw += r.efficiency * (s.efficiency || 1.0) + r.code_quality * (s.quality || 1.0);
      }

      const hinted = (s.hintsUsed || 0) > 0;
      score = raw * (hinted ? HINT_EVIDENCE : 1.0);
    }

    // Coding skills
    for (const [sk, weight] of Object.entries(t.skills)) {
      if (skillNum[sk] !== undefined) {
        skillNum[sk] += weight * score;
        skillDen[sk] += weight;
      }
    }

    // Coding evidence counts 2x for concept mastery
    for (const c of t.concepts) {
      if (conceptEv[c]) {
        conceptEv[c].push({ score, weight: 2.0 });
      }
    }
  }

  // Compute skill averages
  const skills = {
    knowledge: skillDen.knowledge ? Math.round((skillNum.knowledge / skillDen.knowledge) * 100) : 0,
    tracing: skillDen.tracing ? Math.round((skillNum.tracing / skillDen.tracing) * 100) : 0,
    debugging: skillDen.debugging ? Math.round((skillNum.debugging / skillDen.debugging) * 100) : 0,
    reasoning: skillDen.reasoning ? Math.round((skillNum.reasoning / skillDen.reasoning) * 100) : 0,
    implementation: skillDen.implementation ? Math.round((skillNum.implementation / skillDen.implementation) * 100) : 0
  };

  // Compute Concept Mastery
  const concepts: Record<
    string,
    { mastery: number; confidence: number; label: 'weak' | 'developing' | 'strong' | 'insufficient_evidence' }
  > = {};

  for (const [c, ev] of Object.entries(conceptEv)) {
    if (ev.length === 0) continue;
    const totalW = ev.reduce((acc, x) => acc + x.weight, 0);
    const m = ev.reduce((acc, x) => acc + x.score * x.weight, 0) / totalW;
    const conf = Math.min(1.0, ev.length / 3);
    const label =
      ev.length < 2
        ? 'insufficient_evidence'
        : m < WEAK_THRESHOLD
        ? 'weak'
        : m < STRONG_THRESHOLD
        ? 'developing'
        : 'strong';

    concepts[c] = {
      mastery: Math.round(m * 100),
      confidence: Math.round(conf * 100),
      label
    };
  }

  // Overall Score (Weighted: Knowledge 15%, Tracing 25%, Debugging 15%, Reasoning 15%, Implementation 30%)
  const overall = Math.round(
    skills.knowledge * 0.15 +
    skills.tracing * 0.25 +
    skills.debugging * 0.15 +
    skills.reasoning * 0.15 +
    skills.implementation * 0.3
  );

  let level: 'foundation_gap' | 'basic' | 'ready_for_intermediate' =
    overall < 45 ? 'foundation_gap' : overall < 75 ? 'basic' : 'ready_for_intermediate';

  // THE IMPLEMENTATION GATEKEEPER:
  // Strong MCQ score must not hide weak coding implementation
  if (level === 'ready_for_intermediate' && skills.implementation < 70) {
    level = 'basic';
  }

  const levelLabels = {
    foundation_gap: 'Foundations Needed (Guided Track)',
    basic: 'Basic DSA Foundation (Verified)',
    ready_for_intermediate: 'Ready for Intermediate Linear DSA'
  };

  // Generate Recommendations
  const recommendations: string[] = [];
  if (skills.knowledge >= 70 && skills.implementation < 45) {
    recommendations.push(
      'Strong conceptual recall, but difficulty converting to code: focus on guided line-by-line implementation drills.'
    );
  }
  if (skills.tracing < 50) {
    recommendations.push('Code tracing is developing: practice stepping through loops with pencil-and-paper variable tables.');
  }
  if (skills.debugging < 50) {
    recommendations.push('Boundary and off-by-one reasoning needs work: practice array edge cases (empty, single-element).');
  }

  const weakList = Object.entries(concepts)
    .filter(([_, v]) => v.label === 'weak')
    .map(([k]) => k.replace(/_/g, ' '));

  if (weakList.length > 0) {
    recommendations.push(`Priority study topics: ${weakList.slice(0, 4).join(', ')}.`);
  }

  if (recommendations.length === 0) {
    recommendations.push('Excellent balance across theory and implementation: proceed directly to Dynamic Arrays & Vector Resizing.');
  }

  return {
    bankId: bank.bank_id,
    bankVersion: bank.version,
    overallScorePct: overall,
    level,
    levelLabel: levelLabels[level],
    skills,
    concepts,
    misconceptions,
    recommendations,
    correctCount,
    totalQuestions: bank.questions.length,
    codingPassedCount,
    codingTotalCount
  };
};
