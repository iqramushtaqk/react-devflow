import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Clock, Flame, ListTodo, Sparkles, Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { generateInsight } from '../utils/aiEngine'

const STAT_CARDS = [
  { key: 'done', label: 'Completed', icon: CheckCircle2, color: 'from-emerald-500 to-teal-500' },
  { key: 'inProgress', label: 'In Progress', icon: Flame, color: 'from-amber-500 to-orange-500' },
  { key: 'todo', label: 'To Do', icon: ListTodo, color: 'from-cyan-500 to-blue-500' },
  { key: 'focus', label: 'Focus Time', icon: Clock, color: 'from-violet-500 to-purple-500' },
]

export default function Dashboard({ onNavigate }) {
  const { stats, focusMinutes, tasks, snippets, sessionsToday } = useApp()
  const insight = generateInsight({ tasks, focusMinutes, sessionsToday, snippets })

  const values = {
    done: stats.done,
    inProgress: stats.inProgress,
    todo: stats.todo,
    focus: `${Math.floor(focusMinutes / 60)}h ${focusMinutes % 60}m`,
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-2"
      >
        <h2 className="text-3xl font-bold tracking-tight">
          Good {getGreeting()}, <span className="gradient-text">Developer</span>
        </h2>
        <p className="text-slate-400">Your productivity command center — add tasks, focus, save snippets & get AI insights.</p>
      </motion.div>

      <QuickAddTask onNavigate={onNavigate} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STAT_CARDS.map(({ key, label, icon: Icon, color }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass glow rounded-2xl p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-2 text-3xl font-bold">{values[key]}</p>
              </div>
              <div className={`rounded-xl bg-gradient-to-br ${color} p-2.5`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass glow rounded-2xl border border-cyan-500/20 p-6"
      >
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-cyan-400" />
          <h3 className="font-semibold">AI Insight</h3>
          <span className="rounded-full bg-cyan-500/10 px-2 py-0.5 text-[10px] font-medium uppercase text-cyan-400">
            Live analysis
          </span>
        </div>
        <p className="text-lg font-medium text-slate-200">{insight.title}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{insight.body}</p>
        {insight.action && (
          <p className="mt-3 text-sm text-cyan-400/90">→ {insight.action}</p>
        )}
        <button
          onClick={() => onNavigate('ai')}
          className="mt-4 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:opacity-90"
        >
          Ask AI Assistant
        </button>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-2">
        <RecentTasks onNavigate={onNavigate} />
        <QuickActions onNavigate={onNavigate} />
      </div>
    </div>
  )
}

function QuickAddTask({ onNavigate }) {
  const { addTask } = useApp()
  const [title, setTitle] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    addTask(title.trim())
    setTitle('')
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass flex flex-wrap items-center gap-3 rounded-2xl p-4"
    >
      <Plus className="hidden h-5 w-5 text-cyan-400 sm:block" />
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Quick add a task..."
        className="min-w-[180px] flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-cyan-500/50"
      />
      <button
        type="submit"
        className="rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-900"
      >
        Add
      </button>
      <button
        type="button"
        onClick={() => onNavigate('tasks')}
        className="text-xs text-slate-500 hover:text-cyan-400"
      >
        Full editor →
      </button>
    </motion.form>
  )
}

function RecentTasks({ onNavigate }) {
  const { tasks } = useApp()
  const recent = tasks.filter((t) => t.status !== 'done').slice(0, 4)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass rounded-2xl p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">Active Tasks</h3>
        <button onClick={() => onNavigate('tasks')} className="text-xs text-cyan-400 hover:underline">
          View all
        </button>
      </div>
      <div className="space-y-3">
        {recent.length === 0 ? (
          <p className="py-4 text-center text-sm text-slate-500">
            No active tasks. Add one above or on the Tasks page.
          </p>
        ) : (
          recent.map((task) => (
            <div key={task.id} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3">
              <span className={`h-2 w-2 rounded-full ${priorityColor(task.priority)}`} />
              <span className="flex-1 truncate text-sm">{task.title}</span>
              <span className="text-xs capitalize text-slate-500">{task.status.replace('-', ' ')}</span>
            </div>
          ))
        )}
      </div>
    </motion.div>
  )
}

function QuickActions({ onNavigate }) {
  const actions = [
    { label: 'Start Focus Session', view: 'focus', gradient: 'from-violet-500 to-purple-600' },
    { label: 'Open AI Assistant', view: 'ai', gradient: 'from-cyan-500 to-emerald-500' },
    { label: 'Browse Snippets', view: 'snippets', gradient: 'from-amber-500 to-orange-500' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="mb-4 font-semibold">Quick Actions</h3>
      <div className="space-y-3">
        {actions.map(({ label, view, gradient }) => (
          <button
            key={view}
            onClick={() => onNavigate(view)}
            className={`w-full rounded-xl bg-gradient-to-r ${gradient} px-4 py-3 text-left text-sm font-semibold text-white transition hover:opacity-90`}
          >
            {label}
          </button>
        ))}
      </div>
    </motion.div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 18) return 'afternoon'
  return 'evening'
}

function priorityColor(p) {
  if (p === 'high') return 'bg-red-400'
  if (p === 'medium') return 'bg-amber-400'
  return 'bg-slate-500'
}
