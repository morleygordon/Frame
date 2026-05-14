import { supabase } from './supabase'

export async function fetchMorningBriefContext() {
  const today = new Date().toISOString().slice(0, 10)
  const horizon = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10)

  const [submissionsRes, tasksRes, contactsRes, debriefsRes, readingRes, gearRes] = await Promise.all([
    supabase.from('submissions').select('*').not('deadline', 'is', null).lte('deadline', horizon),
    supabase.from('tasks').select('*').eq('completed', false),
    supabase.from('contacts').select('*'),
    supabase.from('shooting_debriefs').select('*').order('date', { ascending: false }).limit(10),
    supabase.from('reading_list').select('*').order('priority', { ascending: true }),
    supabase.from('gear_alerts').select('id', { count: 'exact', head: true }).eq('seen', false)
  ])

  const submissions = submissionsRes.data || []
  const tasks = tasksRes.data || []
  const contacts = contactsRes.data || []
  const debriefs = debriefsRes.data || []
  const reading = readingRes.data || []

  const deadlines = submissions.filter((s) => s.deadline)
  const activeSubmissions = submissions.filter((s) => ['submitted', 'shortlisted', 'pending'].includes(s.status)).length

  const overdueTasks = tasks.filter((t) => t.due_date && t.due_date < today)
  const contactsNeedingFollowup = contacts.filter(
    (c) => c.next_action_date && c.next_action_date <= today
  ).length

  const lastDebrief = debriefs[0]
  const lastShoot = lastDebrief
    ? `${lastDebrief.location || 'Unknown'} — ${lastDebrief.date}`
    : 'Unknown'

  const daysSinceDebrief = lastDebrief?.date
    ? Math.floor((Date.now() - new Date(lastDebrief.date).getTime()) / 86400000)
    : 30

  const currentBookRow =
    reading.find((r) => r.status === 'reading') || reading.find((r) => r.status === 'unread')
  const currentBook = currentBookRow ? `${currentBookRow.title} — ${currentBookRow.author || ''}` : 'None queued'

  const websitePercent = 35

  return {
    date: today,
    deadlines,
    lastShoot,
    activeSubmissions,
    contactsNeedingFollowup,
    overdueTasks,
    websitePercent,
    gearAlertsUnread: gearRes.count || 0,
    currentBook,
    daysSinceDebrief,
    debriefHistory: debriefs.slice(0, 10)
  }
}

export async function fetchReturnQueueAlerts() {
  const soon = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10)
  const [{ data: critical }, { data: returns }] = await Promise.all([
    supabase
      .from('locations_500')
      .select('id,rank,city,country,return_prompt_date,time_sensitivity,status')
      .eq('time_sensitivity', 'critical')
      .order('rank', { ascending: true })
      .limit(50),
    supabase
      .from('locations_500')
      .select('id,rank,city,country,return_prompt_date,time_sensitivity,status')
      .not('return_prompt_date', 'is', null)
      .lte('return_prompt_date', soon)
      .order('return_prompt_date', { ascending: true })
      .limit(50)
  ])
  const map = new Map()
  for (const row of [...(critical || []), ...(returns || [])]) map.set(row.id, row)
  return [...map.values()]
}
