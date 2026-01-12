import type { Exercise, ExerciseLog, SetLog } from '../types';

interface ExerciseRowProps {
  exercise: Exercise;
  exerciseLog: ExerciseLog;
  onChange: (updatedLog: ExerciseLog) => void;
}

export function ExerciseRow({ exercise, exerciseLog, onChange }: ExerciseRowProps) {
  const handleSetChange = (setIndex: number, field: keyof SetLog, value: string) => {
    const numValue = value === '' ? undefined : parseFloat(value);
    const updatedSets = [...exerciseLog.sets];
    updatedSets[setIndex] = { ...updatedSets[setIndex], [field]: numValue };
    onChange({ ...exerciseLog, sets: updatedSets });
  };

  return (
    <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
      <div className="text-sm font-semibold text-slate-800 mb-3">{exercise.name}</div>
      <div className="flex flex-wrap gap-3">
        {exerciseLog.sets.map((set, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <span className="text-slate-500 font-medium min-w-[1.5rem]">Set {i + 1}:</span>
            {exercise.trackingType === 'weight-reps' && (
              <>
                <input
                  type="number"
                  placeholder="kg"
                  value={set.weight ?? ''}
                  onChange={(e) => handleSetChange(i, 'weight', e.target.value)}
                  className="input w-16 text-sm"
                />
                <span className="text-slate-400">×</span>
                <input
                  type="number"
                  placeholder="reps"
                  value={set.reps ?? ''}
                  onChange={(e) => handleSetChange(i, 'reps', e.target.value)}
                  className="input w-14 text-sm"
                />
              </>
            )}
            {exercise.trackingType === 'distance' && (
              <>
                <input
                  type="number"
                  step="0.1"
                  placeholder="km"
                  value={set.distance ?? ''}
                  onChange={(e) => handleSetChange(i, 'distance', e.target.value)}
                  className="input w-20 text-sm"
                />
                <span className="text-slate-500">km</span>
                <input
                  type="number"
                  placeholder="min"
                  value={set.time ? Math.round(set.time / 60) : ''}
                  onChange={(e) => handleSetChange(i, 'time', e.target.value ? String(parseFloat(e.target.value) * 60) : '')}
                  className="input w-16 text-sm"
                />
                <span className="text-slate-500">min</span>
              </>
            )}
            {exercise.trackingType === 'time' && (
              <>
                <input
                  type="number"
                  placeholder="min"
                  value={set.time ? Math.round(set.time / 60) : ''}
                  onChange={(e) => handleSetChange(i, 'time', e.target.value ? String(parseFloat(e.target.value) * 60) : '')}
                  className="input w-20 text-sm"
                />
                <span className="text-slate-500">min</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
