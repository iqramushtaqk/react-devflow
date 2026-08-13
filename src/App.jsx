import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AppProvider } from './context/AppContext'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import TaskBoard from './components/TaskBoard'
import PomodoroTimer from './components/PomodoroTimer'
import SnippetVault from './components/SnippetVault'
import AIAssistant from './components/AIAssistant'

const VIEWS = {
  dashboard: Dashboard,
  tasks: TaskBoard,
  focus: PomodoroTimer,
  snippets: SnippetVault,
  ai: AIAssistant,
}

export default function App() {
  const [view, setView] = useState('dashboard')
  const ActiveView = VIEWS[view]

  return (
    <AppProvider>
      <div className="bg-grid min-h-screen">
        <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-emerald-500/5" />

        <Sidebar active={view} onNavigate={setView} />

        <header className="mb-4 flex items-center gap-2 md:hidden">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-400">
            <span className="text-sm font-bold text-slate-900">⚡</span>
          </div>
          <span className="text-lg font-bold">DevFlow</span>
        </header>

        <main className="relative min-h-screen p-4 pb-20 md:ml-64 md:p-8 md:pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <ActiveView onNavigate={setView} />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </AppProvider>
  )
}
