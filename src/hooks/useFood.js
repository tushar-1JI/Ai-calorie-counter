import { create } from 'zustand'
import { STORAGE_KEYS, MEAL_TYPES } from '../constants'

const todayKey = () => new Date().toISOString().slice(0, 10)

const loadDiary = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.DIARY)
    return stored ? JSON.parse(stored) : {}
  } catch { return {} }
}

const saveDiary = (diary) => {
  try { localStorage.setItem(STORAGE_KEYS.DIARY, JSON.stringify(diary)) } catch {}
}

const useFoodStore = create((set, get) => ({
  diary: loadDiary(), // { 'YYYY-MM-DD': { breakfast: [], lunch: [], dinner: [], snacks: [] } }
  water: loadWater(), // { 'YYYY-MM-DD': number_of_cups }

  getTodayMeals() {
    const { diary } = get()
    const key = todayKey()
    return diary[key] || { breakfast: [], lunch: [], dinner: [], snacks: [] }
  },

  getDayMeals(dateStr) {
    const { diary } = get()
    return diary[dateStr] || { breakfast: [], lunch: [], dinner: [], snacks: [] }
  },

  addFoodEntry(mealType, entry) {
    const { diary } = get()
    const key = todayKey()
    const day = diary[key] || { breakfast: [], lunch: [], dinner: [], snacks: [] }
    const updatedDay = {
      ...day,
      [mealType]: [...(day[mealType] || []), {
        id: Date.now().toString(),
        addedAt: new Date().toISOString(),
        ...entry,
      }]
    }
    const updated = { ...diary, [key]: updatedDay }
    saveDiary(updated)
    set({ diary: updated })
  },

  removeFoodEntry(mealType, entryId) {
    const { diary } = get()
    const key = todayKey()
    const day = diary[key] || {}
    const updatedDay = {
      ...day,
      [mealType]: (day[mealType] || []).filter(e => e.id !== entryId)
    }
    const updated = { ...diary, [key]: updatedDay }
    saveDiary(updated)
    set({ diary: updated })
  },

  getTodayTotals() {
    const meals = get().getTodayMeals()
    let calories = 0, protein = 0, carbs = 0, fat = 0, fiber = 0
    Object.values(meals).flat().forEach(entry => {
      calories += entry.calories || 0
      protein += entry.protein || 0
      carbs += entry.carbs || 0
      fat += entry.fat || 0
      fiber += entry.fiber || 0
    })
    return { calories: Math.round(calories), protein: Math.round(protein), carbs: Math.round(carbs), fat: Math.round(fat), fiber: Math.round(fiber) }
  },

  getDayTotals(dateStr) {
    const meals = get().getDayMeals(dateStr)
    let calories = 0, protein = 0, carbs = 0, fat = 0
    Object.values(meals).flat().forEach(entry => {
      calories += entry.calories || 0
      protein += entry.protein || 0
      carbs += entry.carbs || 0
      fat += entry.fat || 0
    })
    return { calories: Math.round(calories), protein: Math.round(protein), carbs: Math.round(carbs), fat: Math.round(fat) }
  },

  // Water tracking
  addWater(cups = 1) {
    const today = todayKey()
    const current = get().water
    const todayWater = (current[today] || 0) + cups
    const updated = { ...current, [today]: Math.max(0, todayWater) }
    try { localStorage.setItem(STORAGE_KEYS.WATER, JSON.stringify(updated)) } catch {}
    set({ water: updated })
  },

  getTodayWater() {
    return get().water[todayKey()] || 0
  },

  // Last 7 days data for history
  getLast7Days() {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      const totals = get().getDayTotals(key)
      days.push({ date: key, label: d.toLocaleDateString('en', { weekday: 'short' }), ...totals })
    }
    return days
  },

  // Calculate nutrition score (0-100)
  calculateScore(totals, goals) {
    if (!goals || goals.calories === 0) return 0
    const calScore = Math.max(0, 100 - Math.abs(totals.calories - goals.calories) / goals.calories * 100)
    const protScore = Math.min(100, (totals.protein / goals.protein) * 100)
    const carbScore = Math.max(0, 100 - Math.abs(totals.carbs - goals.carbs) / goals.carbs * 50)
    const fatScore = Math.max(0, 100 - Math.abs(totals.fat - goals.fat) / goals.fat * 50)
    return Math.round((calScore * 0.4 + protScore * 0.3 + carbScore * 0.15 + fatScore * 0.15))
  }
}))

function loadWater() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.WATER)
    return stored ? JSON.parse(stored) : {}
  } catch { return {} }
}

export default useFoodStore
