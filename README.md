# DevFlow

**AI-Powered Developer Productivity Dashboard**

Plan tasks, stay focused, save snippets, and get smart insights — all in one place.

---

## Live Demo

**Try the app instantly — no download or sign-up required:**

### https://iqramushtaqk.github.io/react-devflow/

[![Open Live App](https://img.shields.io/badge/Open_Live_App-Click_Here-22d3ee?style=for-the-badge)](https://iqramushtaqk.github.io/react-devflow/)

---

## About

**DevFlow** is a modern productivity dashboard built for developers. Instead of juggling separate apps for tasks, timers, and code snippets, DevFlow brings everything together in a single, polished interface.

- **No account required** — open the app and start working immediately
- **Add your own tasks** — create, edit, move, and delete tasks with priorities and tags
- **Data stays local** — everything saves automatically in your browser
- **AI-powered insights** — personalized productivity advice based on your activity

**Quick links:** [Live Demo](https://iqramushtaqk.github.io/react-devflow/) · [Features](#features) · [Preview](#preview) · [Tech Stack](#tech-stack) · [Documentation](#documentation) · [Run Locally](#run-locally)

---

## Features

| Feature | Description |
|---------|-------------|
| **Dashboard** | Live stats — tasks completed, focus time, active work |
| **Kanban Board** | Three-column workflow: To Do → In Progress → Done |
| **Task Management** | Add tasks with title, description, tag, and priority |
| **Pomodoro Timer** | 25-minute focus sessions with animated progress ring |
| **Snippet Vault** | Save and copy reusable code blocks in one click |
| **AI Assistant** | Context-aware chat that reads your tasks and suggests next steps |
| **Smart Insights** | Detects context switching and backlog overload |
| **Responsive** | Desktop sidebar + mobile bottom navigation |

---

## Preview

| Dashboard | Task Board | AI Assistant |
|-----------|------------|--------------|
| Stats, quick-add tasks, AI insight | Kanban with priorities & tags | Contextual productivity chat |

**[Open the live app to explore all features →](https://iqramushtaqk.github.io/react-devflow/)**

---

## AI Assistant

DevFlow includes a built-in productivity coach powered by your live app data:

- Analyzes your **tasks**, **focus sessions**, and **snippets** in real time
- Surfaces actionable insights on the Dashboard
- Answers questions like *"What should I work on next?"*
- Detects patterns: context switching, large backlogs, focus streaks

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 19](https://react.dev/) | UI framework |
| [Vite 8](https://vitejs.dev/) | Build tool |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [Lucide React](https://lucide.dev/) | Icons |
| localStorage | Data persistence |

---

## Run Locally

```bash
git clone https://github.com/iqramushtaqk/react-devflow.git
cd react-devflow
npm install
npm run dev
```

Open http://localhost:5173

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

## Documentation

| Document | Link |
|----------|------|
| Prompts used during development | [PROMPTS.md](https://github.com/iqramushtaqk/react-devflow/blob/main/PROMPTS.md) |
| AI reflection & manual improvements | [REFLECTION.md](https://github.com/iqramushtaqk/react-devflow/blob/main/REFLECTION.md) |

---

## License

MIT License — see [LICENSE](https://github.com/iqramushtaqk/react-devflow/blob/main/LICENSE)

---

**[Try DevFlow Live](https://iqramushtaqk.github.io/react-devflow/)** · [View Source](https://github.com/iqramushtaqk/react-devflow) · [Report Issue](https://github.com/iqramushtaqk/react-devflow/issues)

Built with React, Vite & Tailwind CSS
