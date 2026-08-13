import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Copy, Check, Trash2, Code2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function SnippetVault() {
  const { snippets, addSnippet, deleteSnippet } = useApp()
  const [title, setTitle] = useState('')
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('javascript')
  const [copied, setCopied] = useState(null)

  const handleAdd = (e) => {
    e.preventDefault()
    if (!title.trim() || !code.trim()) return
    addSnippet(title.trim(), code.trim(), language)
    setTitle('')
    setCode('')
  }

  const copy = async (id, text) => {
    await navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Snippet Vault</h2>
        <p className="text-sm text-slate-400">Save reusable code blocks — copy in one click.</p>
      </div>

      <form onSubmit={handleAdd} className="glass space-y-3 rounded-2xl p-5">
        <div className="flex flex-wrap gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Snippet title"
            className="min-w-[180px] flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-cyan-500/50"
          />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none"
          >
            {['javascript', 'typescript', 'css', 'python', 'bash'].map((l) => (
              <option key={l} value={l} className="bg-slate-900">{l}</option>
            ))}
          </select>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
          rows={3}
          className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-sm outline-none focus:border-cyan-500/50"
        />
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-900"
        >
          <Plus className="h-4 w-4" /> Save Snippet
        </motion.button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {snippets.map((s, i) => (
            <motion.div
              key={s.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05 }}
              className="glass group rounded-2xl p-5"
            >
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-cyan-400" />
                  <h3 className="font-medium">{s.title}</h3>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => copy(s.id, s.code)}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                  >
                    {copied === s.id ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={() => deleteSnippet(s.id)}
                    className="rounded-lg p-1.5 text-slate-400 opacity-0 transition group-hover:opacity-100 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <span className="mb-2 inline-block rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase text-slate-500">
                {s.language}
              </span>
              <pre className="overflow-x-auto rounded-xl bg-black/30 p-3 font-mono text-xs leading-relaxed text-cyan-100/80">
                {s.code}
              </pre>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
