# Workout Planner

Win95-inspired workout planner and logger with a weekly schedule based on the
Huberman Foundational Fitness Protocol.

## Features
- Auto-generated weekly schedule with built-in rest days
- Log workouts with per-set tracking and completion state
- Duration toggle (35 or 45 minutes) that adjusts set counts
- History panel and localStorage persistence

## Tech stack
- React + Vite + TypeScript
- Tailwind CSS

## Getting started
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Data and storage
Workouts are defined in `src/data/workouts.ts`. Logs are stored in localStorage
under the `workout-planner-logs` key.
