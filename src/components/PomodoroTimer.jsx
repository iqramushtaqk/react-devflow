import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw, Coffee } from 'lucide-react'
import { useApp } from '../context/AppContext'

const WORK = 25 * 60
const BREAK = 5 * 60

export default function PomodoroTimer() {
  const { completePomodoro, focusMinutes, sessionsToday } = useApp()
  const [seconds, setSeconds] = useState(WORK)
  const [running, setRunning] = useState(false)
  const [mode, setMode] = useState('work')
  const intervalRef = useRef(null)

  const total = mode === 'work' ? WORK : BREAK
  const progress = ((total - seconds) / total) * 100

  const tick = useCallback(() => {
    setSeconds((s) => {
      if (s <= 1) {
        setRunning(false)
        if (mode === 'work') {
          completePomodoro(25)
          setMode('break')
          return BREAK
        }
        setMode('work')
        return WORK
      }
      return s - 1
    })
  }, [mode, completePomodoro])

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(tick, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, tick])

  const reset = () => {
    setRunning(false)
    setMode('work')
    setSeconds(WORK)
  }

  const toggle = () => setRunning((r) => !r)

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')

  return (
    <div className="mx-auto max-w-lg space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Focus Timer</h2>
        <p className="text-sm text-slate-400">Pomodoro technique — 25 min work, 5 min break.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass glow relative flex flex-col items-center rounded-3xl p-10"
      >
        <div className="absolute top-6 flex gap-2">
          <ModePill active={mode === 'work'} label="Work" icon={Play} />
          <ModePill active={mode === 'break'} label="Break" icon={Coffee} />
        </div>

        <div className="relative my-8">
          <svg className="h-56 w-56 -rotate-90" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
            <motion.circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="url(#timerGrad)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={565}
              animate={{ strokeDashoffset: 565 - (565 * progress) / 100 }}
              transition={{ duration: 0.5 }}
            />
            <defs>
              <linearGradient id="timerGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              key={`${mm}${ss}`}
              initial={{ opacity: 0.5, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="font-mono text-5xl font-bold tracking-wider"
            >
              {mm}:{ss}
            </motion.span>
            <span className="mt-2 text-sm capitalize text-slate-500">{mode} session</span>
          </div>
        </div>

        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggle}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-8 py-3 font-semibold text-slate-900"
          >
            {running ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            {running ? 'Pause' : 'Start'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={reset}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium"
          >
            <RotateCcw className="h-4 w-4" /> Reset
          </motion.button>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-4">
        <StatBox label="Today's Focus" value={`${Math.floor(focusMinutes / 60)}h ${focusMinutes % 60}m`} />
        <StatBox label="Sessions" value={sessionsToday} />
      </div>
    </div>
  )
}

function ModePill({ active, label, icon: Icon }) {
  return (
    <span
      className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
        active ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-500'
      }`}
    >
      <Icon className="h-3 w-3" /> {label}
    </span>
  )
}

function StatBox({ label, value }) {
  return (
    <div className="glass rounded-xl p-4 text-center">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-bold">{value}</p>
    </div>
  )
}
