import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Pencil, Check, X, ListTodo } from 'lucide-react'
import { useApp } from '../context/AppContext'

const COLUMNS = [
  { id: 'todo', label: 'To Do', accent: 'border-cyan-500/30' },
  { id: 'in-progress', label: 'In Progress', accent: 'border-amber-500/30' },
  { id: 'done', label: 'Done', accent: 'border-emerald-500/30' },
]

const PRIORITIES = ['low', 'medium', 'high']

export default function TaskBoard() {
  const { tasks, addTask, updateTask, moveTask, deleteTask } = useApp()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tag, setTag] = useState('')
  const [priority, setPriority] = useState('medium')
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    addTask(title.trim(), priority, tag.trim() || 'general', description.trim())
    setTitle('')
    setDescription('')
    setTag('')
    setPriority('medium')
  }

  const startEdit = (task) => {
    setEditingId(task.id)
    setEditTitle(task.title)
  }

  const saveEdit = (id) => {
    if (!editTitle.trim()) return
    updateTask(id, { title: editTitle.trim() })
    setEditingId(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Task Board</h2>
        <p className="text-sm text-slate-400">
          Add your own tasks — they save automatically in your browser.
        </p>
      </div>

      <form onSubmit={handleAdd} className="glass space-y-3 rounded-2xl p-5">
        <div className="flex flex-wrap gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title *"
            className="min-w-[200px] flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-cyan-500/50"
          />
          <input
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="Tag (e.g. feature, bugfix)"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-cyan-500/50 sm:w-48"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p} className="bg-slate-900">
                {p}
              </option>
            ))}
          </select>
        </div>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          rows={2}
          className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-cyan-500/50"
        />
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-900"
        >
          <Plus className="h-4 w-4" /> Add Task
        </motion.button>
      </form>

      {tasks.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass flex flex-col items-center rounded-2xl py-16 text-center"
        >
          <ListTodo className="mb-4 h-12 w-12 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-300">No tasks yet</h3>
          <p className="mt-2 max-w-sm text-sm text-slate-500">
            Use the form above to add your first task. Anyone can create and manage their own tasks — no account needed.
          </p>
        </motion.div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          {COLUMNS.map((col, colIndex) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: colIndex * 0.1 }}
              className={`glass rounded-2xl border-t-2 ${col.accent} p-4`}
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold">{col.label}</h3>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs">
                  {tasks.filter((t) => t.status === col.id).length}
                </span>
              </div>

              <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                  {tasks
                    .filter((t) => t.status === col.id)
                    .map((task) => (
                      <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="group rounded-xl border border-white/5 bg-white/5 p-4 transition hover:border-white/10"
                      >
                        <div className="flex items-start gap-2">
                          <div className="min-w-0 flex-1">
                            {editingId === task.id ? (
                              <div className="flex gap-2">
                                <input
                                  value={editTitle}
                                  onChange={(e) => setEditTitle(e.target.value)}
                                  className="flex-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-sm outline-none"
                                  autoFocus
                                />
                                <button onClick={() => saveEdit(task.id)} className="text-emerald-400">
                                  <Check className="h-4 w-4" />
                                </button>
                                <button onClick={() => setEditingId(null)} className="text-slate-500">
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            ) : (
                              <p className="text-sm font-medium">{task.title}</p>
                            )}
                            {task.description && (
                              <p className="mt-1 text-xs leading-relaxed text-slate-500">{task.description}</p>
                            )}
                            <div className="mt-2 flex items-center gap-2">
                              <span className={`rounded-md px-2 py-0.5 text-[10px] font-medium uppercase ${badgeClass(task.priority)}`}>
                                {task.priority}
                              </span>
                              <span className="text-[10px] text-slate-500">{task.tag}</span>
                            </div>
                          </div>
                          <div className="flex gap-1 opacity-0 transition group-hover:opacity-100">
                            <button onClick={() => startEdit(task)} className="text-slate-500 hover:text-cyan-400">
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button onClick={() => deleteTask(task.id)} className="text-slate-500 hover:text-red-400">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1">
                          {COLUMNS.filter((c) => c.id !== col.id).map((c) => (
                            <button
                              key={c.id}
                              onClick={() => moveTask(task.id, c.id)}
                              className="rounded-lg bg-white/5 px-2 py-1 text-[10px] text-slate-400 transition hover:bg-white/10 hover:text-white"
                            >
                              → {c.label}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                </AnimatePresence>

                {tasks.filter((t) => t.status === col.id).length === 0 && (
                  <p className="py-6 text-center text-xs text-slate-600">No tasks here</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

function badgeClass(priority) {
  if (priority === 'high') return 'bg-red-500/20 text-red-400'
  if (priority === 'medium') return 'bg-amber-500/20 text-amber-400'
  return 'bg-slate-500/20 text-slate-400'
}
