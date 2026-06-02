import { create } from 'zustand'
import { STORAGE_KEYS } from '../constants'

const loadStreak = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.STREAK)
    return stored ? JSON.parse(stored) : { count: 0, lastDate: null, history: {} }
  } catch { return { count: 0, lastDate: null, history: {} } }
}

const useStreakStore = create((set, get) => ({
  ...loadStreak(),

  // Call this when user logs any food today
  checkIn() {
    const { lastDate, count, history } = get()
    const today = new Date().toISOString().slice(0, 10)
    if (lastDate === today) return // already checked in today

    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yKey = yesterday.toISOString().slice(0, 10)

    const newCount = lastDate === yKey ? count + 1 : 1
    const updated = {
      count: newCount,
      lastDate: today,
      history: { ...history, [today]: true }
    }
    localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(updated))
    set(updated)
    return newCount
  },

  getStreak() {
    const { count, lastDate } = get()
    const today = new Date().toISOString().slice(0, 10)
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yKey = yesterday.toISOString().slice(0, 10)
    // Streak is valid if last check-in was today or yesterday
    if (lastDate === today || lastDate === yKey) return count
    return 0
  },

  getFireMode() {
    const streak = get().getStreak()
    if (streak >= 30) return 'rainbow'
    if (streak >= 7) return 'blue'
    return 'orange'
  },

  // Calendar heatmap data (last 90 days)
  getHeatmapData() {
    const { history } = get()
    const days = []
    for (let i = 89; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      days.push({ date: key, active: !!history[key] })
    }
    return days
  }
}))

export default useStreakStore
