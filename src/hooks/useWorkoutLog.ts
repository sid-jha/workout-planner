import { useState, useEffect, useCallback } from 'react';
import type { WorkoutLog, WorkoutType, Duration, ExerciseLog } from '../types';
import { getWorkoutLogs, saveWorkoutLog, getWorkoutLogByDate, generateId } from '../utils/storage';
import { workouts } from '../data/workouts';

export function useWorkoutLog() {
  const [logs, setLogs] = useState<WorkoutLog[]>([]);

  useEffect(() => {
    setLogs(getWorkoutLogs());
  }, []);

  const refreshLogs = useCallback(() => {
    setLogs(getWorkoutLogs());
  }, []);

  const getLogForDate = useCallback((date: string): WorkoutLog | undefined => {
    return logs.find((log) => log.date === date);
  }, [logs]);

  const createNewLog = useCallback((
    date: string,
    workoutType: WorkoutType,
    duration: Duration
  ): WorkoutLog => {
    const workout = workouts[workoutType];
    const exercises: ExerciseLog[] = workout.exercises.map((exercise) => {
      const numSets = duration === 45 ? exercise.sets.duration45 : exercise.sets.duration35;
      return {
        exerciseId: exercise.id,
        sets: Array(numSets).fill(null).map(() => ({})),
      };
    });

    return {
      id: generateId(),
      date,
      workoutType,
      duration,
      exercises,
      completed: false,
    };
  }, []);

  const saveLog = useCallback((log: WorkoutLog) => {
    saveWorkoutLog(log);
    refreshLogs();
  }, [refreshLogs]);

  const getOrCreateLog = useCallback((
    date: string,
    workoutType: WorkoutType,
    duration: Duration
  ): WorkoutLog => {
    const existing = getWorkoutLogByDate(date);
    if (existing) {
      // If duration changed, update the sets
      if (existing.duration !== duration) {
        const workout = workouts[existing.workoutType];
        const updatedExercises: ExerciseLog[] = workout.exercises.map((exercise) => {
          const existingExercise = existing.exercises.find((e) => e.exerciseId === exercise.id);
          const numSets = duration === 45 ? exercise.sets.duration45 : exercise.sets.duration35;

          if (existingExercise) {
            // Adjust sets to match new duration
            const currentSets = [...existingExercise.sets];
            while (currentSets.length < numSets) {
              currentSets.push({});
            }
            return {
              exerciseId: exercise.id,
              sets: currentSets.slice(0, numSets),
            };
          }

          return {
            exerciseId: exercise.id,
            sets: Array(numSets).fill(null).map(() => ({})),
          };
        });

        return {
          ...existing,
          duration,
          exercises: updatedExercises,
        };
      }
      return existing;
    }
    return createNewLog(date, workoutType, duration);
  }, [createNewLog]);

  const getHistory = useCallback((workoutType?: WorkoutType): WorkoutLog[] => {
    let filtered = logs.filter((log) => log.completed);
    if (workoutType) {
      filtered = filtered.filter((log) => log.workoutType === workoutType);
    }
    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [logs]);

  return {
    logs,
    getLogForDate,
    createNewLog,
    saveLog,
    getOrCreateLog,
    getHistory,
    refreshLogs,
  };
}
