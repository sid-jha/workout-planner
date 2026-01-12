import { useState, useMemo } from 'react';
import { WeekView } from './components/WeekView';
import { WorkoutLogger } from './components/WorkoutLogger';
import { History } from './components/History';
import { useSchedule } from './hooks/useSchedule';
import { useWorkoutLog } from './hooks/useWorkoutLog';
import type { Duration } from './types';

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [duration, setDuration] = useState<Duration>(45);

  const { schedule } = useSchedule(currentDate);
  const { logs, getOrCreateLog, saveLog, refreshLogs } = useWorkoutLog();

  const selectedDay = useMemo(() => {
    if (!selectedDate) return null;
    return schedule.days.find((d) => d.date === selectedDate);
  }, [selectedDate, schedule]);

  const currentLog = useMemo(() => {
    if (!selectedDay || selectedDay.isRestDay) return null;
    return getOrCreateLog(selectedDay.date, selectedDay.workoutType, duration);
  }, [selectedDay, duration, getOrCreateLog]);

  const handlePrevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
    setSelectedDate(null);
  };

  const handleNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
    setSelectedDate(null);
  };

  const handleSelectDay = (date: string) => {
    setSelectedDate(date);
    const existingLog = logs.find((l) => l.date === date);
    if (existingLog) {
      setDuration(existingLog.duration);
    }
  };

  const handleSaveLog = (log: typeof currentLog) => {
    if (log) {
      saveLog(log);
      refreshLogs();
    }
  };

  const handleCloseLogger = () => {
    setSelectedDate(null);
  };

  const completedCount = logs.filter(l => l.completed).length;

  return (
    <div className="min-h-screen p-4 sm:p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
            Workout Planner
          </h1>
          <p className="text-slate-600">
            Huberman-Optimized Training Protocol
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200">
            <span className="text-sm font-medium text-slate-700">Completed:</span>
            <span className="text-sm font-bold text-green-600">{completedCount}</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <WeekView
            schedule={schedule}
            logs={logs}
            onSelectDay={handleSelectDay}
            selectedDate={selectedDate}
            onPrevWeek={handlePrevWeek}
            onNextWeek={handleNextWeek}
          />

          {selectedDate && selectedDay && !selectedDay.isRestDay && currentLog && (
            <WorkoutLogger
              date={selectedDate}
              workoutType={selectedDay.workoutType}
              initialLog={currentLog}
              onSave={handleSaveLog}
              onClose={handleCloseLogger}
            />
          )}

          <History logs={logs} />
        </div>
      </div>
    </div>
  );
}

export default App;
