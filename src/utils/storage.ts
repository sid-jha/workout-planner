import type { WorkoutLog } from '../types';

const STORAGE_KEY = 'workout-planner-logs';

export function getWorkoutLogs(): WorkoutLog[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveWorkoutLog(log: WorkoutLog): void {
  const logs = getWorkoutLogs();
  const existingIndex = logs.findIndex((l) => l.id === log.id);

  if (existingIndex >= 0) {
    logs[existingIndex] = log;
  } else {
    logs.push(log);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

export function getWorkoutLogByDate(date: string): WorkoutLog | undefined {
  const logs = getWorkoutLogs();
  return logs.find((log) => log.date === date);
}

export function deleteWorkoutLog(id: string): void {
  const logs = getWorkoutLogs().filter((log) => log.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
