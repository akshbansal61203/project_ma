# Mini Habit Tracker - Backend (Node.js + Express)

## What’s included
- A simple CRUD API for habit tracking.
- JSON-file based persistence (src/data/habits.json).
- Routes:
  - POST /api/habits       — create habit
  - GET  /api/habits       — list habits
  - PATCH /api/habits/:id/complete — mark as completed (today)
  - DELETE /api/habits/:id — delete habit
  - POST /api/suggest-habits — (mocked) return 3 suggestions

## Setup
1. Clone or unzip the project.
2. Run `npm install` to install dependencies.
3. Start the server: `npm start`
4. Server runs at: `http://localhost:3000/api`

## Notes / Assumptions
- Persistence is a local JSON file (src/data/habits.json).
- `lastCompleted` stored as YYYY-MM-DD string.
- The AI suggestions endpoint is mocked (no external API keys).

## Time taken
- ~ 30-60 minutes (estimate for building and packaging).

