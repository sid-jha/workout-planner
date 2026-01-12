import type { WeekSchedule, WorkoutLog } from '../types';
import { dayNames } from '../hooks/useSchedule';
import { workouts } from '../data/workouts';

const colors: Record<string, string> = {
  'upper-body': '#000080',
  'leg-day': '#008000',
  'long-run': '#cc6600',
  'interval-run': '#cc0000',
};

interface WeekViewProps {
  schedule: WeekSchedule;
  logs: WorkoutLog[];
  onSelectDay: (date: string) => void;
  selectedDate: string | null;
  onPrevWeek: () => void;
  onNextWeek: () => void;
}

export function WeekView({
  schedule,
  logs,
  onSelectDay,
  selectedDate,
  onPrevWeek,
  onNextWeek,
}: WeekViewProps) {
  const today = new Date().toISOString().split('T')[0];

  const formatWeekRange = () => {
    const start = new Date(schedule.weekStart);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  };

  return (
    <div className="win95-sunken p-2">
      {/* Navigation */}
      <div className="flex items-center justify-between mb-2">
        <button onClick={onPrevWeek} className="win95-button !p-1 !min-w-0 text-xs">&lt;</button>
        <span className="text-xs font-bold">{formatWeekRange()}</span>
        <button onClick={onNextWeek} className="win95-button !p-1 !min-w-0 text-xs">&gt;</button>
      </div>

      {/* Week Grid */}
      <div className="grid grid-cols-7 gap-1">
        {schedule.days.map((day, i) => {
          const log = logs.find((l) => l.date === day.date);
          const isToday = day.date === today;
          const isSelected = day.date === selectedDate;
          const workout = day.isRestDay ? null : workouts[day.workoutType];

          return (
            <button
              key={day.date}
              onClick={() => !day.isRestDay && onSelectDay(day.date)}
              disabled={day.isRestDay}
              className={`p-1 text-center ${!day.isRestDay && 'cursor-pointer'} ${isSelected && 'outline outline-2 outline-black'}`}
            >
              <div className={`text-[10px] ${isToday ? 'text-[#cc0000] font-bold' : 'text-[#808080]'}`}>
                {dayNames[i]}
              </div>
              <div className={`text-xs ${isToday ? 'font-bold' : ''}`}>
                {new Date(day.date).getDate()}
              </div>
              {day.isRestDay ? (
                <div className="h-8 flex items-center justify-center text-[9px] text-[#808080]">
                  REST
                </div>
              ) : (
                <div
                  className="h-8 flex items-center justify-center text-white text-[8px] font-bold relative"
                  style={{ background: colors[day.workoutType] }}
                >
                  {workout?.name.split(' ')[0]}
                  {log?.completed && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#00ff00] text-black text-[8px] flex items-center justify-center">
                      ✓
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
