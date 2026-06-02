import { create } from 'zustand'
import { getThemeForTime, getThemeForMeal } from '../themes/timeThemes'
import { STORAGE_KEYS } from '../constants'

const TRANSITION_MS = 1500

const useThemeStore = create((set, get) => ({
  activeTheme: getThemeForTime(new Date()),
  overrideTheme: null,
  isTransitioning: false,
  userPref: localStorage.getItem(STORAGE_KEYS.THEME_PREF) || 'auto', // 'auto' | 'dark' | 'light'

  // Apply the CSS variables for the current effective theme
  applyTheme(theme) {
    const root = document.documentElement
    root.style.setProperty('--theme-gradient-from', theme.gradientFrom)
    root.style.setProperty('--theme-gradient-to', theme.gradientTo)
    root.style.setProperty('--theme-accent', theme.accent)
    root.style.setProperty('--theme-accent-glow', theme.accentGlow)
    root.style.setProperty('--theme-font-color', theme.fontColor)
    root.style.setProperty('--theme-card-bg', theme.cardBg)
    root.style.setProperty('--theme-card-border', theme.cardBorder)
    root.style.setProperty('--theme-nav-bg', theme.navBg)
    root.style.setProperty('--theme-name', `"${theme.name}"`)
    // Update meta theme-color
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme.gradientFrom)
  },

  // Called every minute by the interval
  tick() {
    const { overrideTheme, userPref } = get()
    if (overrideTheme || userPref !== 'auto') return
    const newTheme = getThemeForTime(new Date())
    const current = get().activeTheme
    if (newTheme.name !== current.name) {
      set({ activeTheme: newTheme, isTransitioning: true })
      get().applyTheme(newTheme)
      setTimeout(() => set({ isTransitioning: false }), TRANSITION_MS)
    }
  },

  // Override theme for a meal
  setMealOverride(mealType) {
    const theme = getThemeForMeal(mealType)
    if (!theme) return
    set({ overrideTheme: theme, isTransitioning: true })
    get().applyTheme(theme)
    setTimeout(() => set({ isTransitioning: false }), TRANSITION_MS)
  },

  clearOverride() {
    const { activeTheme } = get()
    set({ overrideTheme: null, isTransitioning: true })
    get().applyTheme(activeTheme)
    setTimeout(() => set({ isTransitioning: false }), TRANSITION_MS)
  },

  setUserPref(pref) {
    localStorage.setItem(STORAGE_KEYS.THEME_PREF, pref)
    set({ userPref: pref })
  },

  // Get the currently displayed theme
  currentTheme() {
    const { overrideTheme, activeTheme } = get()
    return overrideTheme || activeTheme
  },
}))

// Init: apply theme on load + start tick interval
const store = useThemeStore.getState()
store.applyTheme(store.activeTheme)
setInterval(() => useThemeStore.getState().tick(), 60 * 1000)

export default useThemeStore
