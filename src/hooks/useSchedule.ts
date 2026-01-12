import { useMemo } from 'react';
import type { ScheduledWorkout, WeekSchedule, WorkoutType } from '../types';

/**
 * Schedule based on Huberman Lab's Foundational Fitness Protocol:
 * - Zone 2 cardio to start week (Sunday)
 * - Push/Pull split for upper body (better recovery, hit muscles 2x/week)
 * - Legs once per week with compound movements
 * - HIIT after proper recovery
 * - 48+ hours between leg day and HIIT
 *
 * Final schedule (5 workout days):
 * - Sunday: Zone 2 Cardio (long, steady-state)
 * - Monday: Rest
 * - Tuesday: Push Day (Chest, Shoulders, Triceps)
 * - Wednesday: Leg Day (Quads, Hamstrings, Calves, Core)
 * - Thursday: Rest
 * - Friday: HIIT (High-intensity intervals)
 * - Saturday: Pull Day (Back, Biceps, Rear Delts)
 */

function getWeekStart(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function generateWeekSchedule(weekStart: Date): WeekSchedule {
  // Huberman-optimized Push/Pull/Legs schedule
  const scheduleMap: Record<number, WorkoutType | null> = {
    0: 'cardio-long',   // Sunday - Zone 2 cardio to start week
    1: null,            // Monday - Rest (recovery)
    2: 'push',          // Tuesday - Push day (chest, shoulders, triceps)
    3: 'legs',          // Wednesday - Leg day (full lower body + core)
    4: null,            // Thursday - Rest (48hr recovery before HIIT)
    5: 'cardio-hiit',   // Friday - HIIT (legs recovered)
    6: 'pull',          // Saturday - Pull day (back, biceps)
  };

  const days: ScheduledWorkout[] = [];

  for (let i = 0; i < 7; i++) {
    const date = addDays(weekStart, i);
    const workoutType = scheduleMap[i];

    days.push({
      date: formatDate(date),
      dayOfWeek: i,
      workoutType: workoutType || 'push',
      isRestDay: workoutType === null,
    });
  }

  return {
    weekStart: formatDate(weekStart),
    days,
  };
}

export function useSchedule(currentDate: Date = new Date()) {
  const schedule = useMemo(() => {
    const weekStart = getWeekStart(currentDate);
    return generateWeekSchedule(weekStart);
  }, [currentDate.toDateString()]);

  const goToWeek = (offset: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + offset * 7);
    return newDate;
  };

  return {
    schedule,
    goToWeek,
    currentWeekStart: getWeekStart(currentDate),
  };
}

export const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const fullDayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
