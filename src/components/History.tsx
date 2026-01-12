import type { WorkoutLog } from '../types';
import { workouts, workoutEmoji } from '../data/workouts';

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
      <div className="card p-6 text-center">
        <p className="text-slate-400 text-sm">No completed workouts yet</p>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent Workouts</h3>
      <div className="space-y-3">
        {completedLogs.map((log) => {
          const workout = workouts[log.workoutType];
          const dateObj = new Date(log.date + 'T00:00:00');

          return (
            <div key={log.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-xl">{workoutEmoji[log.workoutType]}</span>
              <span className="flex-1 font-medium text-slate-800">{workout.name}</span>
              <span className="text-sm text-slate-500">
                {dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
              <span className="text-sm text-slate-500 font-medium">{log.duration}min</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
