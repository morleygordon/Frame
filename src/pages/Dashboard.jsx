import { useQuery } from '@tanstack/react-query'
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import { fetchReturnQueueAlerts } from '../lib/aggregates'
import { supabase } from '../lib/supabase'

export default function Dashboard() {
  const scoreQuery = useQuery({
    queryKey: ['career-score'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('career_scores')
        .select('*')
        .order('week_of', { ascending: false })
        .limit(1)
        .maybeSingle()
      if (error) throw error
      return data
    }
  })

  const alertsQuery = useQuery({
    queryKey: ['return-alerts'],
    queryFn: fetchReturnQueueAlerts
  })

  const radarData = scoreQuery.data
    ? [
        { axis: 'Creative', value: scoreQuery.data.creative_score || 0 },
        { axis: 'Business', value: scoreQuery.data.business_score || 0 },
        { axis: 'Market', value: scoreQuery.data.market_score || 0 },
        { axis: 'Finance', value: scoreQuery.data.financial_score || 0 },
        { axis: 'Learning', value: scoreQuery.data.learning_score || 0 }
      ]
    : []

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Overview</p>
        <h1 className="font-display text-4xl">Dashboard</h1>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          <h2 className="font-display text-2xl">Career score radar</h2>
          <p className="text-sm text-frame-muted">Latest row in `career_scores` — replace weekly via AI workflow.</p>
          <div className="mt-4 h-72">
            {radarData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="axis" tick={{ fill: '#6B6560', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#6B6560', fontSize: 10 }} />
                  <Radar name="Score" dataKey="value" stroke="#B8860B" fill="#B8860B" fillOpacity={0.35} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-frame-muted">No career score yet — seed adds a starter row.</p>
            )}
          </div>
          {scoreQuery.data?.ai_narrative && (
            <p className="mt-2 text-sm leading-relaxed text-frame-text">{scoreQuery.data.ai_narrative}</p>
          )}
        </div>

        <div className="rounded-2xl border border-frame-border bg-frame-card p-5 shadow-sm">
          <h2 className="font-display text-2xl">Time-sensitive locations</h2>
          <p className="text-sm text-frame-muted">Critical sensitivity or return window inside 30 days.</p>
          <ul className="mt-4 space-y-3 text-sm">
            {(alertsQuery.data || []).map((row) => (
              <li key={row.id} className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2">
                <span className="font-display text-lg text-frame-accent">#{row.rank}</span>{' '}
                <span className="font-semibold">
                  {row.city}, {row.country}
                </span>
                <div className="text-xs text-frame-muted">
                  {row.time_sensitivity === 'critical' ? 'Critical sensitivity — prioritize window.' : ''}
                  {row.return_prompt_date ? `Return prompt: ${row.return_prompt_date}` : ''}
                </div>
              </li>
            ))}
            {!alertsQuery.data?.length && <li className="text-frame-muted">No alerts — database healthy.</li>}
          </ul>
        </div>
      </section>
    </div>
  )
}
