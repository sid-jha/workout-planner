import { useMemo } from 'react';
import type { ScheduledWorkout, WeekSchedule, WorkoutType } from '../types';

/**
 * Schedule based on Huberman Lab's Foundational Fitness Protocol:
 * - Zone 2 cardio to start week (Sunday)
 * - Leg day needs 48+ hours before HIIT (legs used indirectly)
 * - Upper body can be trained twice per week with 3-4 days between
 * - HIIT (intervals) comes after leg recovery
 *
 * Final schedule (5 days):
 * - Sunday: Long Run (Zone 2 endurance)
 * - Monday: Rest
 * - Tuesday: Upper Body
 * - Wednesday: Leg Day
 * - Thursday: Rest
 * - Friday: Interval Run (HIIT)
 * - Saturday: Upper Body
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
  // Huberman-inspired schedule
  const scheduleMap: Record<number, WorkoutType | null> = {
    0: 'long-run',      // Sunday - Zone 2 cardio to start week
    1: null,            // Monday - Rest (recovery from cardio)
    2: 'upper-body',    // Tuesday - Upper body strength
    3: 'leg-day',       // Wednesday - Leg day
    4: null,            // Thursday - Rest (48hr before HIIT)
    5: 'interval-run',  // Friday - HIIT (legs recovered)
    6: 'upper-body',    // Saturday - Upper body (4 days after Tuesday)
  };

  const days: ScheduledWorkout[] = [];

  for (let i = 0; i < 7; i++) {
    const date = addDays(weekStart, i);
    const workoutType = scheduleMap[i];

    days.push({
      date: formatDate(date),
      dayOfWeek: i,
      workoutType: workoutType || 'upper-body',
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
