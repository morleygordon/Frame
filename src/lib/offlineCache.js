import { getRandomQuote } from './quotes'

const CITY_PLAN_KEY = 'frame-city-planner-v1'

export function loadCityPlanCache() {
  try {
    const raw = localStorage.getItem(CITY_PLAN_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveCityPlanCache(plan) {
  try {
    localStorage.setItem(CITY_PLAN_KEY, JSON.stringify({ ...plan, savedAt: new Date().toISOString(), quote: getRandomQuote() }))
  } catch {
    /* ignore quota */
  }
}

export function clearCityPlanCache() {
  try {
    localStorage.removeItem(CITY_PLAN_KEY)
  } catch {
    /* ignore */
  }
}
