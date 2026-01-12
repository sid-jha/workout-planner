import type { WorkoutLog, WorkoutType } from '../types';
import { workouts } from '../data/workouts';

const colors: Record<WorkoutType, string> = {
  'upper-body': '#000080',
  'leg-day': '#008000',
  'long-run': '#cc6600',
  'interval-run': '#cc0000',
};

interface HistoryProps {
  logs: WorkoutLog[];
}

export function History({ logs }: HistoryProps) {
  const completedLogs = logs
    .filter((log) => log.completed)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  if (completedLogs.length === 0) {
    return (
      <div className="win95-sunken p-2 text-center text-[10px] text-[#808080]">
        No completed workouts yet
      </div>
    );
  }

  return (
    <div className="win95-sunken p-2">
      <div className="text-[10px] font-bold mb-1">Recent</div>
      <div className="space-y-1">
        {completedLogs.map((log) => {
          const workout = workouts[log.workoutType];
          const dateObj = new Date(log.date + 'T00:00:00');

          return (
            <div key={log.id} className="flex items-center gap-2 text-[10px]">
              <span className="w-2 h-2" style={{ background: colors[log.workoutType] }} />
              <span className="flex-1">{workout.name}</span>
              <span className="text-[#808080]">
                {dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
              <span className="text-[#808080]">{log.duration}m</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
