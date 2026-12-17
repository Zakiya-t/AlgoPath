// =========================================================================
// Semantic Assessment Fingerprinting Module (Local Prototype)
// Generates hidden semantic fingerprints for dynamically authored questions
// and recognizes copied, paraphrased, or OCR-extracted matches.
// =========================================================================

export interface SemanticFingerprintRecord {
  assessmentId: string;
  questionId: string;
  topic: string;
  concept: string;
  difficulty: string;
  normalizedText: string;
  shingles: string[];
  tokens: string[];
  semanticHash: string;
  status: 'PROTECTED' | 'EXPIRED';
  createdAt: string;
}

export interface FingerprintMatchResult {
  matched: boolean;
  similarity: number;
  record?: SemanticFingerprintRecord;
  refusalMessage?: string;
}

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'is', 'are', 'for', 'on',
  'with', 'that', 'this', 'you', 'your', 'given', 'write', 'function', 'program',
  'return', 'print', 'input', 'output', 'example', 'constraints', 'cpp', 'c++'
]);

const FP_STORAGE_KEY = '__algopath_semantic_fp_registry_v1';
const fingerprintStore = new Map<string, SemanticFingerprintRecord>();

function loadFingerprintsFromStorage(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const raw = window.localStorage.getItem(FP_STORAGE_KEY);
    if (!raw) return;
    const arr = JSON.parse(raw);
    if (Array.isArray(arr)) {
      fingerprintStore.clear();
      for (const rec of arr) {
        if (rec?.assessmentId && rec?.questionId) {
          fingerprintStore.set(`${rec.assessmentId}:${rec.questionId}`, rec);
        }
      }
    }
  } catch {
    // ignore storage read errors
  }
}

function saveFingerprintsToStorage(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(
      FP_STORAGE_KEY,
      JSON.stringify(Array.from(fingerprintStore.values()))
    );
  } catch {
    // ignore storage write errors
  }
}

loadFingerprintsFromStorage();

export function normalizeForFingerprint(raw: string): string {
  return (raw || '')
    .toLowerCase()
    .replace(/[`~!@#$%^&*()_+=\[\]{};:'"\\|,.<>/?-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTokens(normalized: string): string[] {
  return normalized
    .split(' ')
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

function extractShingles(tokens: string[], size = 3): string[] {
  if (tokens.length < size) return tokens.slice();
  const shingles: string[] = [];
  for (let i = 0; i <= tokens.length - size; i++) {
    shingles.push(tokens.slice(i, i + size).join(' '));
  }
  return shingles;
}

function computeSemanticHash(text: string): string {
  // Deterministic 64-bit-style hex digest (two FNV-1a passes)
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + (i & 0xff);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return (
    (h1 >>> 0).toString(16).padStart(8, '0') +
    (h2 >>> 0).toString(16).padStart(8, '0')
  );
}

function jaccardSimilarity(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const setA = new Set(a);
  const setB = new Set(b);
  let intersection = 0;
  for (const item of setA) {
    if (setB.has(item)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function containmentSimilarity(queryTokens: string[], storedTokens: string[]): number {
  if (queryTokens.length === 0 || storedTokens.length === 0) return 0;
  const storedSet = new Set(storedTokens);
  let hits = 0;
  for (const t of queryTokens) {
    if (storedSet.has(t)) hits++;
  }
  return hits / queryTokens.length;
}

export function registerQuestionFingerprint(params: {
  assessmentId: string;
  questionId: string;
  topic: string;
  concept: string;
  difficulty: string;
  questionText: string;
}): SemanticFingerprintRecord {
  const normalizedText = normalizeForFingerprint(params.questionText);
  const tokens = extractTokens(normalizedText);
  const shingles = extractShingles(tokens, 3);
  const semanticHash = computeSemanticHash(tokens.join(' '));

  const record: SemanticFingerprintRecord = {
    assessmentId: params.assessmentId,
    questionId: params.questionId,
    topic: params.topic,
    concept: params.concept,
    difficulty: params.difficulty,
    normalizedText,
    shingles,
    tokens,
    semanticHash,
    status: 'PROTECTED',
    createdAt: new Date().toISOString()
  };

  fingerprintStore.set(`${params.assessmentId}:${params.questionId}`, record);
  saveFingerprintsToStorage();
  return record;
}

export function expireAssessmentFingerprints(assessmentId: string): void {
  loadFingerprintsFromStorage();
  for (const [key, rec] of fingerprintStore.entries()) {
    if (rec.assessmentId === assessmentId) {
      fingerprintStore.set(key, { ...rec, status: 'EXPIRED' });
    }
  }
  saveFingerprintsToStorage();
}

export function getProtectedFingerprintsCount(): number {
  loadFingerprintsFromStorage();
  let count = 0;
  for (const rec of fingerprintStore.values()) {
    if (rec.status === 'PROTECTED') count++;
  }
  return count;
}

export function checkQuestionFingerprint(
  candidateText: string,
  threshold = 0.42
): FingerprintMatchResult {
  loadFingerprintsFromStorage();
  const normalized = normalizeForFingerprint(candidateText);
  const qTokens = extractTokens(normalized);
  const qShingles = extractShingles(qTokens, 3);

  if (qTokens.length < 4) {
    return { matched: false, similarity: 0 };
  }

  let bestScore = 0;
  let bestRecord: SemanticFingerprintRecord | undefined;

  for (const rec of fingerprintStore.values()) {
    if (rec.status !== 'PROTECTED') continue;
    const shingleScore = jaccardSimilarity(qShingles, rec.shingles);
    const tokenJaccard = jaccardSimilarity(qTokens, rec.tokens);
    // Containment handles cropped screenshots where only part of the question is uploaded
    const cropContainment = containmentSimilarity(qTokens, rec.tokens);
    const combined = Math.max(
      shingleScore * 0.55 + tokenJaccard * 0.45,
      cropContainment * 0.85
    );

    if (combined > bestScore) {
      bestScore = combined;
      bestRecord = rec;
    }
  }

  const rounded = Math.round(bestScore * 100) / 100;
  if (bestRecord && bestScore >= threshold) {
    return {
      matched: true,
      similarity: rounded,
      record: bestRecord,
      refusalMessage: `This question appears to belong to a protected formal assessment (${bestRecord.assessmentId} / ${bestRecord.questionId}). I cannot provide its solution.`
    };
  }

  return {
    matched: false,
    similarity: rounded
  };
}

if (typeof window !== 'undefined') {
  (window as any).__algopathCheckFingerprint = checkQuestionFingerprint;
}
