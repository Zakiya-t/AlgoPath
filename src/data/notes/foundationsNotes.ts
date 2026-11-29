import { LearningNote } from '../../types';
import { F01_NOTE } from './f01Note';
import { F02_TO_F04_NOTES } from './f02ToF04Notes';
import { F05_TO_F07_NOTES } from './f05ToF07Notes';

export const FOUNDATIONS_NOTES: LearningNote[] = [
  F01_NOTE,
  ...F02_TO_F04_NOTES,
  ...F05_TO_F07_NOTES
];
