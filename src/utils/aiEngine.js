const PRIORITY_WEIGHT = { high: 3, medium: 2, low: 1 }

function pickTaskSuggestion(tasks) {
  const pending = tasks.filter((t) => t.status !== 'done')
  if (!pending.length) return null
  return [...pending].sort(
    (a, b) => (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0),
  )[0]
}

function formatMinutes(mins) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  if (h === 0) return `${m}m`
  return m ? `${h}h ${m}m` : `${h}h`
}

export function generateInsight({ tasks, focusMinutes, sessionsToday, snippets }) {
  const todo = tasks.filter((t) => t.status === 'todo').length
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length
  const done = tasks.filter((t) => t.status === 'done').length
  const top = pickTaskSuggestion(tasks)

  if (tasks.length === 0) {
    return {
      type: 'tip',
      title: 'Welcome to DevFlow',
      body: 'Your board is empty. Add your first task to get started — everything saves automatically in your browser.',
      action: 'Go to Tasks and create a new task.',
    }
  }

  if (inProgress > 2) {
    return {
      type: 'warning',
      title: 'Context switching detected',
      body: `You have ${inProgress} tasks in progress. AI recommends finishing one before starting another — it typically improves throughput by ~40%.`,
      action: top ? `Focus on "${top.title}" next.` : null,
    }
  }

  if (todo > 5 && done === 0) {
    return {
      type: 'tip',
      title: 'Large backlog',
      body: `You have ${todo} tasks waiting. Try a 25-minute focus sprint on your highest-priority item.`,
      action: top ? `Start with: "${top.title}" (${top.priority} priority).` : null,
    }
  }

  if (focusMinutes >= 120) {
    return {
      type: 'success',
      title: 'Deep work streak',
      body: `You've logged ${formatMinutes(focusMinutes)} of focus time today across ${sessionsToday} sessions. Excellent momentum.`,
      action: 'Take a 5-minute break to stay sharp.',
    }
  }

  if (snippets.length === 0) {
    return {
      type: 'tip',
      title: 'Build your snippet vault',
      body: 'Developers who save reusable snippets report saving 15+ minutes per day on boilerplate.',
      action: 'Head to Snippets and save your first code block.',
    }
  }

  return {
    type: 'neutral',
    title: 'Ready to ship',
    body: `${done} task${done !== 1 ? 's' : ''} completed, ${todo} remaining. You're on track.`,
    action: top ? `Next up: "${top.title}".` : 'Add a task to get started.',
  }
}

const RESPONSES = {
  prioritize: (ctx) => {
    const top = pickTaskSuggestion(ctx.tasks)
    if (!top) return 'Your board is clear — great work! Consider planning tomorrow\'s tasks or reviewing your snippet vault.'
    return `Based on your board, I recommend **"${top.title}"** (${top.priority} priority). It's in "${top.status.replace('-', ' ')}" and should deliver the most impact right now.`
  },
  focus: (ctx) => {
    if (ctx.focusMinutes >= 90) {
      return `You've already focused for ${formatMinutes(ctx.focusMinutes)} today. Consider a short break, then one more 25-minute Pomodoro to close out strong.`
    }
    return 'Start a 25-minute Pomodoro session. Mute notifications, pick one task, and commit to single-tasking until the timer ends.'
  },
  summary: (ctx) => {
    const todo = ctx.tasks.filter((t) => t.status === 'todo').length
    const done = ctx.tasks.filter((t) => t.status === 'done').length
    return `**Today's snapshot:** ${done} tasks done, ${todo} pending, ${formatMinutes(ctx.focusMinutes)} focused, ${ctx.snippets.length} snippets saved, ${ctx.sessionsToday} Pomodoro sessions completed.`
  },
  break: () =>
    'Research shows 5-minute breaks every 25–50 minutes improve retention. Stand up, stretch, and look away from the screen — your next sprint will be sharper.',
}

export function getAIResponse(input, context) {
  const q = input.toLowerCase()

  if (q.includes('priorit') || q.includes('next') || q.includes('what should')) {
    return RESPONSES.prioritize(context)
  }
  if (q.includes('focus') || q.includes('pomodoro') || q.includes('timer')) {
    return RESPONSES.focus(context)
  }
  if (q.includes('summary') || q.includes('stats') || q.includes('today')) {
    return RESPONSES.summary(context)
  }
  if (q.includes('break') || q.includes('tired') || q.includes('rest')) {
    return RESPONSES.break()
  }

  const insight = generateInsight(context)
  return `${insight.body}${insight.action ? `\n\n💡 ${insight.action}` : ''}`
}

export function getQuickPrompts() {
  return [
    'What should I work on next?',
    'Give me a focus tip',
    'Summarize my day',
    'Should I take a break?',
  ]
}
