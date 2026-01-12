export type WorkoutType = 'push' | 'pull' | 'legs' | 'cardio-long' | 'cardio-hiit';
export type Duration = 45 | 35;
export type TrackingType = 'weight-reps' | 'time' | 'distance';

export interface Exercise {
  id: string;
  name: string;
  sets: { duration45: number; duration35: number };
  trackingType: TrackingType;
}

export interface Workout {
  type: WorkoutType;
  name: string;
  exercises: Exercise[];
}

export interface SetLog {
  reps?: number;
  weight?: number;
  time?: number;      // seconds (for runs)
  distance?: number;  // miles (for runs)
}

export interface ExerciseLog {
  exerciseId: string;
  sets: SetLog[];
}

export interface WorkoutLog {
  id: string;
  date: string;  // ISO date string YYYY-MM-DD
  workoutType: WorkoutType;
  duration: Duration;
  exercises: ExerciseLog[];
  completed: boolean;
  notes?: string;
}

export interface ScheduledWorkout {
  date: string;  // ISO date string YYYY-MM-DD
  dayOfWeek: number;  // 0 = Sunday, 6 = Saturday
  workoutType: WorkoutType;
  isRestDay: boolean;
}

export interface WeekSchedule {
  weekStart: string;  // ISO date of Sunday
  days: ScheduledWorkout[];
}
