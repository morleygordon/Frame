import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, MORNING_BRIEF_PROMPT } from '../lib/prompts'
import { fetchMorningBriefContext } from '../lib/aggregates'
import { supabase } from '../lib/supabase'
import { update } from '../lib/db'
import { LoadingQuote } from '../components/LoadingQuote'

function velocityTone(text) {
  const upper = text.toUpperCase()
  if (upper.includes('STALLED')) return 'red'
  if (upper.includes('STEADY')) return 'amber'
  return 'green'
}

export default function HomeMorning() {
  const qc = useQueryClient()
  const [brief, setBrief] = useState('')
  const ctxQuery = useQuery({
    queryKey: ['morning-context'],
    queryFn: fetchMorningBriefContext
  })

  const tasksQuery = useQuery({
    queryKey: ['tasks-open'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('completed', false)
        .order('priority', { ascending: true })
        .order('due_date', { ascending: true })
        .limit(8)
      if (error) throw error
      return data || []
    }
  })

  const mutation = useMutation({
    mutationFn: async () => {
      const data = ctxQuery.data
      if (!data) throw new Error('Context still loading')
      const prompt = MORNING_BRIEF_PROMPT(data)
      return callClaude(CORE_SYSTEM_PROMPT, prompt)
    },
    onSuccess: setBrief
  })

  const tone = useMemo(() => velocityTone(brief || 'MOVING'), [brief])

  const completeTask = useMutation({
    mutationFn: async (id) => {
      const today = new Date().toISOString().slice(0, 10)
      await update('tasks', id, { completed: true, completed_date: today })
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks-open'] })
  })

  const data = ctxQuery.data

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Morning</p>
          <h1 className="font-display text-4xl text-frame-text md:text-5xl">
            {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={
              tone === 'green'
                ? 'rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-900'
                : tone === 'amber'
                  ? 'rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900'
                  : 'rounded-full bg-red-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-900'
            }
          >
            Career velocity signal
          </span>
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending || ctxQuery.isLoading}
            className="rounded-full bg-frame-text px-5 py-2 text-sm font-semibold text-frame-bg disabled:opacity-50"
          >
            {mutation.isPending ? 'Generating…' : 'Run morning brief'}
          </motion.button>
        </div>
      </header>

      <LoadingQuote visible={mutation.isPending} label="Briefing" />

      {ctxQuery.isError && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          Supabase context failed — check keys and tables. You can still run the brief with partial defaults once context loads.
        </p>
      )}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          {brief ? (
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-frame-border bg-frame-card p-6 shadow-sm"
            >
              <pre className="whitespace-pre-wrap font-body text-sm leading-relaxed text-frame-text">{brief}</pre>
            </motion.article>
          ) : (
            <div className="rounded-2xl border border-dashed border-frame-border bg-frame-card/40 p-8 text-frame-muted">
              Run the brief. No motivational filler — this is command-level sequencing for the day.
            </div>
          )}

          <section>
            <h2 className="font-display text-2xl text-frame-text">Open tasks</h2>
            <p className="text-sm text-frame-muted">Tap complete when done — synced through Supabase.</p>
            <div className="mt-4 space-y-3">
              {(tasksQuery.data || []).slice(0, 5).map((task) => (
                <div
                  key={task.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-frame-border bg-frame-card p-4"
                >
                  <div>
                    <span className="rounded-full bg-frame-bg px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-frame-accent">
                      {task.category || 'TASK'}
                    </span>
                    <p className="mt-2 text-sm text-frame-text">{task.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => completeTask.mutate(task.id)}
                    className="rounded-full border border-frame-border px-3 py-1 text-xs font-semibold text-frame-text hover:bg-frame-bg"
                  >
                    Done
                  </button>
                </div>
              ))}
              {!tasksQuery.data?.length && <p className="text-sm text-frame-muted">No tasks — add some in Supabase.</p>}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-frame-border bg-frame-card p-5 shadow-sm">
            <h3 className="font-display text-xl">Field stats</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-frame-muted">Active submissions</dt>
                <dd className="font-semibold">{data?.activeSubmissions ?? '—'}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-frame-muted">Contacts due</dt>
                <dd className="font-semibold">{data?.contactsNeedingFollowup ?? '—'}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-frame-muted">Days since debrief</dt>
                <dd className="font-semibold">{data?.daysSinceDebrief ?? '—'}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-frame-muted">Website build</dt>
                <dd className="font-semibold">{data?.websitePercent ?? 35}%</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-frame-muted">Current book</dt>
                <dd className="text-right text-xs font-semibold leading-snug">{data?.currentBook ?? '—'}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-frame-muted">Last shoot</dt>
                <dd className="text-right text-xs font-semibold leading-snug">{data?.lastShoot ?? '—'}</dd>
              </div>
            </dl>
          </div>

          {data?.gearAlertsUnread > 0 && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              {data.gearAlertsUnread} unread gear alert{data.gearAlertsUnread > 1 ? 's' : ''}. Visit Gear to clear the badge.
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
