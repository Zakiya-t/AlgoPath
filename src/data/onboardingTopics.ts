import { ModuleId, OnboardingConfidence, OnboardingLevel } from '../types';

export interface OnboardingTopicDef {
  id: string;
  title: string;
  subtitle: string;
  moduleId: ModuleId;
  noteIds: string[];
  defaultStartNoteId: string;
  conceptNodeId: string;
}

export const ONBOARDING_LEVEL_OPTIONS: {
  id: OnboardingLevel;
  title: string;
  description: string;
  badge: string;
}[] = [
  {
    id: 'fresher',
    title: 'New to C++ / Beginner',
    description:
      "I'm completely new to C++ & DSA and want to start from scratch at Foundations.",
    badge: 'Fresher'
  },
  {
    id: 'familiar',
    title: 'Familiar',
    description:
      'I know basic C++ syntax or some DSA concepts, and need structured learning.',
    badge: 'Foundations'
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    description:
      'I understand most basic concepts and have solved some problems.',
    badge: 'Intermediate'
  },
  {
    id: 'advanced',
    title: 'Advanced',
    description:
      'I know DSA well and want to strengthen problem-solving and patterns.',
    badge: 'Advanced'
  }
];

export const ONBOARDING_TOPICS: OnboardingTopicDef[] = [
  {
    id: 'fundamentals',
    title: 'Programming Fundamentals',
    subtitle: 'C++ basics, variables, conditionals, loops, functions, pointers & structs',
    moduleId: 'foundations',
    noteIds: ['F01', 'F02', 'F03', 'F04', 'F05', 'F06', 'F07'],
    defaultStartNoteId: 'F01',
    conceptNodeId: 'F01'
  },
  {
    id: 'complexity',
    title: 'Time and Space Complexity',
    subtitle: 'Asymptotic Big-O growth, loop complexity & auxiliary space analysis',
    moduleId: 'foundations',
    noteIds: ['F04', 'A01', 'A02'],
    defaultStartNoteId: 'A01',
    conceptNodeId: 'F04'
  },
  {
    id: 'arrays',
    title: 'Arrays',
    subtitle: 'Memory layout, operations, rotations, subarrays & prefix/suffix sums',
    moduleId: 'arrays',
    noteIds: ['A01', 'A03', 'A04', 'A06'],
    defaultStartNoteId: 'A01',
    conceptNodeId: 'D01-A01'
  },
  {
    id: 'strings',
    title: 'Strings',
    subtitle: 'Character arrays, std::string handling, palindromes & pattern matching',
    moduleId: 'arrays',
    noteIds: ['A05'],
    defaultStartNoteId: 'A05',
    conceptNodeId: 'A02-TP'
  },
  {
    id: 'searching',
    title: 'Searching Algorithms',
    subtitle: 'Linear Search, Binary Search O(log N) & search space bounds',
    moduleId: 'arrays',
    noteIds: ['A02'],
    defaultStartNoteId: 'A02',
    conceptNodeId: 'A01-BS'
  },
  {
    id: 'sorting',
    title: 'Sorting Algorithms',
    subtitle: 'Bubble, Selection, Insertion, Merge & Quick Sort concepts & complexity',
    moduleId: 'arrays',
    noteIds: ['A03', 'A05'],
    defaultStartNoteId: 'A03',
    conceptNodeId: 'A01-BS'
  },
  {
    id: 'two_pointers',
    title: 'Two Pointers and Sliding Window',
    subtitle: 'Opposite/same-direction pointers, fixed & variable windows, basic hashing',
    moduleId: 'arrays',
    noteIds: ['A05'],
    defaultStartNoteId: 'A05',
    conceptNodeId: 'A02-TP'
  },
  {
    id: 'linked_lists',
    title: 'Linked Lists',
    subtitle: 'Singly, Doubly & Circular linked lists, traversal & pointer manipulation',
    moduleId: 'linked-lists',
    noteIds: ['LL01', 'LL02', 'LL03', 'LL04', 'LL05'],
    defaultStartNoteId: 'LL01',
    conceptNodeId: 'D02-L01'
  },
  {
    id: 'stacks',
    title: 'Stacks',
    subtitle: 'LIFO arrays/lists, expression conversion, recursion & monotonic stack',
    moduleId: 'stacks',
    noteIds: ['ST01', 'ST02', 'ST03', 'ST04', 'ST05', 'ST06'],
    defaultStartNoteId: 'ST01',
    conceptNodeId: 'D03-S01'
  },
  {
    id: 'queues',
    title: 'Queues',
    subtitle: 'Linear, Circular Queues, Deques, Priority Queues & BFS applications',
    moduleId: 'queues',
    noteIds: ['Q01', 'Q02', 'Q03', 'Q04', 'Q05', 'Q06'],
    defaultStartNoteId: 'Q01',
    conceptNodeId: 'D04-Q01'
  }
];

export const CONFIDENCE_OPTIONS: {
  id: OnboardingConfidence;
  label: string;
  score: number;
}[] = [
  {
    id: 'needs_revision',
    label: 'I know the basics, but need revision',
    score: 40
  },
  {
    id: 'can_implement',
    label: 'I understand the concepts and can implement them',
    score: 65
  },
  {
    id: 'solve_basic',
    label: 'I can solve basic problems independently',
    score: 85
  },
  {
    id: 'solve_complex',
    label: 'I can solve complex problems and apply patterns',
    score: 95
  }
];
