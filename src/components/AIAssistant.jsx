import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Sparkles, Bot, User, Trash2, Loader2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { getAIResponse, getQuickPrompts, generateInsight } from '../utils/aiEngine'

export default function AIAssistant() {
  const { tasks, snippets, focusMinutes, sessionsToday, chatHistory, addChatMessage, clearChat } = useApp()
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  const context = { tasks, snippets, focusMinutes, sessionsToday }
  const insight = generateInsight(context)
  const quickPrompts = getQuickPrompts()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory, typing])

  const welcomed = useRef(false)
  useEffect(() => {
    if (!welcomed.current && chatHistory.length === 0) {
      welcomed.current = true
      addChatMessage(
        'assistant',
        `Hey! I'm your DevFlow AI assistant. I analyze your tasks, focus time, and snippets to give personalized productivity advice.\n\n**Current insight:** ${insight.title} — ${insight.body}`,
      )
    }
  }, [chatHistory.length, addChatMessage, insight])

  const send = async (text) => {
    const message = text || input
    if (!message.trim() || typing) return

    addChatMessage('user', message.trim())
    setInput('')
    setTyping(true)

    await new Promise((r) => setTimeout(r, 800 + Math.random() * 700))

    const reply = getAIResponse(message, context)
    addChatMessage('assistant', reply)
    setTyping(false)
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-cyan-400" />
            <h2 className="text-2xl font-bold">AI Assistant</h2>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              Integrated
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            Context-aware suggestions powered by your live DevFlow data.
          </p>
        </div>
        {chatHistory.length > 1 && (
          <button
            onClick={clearChat}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400 hover:text-white"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        )}
      </div>

      <div className="glass glow mb-4 flex flex-wrap gap-2 rounded-2xl border border-cyan-500/10 p-4">
        <span className="w-full text-xs font-medium uppercase tracking-wider text-slate-500">Quick prompts</span>
        {quickPrompts.map((p) => (
          <button
            key={p}
            onClick={() => send(p)}
            disabled={typing}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-500/30 hover:text-white disabled:opacity-50"
          >
            {p}
          </button>
        ))}
      </div>

      <div className="glass flex-1 space-y-4 overflow-y-auto rounded-2xl p-5">
        <AnimatePresence initial={false}>
          {chatHistory.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-violet-500/20 text-violet-400'
                    : 'bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 text-cyan-400'
                }`}
              >
                {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-violet-500/10 text-slate-200'
                    : 'bg-white/5 text-slate-300'
                }`}
              >
                <FormattedText text={msg.content} />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {typing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20">
              <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
            </div>
            <div className="rounded-2xl bg-white/5 px-4 py-3">
              <span className="inline-flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-2 w-2 rounded-full bg-cyan-400"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                  />
                ))}
              </span>
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
        className="mt-4 flex gap-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about priorities, focus, or your stats..."
          disabled={typing}
          className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-cyan-500/50 disabled:opacity-50"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          disabled={typing || !input.trim()}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-3 font-semibold text-slate-900 disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </motion.button>
      </form>
    </div>
  )
}

function FormattedText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <span className="whitespace-pre-wrap">
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={i} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </span>
  )
}
