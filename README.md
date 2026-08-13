# DevFlow

**AI-Powered Developer Productivity Dashboard**

A React application built with **AI as a development assistant** (Cursor IDE) for the Frontend AI Engineering assignment — Week 3, Foundations.

**Repository:** https://github.com/iqramushtaqk/react-devflow

---

## Live Demo

Run the app locally, then open:

### http://localhost:5173

```bash
git clone https://github.com/iqramushtaqk/react-devflow.git
cd react-devflow
npm install
npm run dev
```

The terminal will show `Local: http://localhost:5173` — open that URL in your browser.

> No sign-up required. Add your own tasks, use the focus timer, and try the AI assistant. All data saves in your browser automatically.

---

## About

**DevFlow** is a developer productivity dashboard that combines tasks, focus timing, code snippets, and AI insights in one place.

- Add, edit, move, and delete your own tasks
- Pomodoro focus timer with session tracking
- Snippet vault with one-click copy
- Built-in AI assistant that reads your live data and gives advice

---

## Features

| Feature | Description |
|---------|-------------|
| **Dashboard** | Stats overview, quick-add tasks, AI insight card |
| **Kanban Board** | To Do → In Progress → Done workflow |
| **Task Management** | Title, description, tag, priority; edit & delete |
| **Pomodoro Timer** | 25/5 sessions with animated progress ring |
| **Snippet Vault** | Save and copy reusable code blocks |
| **AI Assistant** | Context-aware chat powered by your app data |
| **Responsive UI** | Desktop sidebar + mobile navigation |

---

## AI in the App

The **AI Assistant** tab is a core feature:

- Analyzes tasks, focus time, and snippets in real time
- Shows live insights on the Dashboard
- Answers questions like *"What should I work on next?"*
- Quick-prompt buttons for common queries

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI framework |
| Vite 8 | Build tool |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| localStorage | Data persistence |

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

## Assignment Submission

This project meets the Week 3 assignment requirements:

| Requirement | Location |
|-------------|----------|
| Completed React application | This repository |
| Prompts used during development | [PROMPTS.md](./PROMPTS.md) |
| How AI assisted implementation | [REFLECTION.md](./REFLECTION.md) — *How AI Assisted* section |
| Manual improvements & refactoring | [REFLECTION.md](./REFLECTION.md) — *Manual Improvements* section |

### How AI was used to build this app

AI (Cursor IDE) was used to scaffold the project, generate React components, design the AI engine logic, add animations, and draft documentation. Manual review fixed timer bugs, responsive layout, empty states, and task editing. Full details are in [REFLECTION.md](./REFLECTION.md).

---

## Author

**GitHub:** [iqramushtaqk](https://github.com/iqramushtaqk)

---

MIT License — see [LICENSE](./LICENSE)
