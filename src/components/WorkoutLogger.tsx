import { useState, useEffect } from 'react';
import type { WorkoutLog, Duration, ExerciseLog, WorkoutType } from '../types';
import { workouts, workoutEmoji } from '../data/workouts';
import { DurationToggle } from './DurationToggle';
import { ExerciseRow } from './ExerciseRow';

const colors: Record<WorkoutType, string> = {
  'push': 'bg-blue-600',
  'pull': 'bg-indigo-600',
  'legs': 'bg-green-600',
  'cardio-long': 'bg-orange-500',
  'cardio-hiit': 'bg-red-600',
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
    <div className="card overflow-hidden">
      <div className={`${colors[workoutType]} text-white px-6 py-4 flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">{workoutEmoji[workoutType]}</span>
          <div>
            <h2 className="text-lg font-semibold">{workout.name}</h2>
            <p className="text-sm opacity-90">
              {dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:bg-white hover:bg-opacity-20 rounded-full w-8 h-8 flex items-center justify-center transition-all"
        >
          ✕
        </button>
      </div>

      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700">Workout Duration:</span>
          <DurationToggle duration={log.duration} onChange={handleDurationChange} />
        </div>

        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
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

        <button onClick={handleComplete} className="btn-success w-full py-3 text-base font-semibold">
          Complete Workout
        </button>

        {log.completed && (
          <div className="text-center text-sm text-green-600 font-medium">
            ✓ Workout completed!
          </div>
        )}
      </div>
    </div>
  );
}
