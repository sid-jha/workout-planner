import type { Exercise, Workout, WorkoutType } from '../types';

export const upperBodyExercises: Exercise[] = [
  {
    id: 'db-bench-press',
    name: 'Dumbbell Bench Press',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'db-shoulder-press',
    name: 'Dumbbell Shoulder Press',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'cable-tricep-pulldown',
    name: 'Cable Tricep Extension Pulldown',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'crunches',
    name: 'Crunches',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
];

export const legDayExercises: Exercise[] = [
  {
    id: 'leg-press',
    name: 'Leg Press',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'leg-extension',
    name: 'Leg Extension',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'calf-raise',
    name: 'Calf Raise',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
];

export const longRunExercises: Exercise[] = [
  {
    id: 'long-run',
    name: 'Long Run',
    sets: { duration45: 1, duration35: 1 },
    trackingType: 'distance',
  },
];

export const intervalRunExercises: Exercise[] = [
  {
    id: 'interval-run',
    name: 'Interval Run',
    sets: { duration45: 1, duration35: 1 },
    trackingType: 'time',
  },
];

export const workouts: Record<WorkoutType, Workout> = {
  'upper-body': {
    type: 'upper-body',
    name: 'Upper Body',
    exercises: upperBodyExercises,
  },
  'leg-day': {
    type: 'leg-day',
    name: 'Leg Day',
    exercises: legDayExercises,
  },
  'long-run': {
    type: 'long-run',
    name: 'Long Run',
    exercises: longRunExercises,
  },
  'interval-run': {
    type: 'interval-run',
    name: 'Interval Run',
    exercises: intervalRunExercises,
  },
};

export const workoutColors: Record<WorkoutType, string> = {
  'upper-body': 'bg-blue-500',
  'leg-day': 'bg-green-500',
  'long-run': 'bg-orange-500',
  'interval-run': 'bg-red-500',
};

export const workoutEmoji: Record<WorkoutType, string> = {
  'upper-body': '',
  'leg-day': '',
  'long-run': '',
  'interval-run': '',
};
