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
    <div className="bg-[#c0c0c0] p-1">
      <div className="text-[10px] font-bold mb-1">{exercise.name}</div>
      <div className="flex flex-wrap gap-1">
        {exerciseLog.sets.map((set, i) => (
          <div key={i} className="flex items-center gap-1 text-[10px]">
            <span className="text-[#808080]">{i + 1}:</span>
            {exercise.trackingType === 'weight-reps' && (
              <>
                <input
                  type="number"
                  placeholder="kg"
                  value={set.weight ?? ''}
                  onChange={(e) => handleSetChange(i, 'weight', e.target.value)}
                  className="win95-input w-10 text-[10px] p-0.5"
                />
                <span>x</span>
                <input
                  type="number"
                  placeholder="reps"
                  value={set.reps ?? ''}
                  onChange={(e) => handleSetChange(i, 'reps', e.target.value)}
                  className="win95-input w-8 text-[10px] p-0.5"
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
                  className="win95-input w-12 text-[10px] p-0.5"
                />
                <span>km</span>
                <input
                  type="number"
                  placeholder="min"
                  value={set.time ? Math.round(set.time / 60) : ''}
                  onChange={(e) => handleSetChange(i, 'time', e.target.value ? String(parseFloat(e.target.value) * 60) : '')}
                  className="win95-input w-10 text-[10px] p-0.5"
                />
                <span>min</span>
              </>
            )}
            {exercise.trackingType === 'time' && (
              <>
                <input
                  type="number"
                  placeholder="min"
                  value={set.time ? Math.round(set.time / 60) : ''}
                  onChange={(e) => handleSetChange(i, 'time', e.target.value ? String(parseFloat(e.target.value) * 60) : '')}
                  className="win95-input w-12 text-[10px] p-0.5"
                />
                <span>min</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
