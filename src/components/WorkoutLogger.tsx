import { useState, useEffect } from 'react';
import type { WorkoutLog, Duration, ExerciseLog, WorkoutType } from '../types';
import { workouts } from '../data/workouts';
import { DurationToggle } from './DurationToggle';
import { ExerciseRow } from './ExerciseRow';

const colors: Record<WorkoutType, string> = {
  'upper-body': '#000080',
  'leg-day': '#008000',
  'long-run': '#cc6600',
  'interval-run': '#cc0000',
};

interface WorkoutLoggerProps {
  date: string;
  workoutType: WorkoutType;
  initialLog: WorkoutLog;
  onSave: (log: WorkoutLog) => void;
  onClose: () => void;
}

export function WorkoutLogger({
  date,
  workoutType,
  initialLog,
  onSave,
  onClose,
}: WorkoutLoggerProps) {
  const [log, setLog] = useState<WorkoutLog>(initialLog);
  const workout = workouts[workoutType];

  useEffect(() => {
    setLog(initialLog);
  }, [initialLog]);

  const handleDurationChange = (duration: Duration) => {
    const updatedExercises: ExerciseLog[] = workout.exercises.map((exercise) => {
      const existingExercise = log.exercises.find((e) => e.exerciseId === exercise.id);
      const numSets = duration === 45 ? exercise.sets.duration45 : exercise.sets.duration35;

      if (existingExercise) {
        const currentSets = [...existingExercise.sets];
        while (currentSets.length < numSets) {
          currentSets.push({});
        }
        return { exerciseId: exercise.id, sets: currentSets.slice(0, numSets) };
      }
      return { exerciseId: exercise.id, sets: Array(numSets).fill({}) };
    });

    setLog({ ...log, duration, exercises: updatedExercises });
  };

  const handleExerciseChange = (updatedExercise: ExerciseLog) => {
    const updatedExercises = log.exercises.map((e) =>
      e.exerciseId === updatedExercise.exerciseId ? updatedExercise : e
    );
    setLog({ ...log, exercises: updatedExercises });
  };

  const handleComplete = () => {
    onSave({ ...log, completed: true });
    onClose();
  };

  const dateObj = new Date(date + 'T00:00:00');

  return (
    <div className="win95-raised">
      <div className="win95-titlebar text-xs" style={{ background: colors[workoutType] }}>
        <span>{workout.name} - {dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
        <button onClick={onClose} className="ml-auto win95-button !min-w-0 !p-0 w-4 h-4 text-[10px]">x</button>
      </div>

      <div className="bg-[#c0c0c0] p-2 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px]">Duration:</span>
          <DurationToggle duration={log.duration} onChange={handleDurationChange} />
        </div>

        <div className="win95-sunken p-2 space-y-2 max-h-64 overflow-y-auto">
          {workout.exercises.map((exercise) => {
            const exerciseLog = log.exercises.find((e) => e.exerciseId === exercise.id);
            if (!exerciseLog) return null;
            return (
              <ExerciseRow
                key={exercise.id}
                exercise={exercise}
                exerciseLog={exerciseLog}
                onChange={handleExerciseChange}
              />
            );
          })}
        </div>

        <button onClick={handleComplete} className="win95-button arnold-button w-full py-1 text-xs">
          COMPLETE
        </button>

        {log.completed && (
          <div className="text-center text-[10px] text-[#008000] font-bold">Done!</div>
        )}
      </div>
    </div>
  );
}
