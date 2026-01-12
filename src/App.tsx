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
    <div className="min-h-screen p-2 sm:p-4" style={{ background: '#008080' }}>
      <div className="max-w-2xl mx-auto win95-raised">
        {/* Title Bar */}
        <div className="win95-titlebar px-2">
          <span className="text-xs sm:text-sm">TOTAL BODY WORKOUT.exe</span>
          <div className="ml-auto flex gap-0.5">
            <button className="win95-button !min-w-0 !p-0 w-4 h-4 text-[10px]">_</button>
            <button className="win95-button !min-w-0 !p-0 w-4 h-4 text-[10px]">x</button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-[#c0c0c0] p-3 space-y-3">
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

        {/* Status Bar */}
        <div className="bg-[#c0c0c0] border-t border-[#808080] px-2 py-1 text-[10px] flex gap-1">
          <div className="win95-sunken px-2 flex-1">Ready</div>
          <div className="win95-sunken px-2">Completed: {completedCount}</div>
        </div>
      </div>
    </div>
  );
}

export default App;
