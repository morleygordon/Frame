import { useEffect, useState } from 'react'
import { loadCityPlanCache, saveCityPlanCache } from '../lib/offlineCache'

export default function CityPlanner() {
  const cached = loadCityPlanCache()
  const [city, setCity] = useState(cached?.city || 'Kyoto')
  const [countryCode, setCountryCode] = useState(cached?.countryCode || 'JP')
  const [plan, setPlan] = useState(cached?.plan || { days: [{ focus: 'Monumental civic dawn', notes: '' }] })
  const [weather, setWeather] = useState(cached?.weather || null)
  const [error, setError] = useState('')

  useEffect(() => {
    const handle = setTimeout(() => saveCityPlanCache({ city, countryCode, plan, weather }), 400)
    return () => clearTimeout(handle)
  }, [city, countryCode, plan, weather])

  async function refreshWeather() {
    setError('')
    const key = import.meta.env.VITE_OPENWEATHER_API_KEY
    if (!key) {
      setError('Add VITE_OPENWEATHER_API_KEY to .env for live weather.')
      return
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)},${countryCode}&units=imperial&appid=${key}`
      const res = await fetch(url)
      const data = await res.json()
      if (!res.ok) throw new Error(data?.message || 'Weather request failed')
      setWeather({
        description: data.weather?.[0]?.description,
        temp: data.main?.temp,
        humidity: data.main?.humidity,
        wind: data.wind?.speed
      })
    } catch (e) {
      setError(e?.message || 'Weather error')
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Field</p>
        <h1 className="font-display text-4xl">City planner</h1>
        <p className="text-sm text-frame-muted">
          Plans cache locally for offline review after first load (service worker + localStorage snapshot).
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="md:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-frame-muted">City</span>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mt-1 w-full rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm"
          />
        </label>
        <label className="md:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-frame-muted">Country code</span>
          <input
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value.toUpperCase())}
            className="mt-1 w-full rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm"
          />
        </label>
        <div className="flex items-end">
          <button
            type="button"
            onClick={refreshWeather}
            className="w-full rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg"
          >
            Refresh weather
          </button>
        </div>
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}
      {weather && (
        <div className="rounded-2xl border border-frame-border bg-frame-card p-4 text-sm shadow-sm">
          <p className="font-semibold capitalize">{weather.description}</p>
          <p>
            Temp {Math.round(weather.temp)}°F · Humidity {weather.humidity}% · Wind {weather.wind} mph
          </p>
        </div>
      )}

      <section className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        <h2 className="font-display text-2xl">Day notes</h2>
        <textarea
          value={plan.days[0]?.notes || ''}
          onChange={(e) =>
            setPlan((p) => ({
              ...p,
              days: [{ ...(p.days[0] || {}), notes: e.target.value, focus: p.days[0]?.focus || '' }]
            }))
          }
          rows={8}
          className="mt-3 w-full rounded-xl border border-frame-border bg-frame-bg p-3 text-sm"
          placeholder="Brutalist layer, permits, dawn call-times…"
        />
      </section>
    </div>
  )
}
