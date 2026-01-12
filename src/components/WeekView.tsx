import type { WeekSchedule, WorkoutLog } from '../types';
import { dayNames } from '../hooks/useSchedule';
import { workouts, workoutEmoji } from '../data/workouts';

const colors: Record<string, string> = {
  'push': 'bg-blue-600',
  'pull': 'bg-indigo-600',
  'legs': 'bg-green-600',
  'cardio-long': 'bg-orange-500',
  'cardio-hiit': 'bg-red-600',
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
    <div className="card p-6">
      {/* Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onPrevWeek}
          className="btn-secondary px-4 py-2 text-sm"
        >
          ← Previous
        </button>
        <span className="text-base font-semibold text-slate-700">{formatWeekRange()}</span>
        <button
          onClick={onNextWeek}
          className="btn-secondary px-4 py-2 text-sm"
        >
          Next →
        </button>
      </div>

      {/* Week Grid */}
      <div className="grid grid-cols-7 gap-3">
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
              className={`
                p-3 text-center rounded-lg transition-all
                ${!day.isRestDay ? 'hover:shadow-md cursor-pointer' : 'opacity-50'}
                ${isSelected ? 'ring-2 ring-blue-500 shadow-lg' : 'border border-slate-200'}
                ${isToday ? 'bg-blue-50' : 'bg-white'}
              `}
            >
              <div className={`text-xs font-medium mb-1 ${isToday ? 'text-blue-600' : 'text-slate-500'}`}>
                {dayNames[i]}
              </div>
              <div className={`text-lg font-semibold mb-2 ${isToday ? 'text-blue-600' : 'text-slate-700'}`}>
                {new Date(day.date).getDate()}
              </div>
              {day.isRestDay ? (
                <div className="h-12 flex items-center justify-center">
                  <span className="text-xs text-slate-400 font-medium">Rest</span>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className={`h-12 flex flex-col items-center justify-center text-white rounded-md ${colors[day.workoutType]} relative`}>
                    <span className="text-xl">{workoutEmoji[day.workoutType]}</span>
                    <span className="text-[10px] font-medium">{workout?.name}</span>
                    {log?.completed && (
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 text-white text-xs flex items-center justify-center rounded-full shadow-md">
                        ✓
                      </span>
                    )}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
