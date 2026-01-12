import type { Duration } from '../types';

interface DurationToggleProps {
  duration: Duration;
  onChange: (duration: Duration) => void;
}

export function DurationToggle({ duration, onChange }: DurationToggleProps) {
  return (
    <div className="flex gap-1">
      <button
        onClick={() => onChange(35)}
        className={`win95-button !p-1 !min-w-0 text-[10px] ${duration === 35 ? 'arnold-button' : ''}`}
      >
        35m
      </button>
      <button
        onClick={() => onChange(45)}
        className={`win95-button !p-1 !min-w-0 text-[10px] ${duration === 45 ? 'arnold-button' : ''}`}
      >
        45m
      </button>
    </div>
  );
}
