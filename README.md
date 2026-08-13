# DevFlow

### AI-Powered Developer Productivity Dashboard

A modern React application for managing tasks, focus sessions, code snippets, and AI-driven productivity insights — built in a single unified workspace.

<br />

[![Live Demo](https://img.shields.io/badge/Live_Demo-Try_Now-22d3ee?style=for-the-badge)](https://devflow-react-ai.netlify.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-emerald?style=flat-square)](LICENSE)

---

## Live Demo

**Open the app instantly in your browser — no download or installation required.**

### 👉 [https://devflow-react-ai.netlify.app/](https://devflow-react-ai.netlify.app/)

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
├── App.jsx                  # Root layout & view routing
├── context/AppContext.jsx   # Global state management
├── hooks/useLocalStorage.js # Browser storage hook
├── utils/aiEngine.js        # AI insight & response logic
└── components/
    ├── Sidebar.jsx          # Navigation
    ├── Dashboard.jsx        # Home view
    ├── TaskBoard.jsx        # Kanban board
    ├── PomodoroTimer.jsx    # Focus timer
    ├── SnippetVault.jsx     # Code snippets
    └── AIAssistant.jsx      # AI chat panel
```

---

## Development Documentation

| Document | Description |
|----------|-------------|
| [PROMPTS.md](./PROMPTS.md) | Prompts used during AI-assisted development |
| [REFLECTION.md](./REFLECTION.md) | How AI assisted the build and manual improvements made |

---

## License

This project is licensed under the [MIT License](./LICENSE).

---

**[Try DevFlow Live](https://devflow-react-ai.netlify.app/)**

Built with React, Vite, and Tailwind CSS.
