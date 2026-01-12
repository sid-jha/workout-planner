import type { Exercise, Workout, WorkoutType } from '../types';

// Push Day: Chest, Shoulders, Triceps
// Focus on pressing movements and shoulder work
export const pushExercises: Exercise[] = [
  {
    id: 'db-bench-press',
    name: 'Dumbbell Bench Press',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'overhead-press',
    name: 'Overhead Dumbbell Press',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'incline-db-press',
    name: 'Incline Dumbbell Press',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'lateral-raises',
    name: 'Lateral Raises',
    sets: { duration45: 3, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'tricep-dips',
    name: 'Tricep Dips',
    sets: { duration45: 3, duration35: 3 },
    trackingType: 'weight-reps',
  },
];

// Pull Day: Back, Biceps, Rear Delts
// Focus on pulling movements and back development
export const pullExercises: Exercise[] = [
  {
    id: 'pull-ups',
    name: 'Pull-ups / Lat Pulldown',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'db-rows',
    name: 'Dumbbell Rows',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'face-pulls',
    name: 'Face Pulls',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'bicep-curls',
    name: 'Bicep Curls',
    sets: { duration45: 3, duration35: 3 },
    trackingType: 'weight-reps',
  },
];

// Legs: Full Lower Body + Core
// Compound movements for legs plus core work
export const legExercises: Exercise[] = [
  {
    id: 'leg-press',
    name: 'Leg Press / Squats',
    sets: { duration45: 4, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'rdl',
    name: 'Romanian Deadlift',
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
    sets: { duration45: 3, duration35: 3 },
    trackingType: 'weight-reps',
  },
  {
    id: 'core-work',
    name: 'Planks / Hanging Knee Raises',
    sets: { duration45: 3, duration35: 3 },
    trackingType: 'weight-reps',
  },
];

// Zone 2 Cardio: Long steady-state endurance
export const cardioLongExercises: Exercise[] = [
  {
    id: 'zone2-cardio',
    name: 'Zone 2 Cardio (60-70% Max HR)',
    sets: { duration45: 1, duration35: 1 },
    trackingType: 'distance',
  },
];

// HIIT: High-intensity interval training
export const cardioHiitExercises: Exercise[] = [
  {
    id: 'hiit',
    name: 'HIIT Training',
    sets: { duration45: 1, duration35: 1 },
    trackingType: 'time',
  },
];

export const workouts: Record<WorkoutType, Workout> = {
  'push': {
    type: 'push',
    name: 'Push Day',
    exercises: pushExercises,
  },
  'pull': {
    type: 'pull',
    name: 'Pull Day',
    exercises: pullExercises,
  },
  'legs': {
    type: 'legs',
    name: 'Leg Day',
    exercises: legExercises,
  },
  'cardio-long': {
    type: 'cardio-long',
    name: 'Zone 2 Cardio',
    exercises: cardioLongExercises,
  },
  'cardio-hiit': {
    type: 'cardio-hiit',
    name: 'HIIT',
    exercises: cardioHiitExercises,
  },
};

export const workoutColors: Record<WorkoutType, string> = {
  'push': 'bg-blue-600',
  'pull': 'bg-indigo-600',
  'legs': 'bg-green-600',
  'cardio-long': 'bg-orange-500',
  'cardio-hiit': 'bg-red-600',
};

export const workoutEmoji: Record<WorkoutType, string> = {
  'push': '💪',
  'pull': '🔙',
  'legs': '🦵',
  'cardio-long': '🏃',
  'cardio-hiit': '⚡',
};
