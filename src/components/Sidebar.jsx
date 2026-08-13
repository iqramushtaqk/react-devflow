import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Kanban,
  Timer,
  Code2,
  Sparkles,
  Zap,
} from 'lucide-react'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, short: 'Home' },
  { id: 'tasks', label: 'Tasks', icon: Kanban, short: 'Tasks' },
  { id: 'focus', label: 'Focus', icon: Timer, short: 'Focus' },
  { id: 'snippets', label: 'Snippets', icon: Code2, short: 'Code' },
  { id: 'ai', label: 'AI Assistant', icon: Sparkles, short: 'AI', highlight: true },
]

export default function Sidebar({ active, onNavigate }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-full w-64 flex-col border-r border-white/5 bg-[#0a0a0f]/90 backdrop-blur-xl md:flex">
        <Brand />
        <NavList active={active} onNavigate={onNavigate} />
        <Footer />
      </aside>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-white/5 bg-[#0a0a0f]/95 px-2 py-2 backdrop-blur-xl md:hidden">
        {NAV.map(({ id, icon: Icon, short, highlight }) => {
          const isActive = active === id
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] ${
                isActive ? 'text-cyan-400' : 'text-slate-500'
              }`}
            >
              <Icon className={`h-5 w-5 ${highlight && !isActive ? 'text-cyan-500/60' : ''}`} />
              {short}
            </button>
          )
        })}
      </nav>
    </>
  )
}

function Brand() {
  return (
    <div className="flex items-center gap-3 border-b border-white/5 px-6 py-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400">
        <Zap className="h-5 w-5 text-slate-900" />
      </div>
      <div>
        <h1 className="text-lg font-bold tracking-tight">DevFlow</h1>
        <p className="text-xs text-slate-500">Productivity OS</p>
      </div>
    </div>
  )
}

function NavList({ active, onNavigate }) {
  return (
    <nav className="flex-1 space-y-1 p-4">
      {NAV.map(({ id, label, icon: Icon, highlight }) => {
        const isActive = active === id
        return (
          <motion.button
            key={id}
            onClick={() => onNavigate(id)}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            className={`relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-white/10 text-white'
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 ring-1 ring-cyan-500/20"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <Icon className={`relative h-4 w-4 ${highlight ? 'text-cyan-400' : ''}`} />
            <span className="relative">{label}</span>
            {highlight && (
              <span className="relative ml-auto rounded-full bg-cyan-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                AI
              </span>
            )}
          </motion.button>
        )
      })}
    </nav>
  )
}

function Footer() {
  return (
    <div className="border-t border-white/5 p-4">
      <div className="glass rounded-xl p-4">
        <p className="text-xs font-medium text-slate-300">Stay focused. Ship faster.</p>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
          DevFlow v1.0 · All data stored locally
        </p>
      </div>
    </div>
  )
}
