import type { Duration } from '../types';

interface DurationToggleProps {
  duration: Duration;
  onChange: (duration: Duration) => void;
}

export function DurationToggle({ duration, onChange }: DurationToggleProps) {
  return (
    <div className="inline-flex bg-slate-100 rounded-lg p-1 gap-1">
      <button
        onClick={() => onChange(35)}
        className={`
          px-4 py-1.5 rounded-md text-sm font-medium transition-all
          ${duration === 35
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
          }
        `}
      >
        35 min
      </button>
      <button
        onClick={() => onChange(45)}
        className={`
          px-4 py-1.5 rounded-md text-sm font-medium transition-all
          ${duration === 45
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
          }
        `}
      >
        45 min
      </button>
    </div>
  );
}
