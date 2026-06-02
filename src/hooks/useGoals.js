import { create } from 'zustand'
import { STORAGE_KEYS } from '../constants'

const loadFromStorage = (key, defaultVal) => {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : defaultVal
  } catch { return defaultVal }
}

const saveToStorage = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)) } catch {}
}

const useGoalsStore = create((set, get) => ({
  profile: loadFromStorage(STORAGE_KEYS.PROFILE, null),
  goals: loadFromStorage(STORAGE_KEYS.GOALS, {
    calories: 2000, protein: 150, carbs: 200, fat: 65, water: 8, fiber: 25
  }),

  setProfile(profile) {
    saveToStorage(STORAGE_KEYS.PROFILE, profile)
    set({ profile })
  },

  setGoals(goals) {
    saveToStorage(STORAGE_KEYS.GOALS, goals)
    set({ goals })
  },

  // Mifflin-St Jeor TDEE calculation
  calculateTDEE({ weight, height, age, gender, activityMultiplier, goalMultiplier }) {
    // weight in kg, height in cm
    let bmr
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161
    }
    const tdee = Math.round(bmr * activityMultiplier * goalMultiplier)
    const protein = Math.round(weight * 2.0) // 2g per kg
    const fat = Math.round((tdee * 0.25) / 9)
    const carbs = Math.round((tdee - protein * 4 - fat * 9) / 4)
    return { calories: tdee, protein, fat, carbs, fiber: 25, water: 8 }
  },

  isOnboarded() {
    return !!localStorage.getItem(STORAGE_KEYS.ONBOARDED)
  },

  completeOnboarding() {
    localStorage.setItem(STORAGE_KEYS.ONBOARDED, '1')
  },
}))

export default useGoalsStore
