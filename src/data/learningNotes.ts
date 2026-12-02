import { LearningNote, ModuleId } from '../types';
import { FOUNDATIONS_NOTES } from './notes/foundationsNotes';
import { ARRAYS_NOTES } from './notes/arraysNotes';
import { LINKED_LISTS_NOTES } from './notes/linkedListsNotes';
import { STACKS_NOTES } from './notes/stacksNotes';
import { QUEUES_NOTES } from './notes/queuesNotes';

export const LEARNING_NOTES: LearningNote[] = [
  ...FOUNDATIONS_NOTES,
  ...ARRAYS_NOTES,
  ...LINKED_LISTS_NOTES,
  ...STACKS_NOTES,
  ...QUEUES_NOTES
];

export const getNoteById = (id: string): LearningNote | undefined => {
  if (id === 'D01-A01' || id === 'A01') {
    return LEARNING_NOTES.find((n) => n.id === 'A01' || n.id === 'D01-A01');
  }
  return LEARNING_NOTES.find((n) => n.id === id);
};

export const getNotesByCategory = (category: 'fundamental' | 'core_dsa'): LearningNote[] => {
  return LEARNING_NOTES.filter((n) => n.category === category);
};

export const getNotesByModule = (moduleId: ModuleId): LearningNote[] => {
  return LEARNING_NOTES.filter((n) => n.moduleId === moduleId);
};
