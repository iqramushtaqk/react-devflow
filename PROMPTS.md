# Prompts Used During Development

All prompts sent to **Cursor AI** while building DevFlow. This documents the AI-assisted development process for the Frontend AI Engineering assignment.

---

## 1. Project Setup

```
Create a React + Vite project with Tailwind CSS 4, Framer Motion, and Lucide icons.
Set up a dark theme with glassmorphism design — cyan/emerald accent colors.
Configure vite for GitHub Pages deployment with base path /react-devflow/
```

---

## 2. App Architecture

```
Build a developer productivity dashboard called DevFlow with these views:
- Dashboard with stats cards and AI insight panel
- Kanban task board (todo, in-progress, done) with add/delete/move
- Pomodoro timer with animated SVG progress ring
- Snippet vault with copy-to-clipboard
- AI Assistant chat panel

Use React Context for global state and localStorage for persistence.
Keep the file structure minimal — one context, one hook, one utils file, six components.
Start with an empty task list so any user can add their own tasks.
```

---

## 3. Dashboard Component

```
Create a Dashboard component with:
- Animated stat cards (completed, in progress, todo, focus time)
- An AI Insight card that calls generateInsight() from aiEngine.js
- Quick-add task form on the dashboard
- Recent tasks list and quick action buttons
- Framer Motion stagger animations on load
- Gradient text heading with time-based greeting
```

---

## 4. Task Board

```
Build a Kanban task board with three columns: To Do, In Progress, Done.
Each task has title, optional description, priority (low/medium/high), and tag.
Include a form to add tasks and buttons to move tasks between columns.
Allow editing and deleting tasks. Show empty state when no tasks exist.
Use AnimatePresence for smooth enter/exit animations on task cards.
```

---

## 5. Pomodoro Timer

```
Create a Pomodoro timer component with:
- 25-minute work / 5-minute break cycles
- Animated SVG circular progress ring using Framer Motion
- Start, pause, reset controls
- On work session complete, increment focus minutes and session count in context
- Display today's total focus time and session count
```

---

## 6. AI Engine

```
Create an aiEngine.js utility that analyzes the user's live app data:
- tasks array, focusMinutes, sessionsToday, snippets array

Functions needed:
- generateInsight() — returns contextual productivity advice
- getAIResponse(input, context) — parses user questions and returns smart answers
- getQuickPrompts() — returns suggested chat prompts

Detect patterns like: empty board, too many in-progress tasks, large backlog, long focus streaks.
Simulate AI response delay in the chat UI for realism.
```

---

## 7. AI Assistant Panel

```
Build an AI Assistant chat component with:
- Message bubbles for user and assistant roles
- Typing indicator with animated dots
- Quick prompt chips at the top
- Auto-scroll to latest message
- Persist chat history in localStorage
- Welcome message on first visit with current AI insight
- "Integrated" badge to show AI is a core feature
```

---

## 8. Sidebar & Navigation

```
Create a sidebar with animated active indicator (layoutId spring animation).
Highlight the AI Assistant nav item with a badge.
Add mobile bottom navigation bar for small screens.
Include a footer with app version and tagline.
```

---

## 9. Deployment

```
Add a GitHub Actions workflow to build and deploy to GitHub Pages.
Set GITHUB_PAGES=true during build so vite uses the correct base path.
```

---

## 10. General App + Assignment Balance

```
Make the app general-purpose — anyone can use it and add their own tasks.
Keep assignment documentation in PROMPTS.md and REFLECTION.md only.
Do not brand the app UI with assignment-specific text.
Add task creation with title, description, tag, and priority fields.
```
