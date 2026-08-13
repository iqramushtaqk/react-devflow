# DevFlow

### AI-Powered Developer Productivity Dashboard

A modern React application for managing tasks, focus sessions, code snippets, and AI-driven productivity insights — built in a single unified workspace.

---

## Live Demo

**Open the app instantly in your browser — no download or installation required.**

https://devflow-react-ai.netlify.app/

Add your own tasks, start a focus timer, save code snippets, and chat with the AI assistant. Everything saves automatically in your browser.

---

## Overview

DevFlow helps developers stay organized without switching between multiple tools. Manage a Kanban task board, run Pomodoro focus sessions, store reusable code snippets, and receive contextual AI advice — all from one polished interface.

- **Instant access** — use the live demo link above from any device
- **Personal workspace** — add, edit, and organize your own tasks
- **No account needed** — data persists locally in your browser
- **AI-powered** — smart insights based on your real activity
- **Fully responsive** — works on desktop and mobile

---

## Features

| Module | Description |
|--------|-------------|
| **Dashboard** | Overview with live stats, quick task entry, and AI insight card |
| **Task Board** | Kanban workflow — To Do, In Progress, Done |
| **Task Management** | Create tasks with title, description, tag, and priority; edit or remove anytime |
| **Focus Timer** | Pomodoro sessions (25 min work / 5 min break) with animated progress ring |
| **Snippet Vault** | Save and copy frequently used code blocks |
| **AI Assistant** | Chat interface that analyzes your tasks and suggests what to focus on next |

---

## AI Assistant

DevFlow includes an integrated AI productivity coach that works with your live data:

- Reads your current tasks, focus time, and saved snippets
- Surfaces actionable insights on the Dashboard
- Responds to natural language questions
- Detects patterns like context switching and backlog overload

---

## Tech Stack

| Technology | Role |
|------------|------|
| React 19 | Component-based UI |
| Vite 8 | Development server & build tooling |
| Tailwind CSS 4 | Utility-first styling |
| Framer Motion | Page transitions & micro-animations |
| Lucide React | Icon system |
| localStorage | Client-side data persistence |

---

## Project Structure

```
src/
├── App.jsx
├── context/AppContext.jsx
├── hooks/useLocalStorage.js
├── utils/aiEngine.js
└── components/
    ├── Sidebar.jsx
    ├── Dashboard.jsx
    ├── TaskBoard.jsx
    ├── PomodoroTimer.jsx
    ├── SnippetVault.jsx
    └── AIAssistant.jsx
```

---

## Development Documentation

| Document | Description |
|----------|-------------|
| PROMPTS.md | Prompts used during AI-assisted development |
| REFLECTION.md | How AI assisted the build and manual improvements made |

---

## License

MIT License

---

Built with React, Vite, and Tailwind CSS.
