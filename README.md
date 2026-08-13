<div align="center">

# ⚡ DevFlow

### AI-Powered Developer Productivity Dashboard

Plan tasks, stay focused, save snippets, and get smart insights — all in one place.

<br />

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Try_Now-22d3ee?style=for-the-badge)](https://iqramushtaqk.github.io/react-devflow/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](LICENSE)

<br />

### [**→ Open Live App — No Download Required ←**](https://iqramushtaqk.github.io/react-devflow/)

<br />

[Live Demo](https://iqramushtaqk.github.io/react-devflow/) · [Features](#-features) · [Screenshots](#-preview) · [Tech Stack](#-tech-stack) · [Documentation](#-documentation)

<br />

<img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=400&fit=crop&q=80" alt="DevFlow — Developer Productivity Dashboard" width="100%" style="border-radius: 12px;" />

</div>

---

## 🚀 Live Demo

**Try DevFlow instantly in your browser — no installation, no sign-up.**

<table align="center">
  <tr>
    <td align="center">
      <a href="https://iqramushtaqk.github.io/react-devflow/">
        <img src="https://img.shields.io/badge/Open_Live_App-iqramushtaqk.github.io%2Freact--devflow-0a0a0f?style=for-the-badge&labelColor=22d3ee&color=0a0a0f" alt="Live Demo" />
      </a>
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong><a href="https://iqramushtaqk.github.io/react-devflow/">https://iqramushtaqk.github.io/react-devflow/</a></strong>
    </td>
  </tr>
</table>

> Click the link above to open the full app. Add your own tasks, start a focus timer, and explore the AI assistant — everything runs in the browser.

---

## 📖 About

**DevFlow** is a modern productivity dashboard built for developers. Instead of juggling separate apps for tasks, timers, and code snippets, DevFlow brings everything together in a single, polished interface.

- **No account required** — open the app and start working immediately
- **Add your own tasks** — create, edit, move, and delete tasks with priorities and tags
- **Data stays local** — everything saves automatically in your browser via localStorage
- **AI-powered insights** — get personalized productivity advice based on your real activity

---

## ✨ Features

| | Feature | Description |
|---|---------|-------------|
| 📊 | **Dashboard** | Overview with live stats — tasks completed, focus time, active work |
| 📋 | **Kanban Board** | Three-column workflow: To Do → In Progress → Done |
| ➕ | **Task Management** | Add tasks with title, description, tag, and priority; edit inline |
| ⏱️ | **Pomodoro Timer** | 25-minute focus sessions with animated progress ring |
| 💾 | **Snippet Vault** | Save and copy reusable code blocks in one click |
| 🤖 | **AI Assistant** | Context-aware chat that reads your tasks and suggests next steps |
| 💡 | **Smart Insights** | Live analysis — detects context switching and backlog overload |
| 📱 | **Responsive** | Full desktop layout + mobile bottom navigation |

---

## 🖼 Preview

| Dashboard | Task Board | AI Assistant |
|:---------:|:----------:|:------------:|
| Stats, quick-add tasks, AI insight card | Kanban columns with priorities & tags | Chat with contextual productivity advice |

**[→ View the live app to explore all features](https://iqramushtaqk.github.io/react-devflow/)**

---

## 🤖 AI Assistant

DevFlow includes a built-in productivity coach powered by your live app data:

- Analyzes your **tasks**, **focus sessions**, and **snippets** in real time
- Surfaces actionable insights on the Dashboard
- Answers questions like *"What should I work on next?"*
- Detects patterns: context switching, large backlogs, focus streaks

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 19](https://react.dev/) | UI framework |
| [Vite 8](https://vitejs.dev/) | Build tool & dev server |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations & transitions |
| [Lucide React](https://lucide.dev/) | Icon library |
| localStorage | Client-side data persistence |

---

## 🏃 Run Locally

Want to run it on your machine?

```bash
git clone https://github.com/iqramushtaqk/react-devflow.git
cd react-devflow
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 📁 Project Structure

```
src/
├── App.jsx                  # Root layout & routing
├── context/AppContext.jsx   # Global state + localStorage
├── hooks/useLocalStorage.js # Persistent storage hook
├── utils/aiEngine.js        # AI insight & response engine
└── components/
    ├── Sidebar.jsx          # Navigation
    ├── Dashboard.jsx        # Home view + quick-add
    ├── TaskBoard.jsx        # Kanban board
    ├── PomodoroTimer.jsx    # Focus timer
    ├── SnippetVault.jsx     # Code snippets
    └── AIAssistant.jsx      # AI chat panel
```

---

## 📄 Documentation

| Document | Description |
|----------|-------------|
| [PROMPTS.md](./PROMPTS.md) | Prompts used during AI-assisted development |
| [REFLECTION.md](./REFLECTION.md) | How AI helped build the app + manual improvements |

---

## 📜 License

This project is open source under the [MIT License](LICENSE).

---

<div align="center">

**[🚀 Try DevFlow Live](https://iqramushtaqk.github.io/react-devflow/)** · [Report Issue](https://github.com/iqramushtaqk/react-devflow/issues) · [View Source](https://github.com/iqramushtaqk/react-devflow)

<br />

Built with React, Vite & Tailwind CSS

</div>
