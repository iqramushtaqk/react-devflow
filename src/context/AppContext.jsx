import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const AppContext = createContext(null)

const DEFAULT_TASKS = []

const DEFAULT_SNIPPETS = []

export function AppProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage('devflow-tasks', DEFAULT_TASKS)
  const [snippets, setSnippets] = useLocalStorage('devflow-snippets', DEFAULT_SNIPPETS)
  const [focusMinutes, setFocusMinutes] = useLocalStorage('devflow-focus-minutes', 0)
  const [sessionsToday, setSessionsToday] = useLocalStorage('devflow-sessions', 0)
  const [lastSessionDate, setLastSessionDate] = useLocalStorage('devflow-session-date', '')
  const [chatHistory, setChatHistory] = useLocalStorage('devflow-ai-chat', [])

  const stats = useMemo(() => {
    const todo = tasks.filter((t) => t.status === 'todo').length
    const inProgress = tasks.filter((t) => t.status === 'in-progress').length
    const done = tasks.filter((t) => t.status === 'done').length
    return { todo, inProgress, done, total: tasks.length }
  }, [tasks])

  const addTask = (title, priority = 'medium', tag = 'general', description = '') => {
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title,
        description,
        status: 'todo',
        priority,
        tag: tag || 'general',
        createdAt: Date.now(),
      },
    ])
  }

  const updateTask = (id, updates) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)))
  }

  const moveTask = (id, status) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const addSnippet = (title, code, language = 'javascript') => {
    setSnippets((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title, code, language },
    ])
  }

  const deleteSnippet = (id) => {
    setSnippets((prev) => prev.filter((s) => s.id !== id))
  }

  const completePomodoro = (minutes = 25) => {
    const today = new Date().toDateString()
    if (lastSessionDate !== today) {
      setSessionsToday(1)
      setLastSessionDate(today)
      setFocusMinutes(minutes)
    } else {
      setSessionsToday((n) => n + 1)
      setFocusMinutes((m) => m + minutes)
    }
  }

  const addChatMessage = (role, content) => {
    setChatHistory((prev) => [...prev, { id: crypto.randomUUID(), role, content, time: Date.now() }])
  }

  const clearChat = () => setChatHistory([])

  const value = {
    tasks,
    snippets,
    focusMinutes,
    sessionsToday,
    chatHistory,
    stats,
    addTask,
    updateTask,
    moveTask,
    deleteTask,
    addSnippet,
    deleteSnippet,
    completePomodoro,
    addChatMessage,
    clearChat,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
