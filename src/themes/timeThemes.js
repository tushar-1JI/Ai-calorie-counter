// ============================================================
// THEME SYSTEM — 8 Time-Based Themes
// ============================================================

export const THEMES = {
  dawn: {
    name: 'dawn',
    label: 'Dawn',
    timeRange: [4, 6],
    gradient: 'linear-gradient(135deg, #1a1040 0%, #2d1b69 40%, #4a1d96 100%)',
    gradientFrom: '#1a1040',
    gradientTo: '#4a1d96',
    accent: '#b48ef0',
    accentGlow: 'rgba(180, 142, 240, 0.4)',
    accentHex: '#b48ef0',
    fontColor: '#e8e0ff',
    cardBg: 'rgba(45, 27, 105, 0.6)',
    cardBorder: 'rgba(180, 142, 240, 0.2)',
    navBg: 'rgba(26, 16, 64, 0.95)',
    particleType: 'dust',
    sceneType: 'stars',
    emoji: '🌙',
    greeting: 'You\'re up early',
  },
  breakfast: {
    name: 'breakfast',
    label: 'Breakfast',
    timeRange: [6, 10],
    gradient: 'linear-gradient(135deg, #7c2d12 0%, #c2410c 30%, #ea580c 60%, #f59e0b 100%)',
    gradientFrom: '#7c2d12',
    gradientTo: '#f59e0b',
    accent: '#fbbf24',
    accentGlow: 'rgba(251, 191, 36, 0.4)',
    accentHex: '#fbbf24',
    fontColor: '#fff7ed',
    cardBg: 'rgba(124, 45, 18, 0.6)',
    cardBorder: 'rgba(251, 191, 36, 0.3)',
    navBg: 'rgba(124, 45, 18, 0.95)',
    particleType: 'steam',
    sceneType: 'sunrise',
    emoji: '☀️',
    greeting: 'Good morning',
  },
  morning: {
    name: 'morning',
    label: 'Morning',
    timeRange: [10, 12],
    gradient: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 40%, #0ea5e9 70%, #38bdf8 100%)',
    gradientFrom: '#0c4a6e',
    gradientTo: '#38bdf8',
    accent: '#fbbf24',
    accentGlow: 'rgba(251, 191, 36, 0.4)',
    accentHex: '#fbbf24',
    fontColor: '#f0f9ff',
    cardBg: 'rgba(12, 74, 110, 0.6)',
    cardBorder: 'rgba(56, 189, 248, 0.3)',
    navBg: 'rgba(12, 74, 110, 0.95)',
    particleType: 'sparkles',
    sceneType: 'clouds',
    emoji: '🌤️',
    greeting: 'Good morning',
  },
  lunch: {
    name: 'lunch',
    label: 'Lunch',
    timeRange: [12, 15],
    gradient: 'linear-gradient(135deg, #064e3b 0%, #065f46 30%, #047857 60%, #059669 100%)',
    gradientFrom: '#064e3b',
    gradientTo: '#059669',
    accent: '#84cc16',
    accentGlow: 'rgba(132, 204, 22, 0.4)',
    accentHex: '#84cc16',
    fontColor: '#f0fdf4',
    cardBg: 'rgba(6, 78, 59, 0.6)',
    cardBorder: 'rgba(132, 204, 22, 0.3)',
    navBg: 'rgba(6, 78, 59, 0.95)',
    particleType: 'leaves',
    sceneType: 'bowl',
    emoji: '🥗',
    greeting: 'Lunchtime!',
  },
  afternoon: {
    name: 'afternoon',
    label: 'Afternoon',
    timeRange: [15, 18],
    gradient: 'linear-gradient(135deg, #78350f 0%, #b45309 30%, #d97706 50%, #f97316 70%, #fb923c 100%)',
    gradientFrom: '#78350f',
    gradientTo: '#fb923c',
    accent: '#fb923c',
    accentGlow: 'rgba(251, 146, 60, 0.4)',
    accentHex: '#fb923c',
    fontColor: '#fff7ed',
    cardBg: 'rgba(120, 53, 15, 0.6)',
    cardBorder: 'rgba(251, 146, 60, 0.3)',
    navBg: 'rgba(120, 53, 15, 0.95)',
    particleType: 'pollen',
    sceneType: 'haze',
    emoji: '🌅',
    greeting: 'Good afternoon',
  },
  dinner: {
    name: 'dinner',
    label: 'Dinner',
    timeRange: [18, 21],
    gradient: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 30%, #4c1d95 60%, #5b21b6 100%)',
    gradientFrom: '#1e1b4b',
    gradientTo: '#5b21b6',
    accent: '#8b5cf6',
    accentGlow: 'rgba(139, 92, 246, 0.5)',
    accentHex: '#8b5cf6',
    fontColor: '#ede9fe',
    cardBg: 'rgba(30, 27, 75, 0.6)',
    cardBorder: 'rgba(139, 92, 246, 0.3)',
    navBg: 'rgba(30, 27, 75, 0.95)',
    particleType: 'fireflies',
    sceneType: 'city',
    emoji: '🌆',
    greeting: 'Good evening',
  },
  night: {
    name: 'night',
    label: 'Night',
    timeRange: [21, 24],
    gradient: 'linear-gradient(135deg, #020617 0%, #0f172a 40%, #1e1b4b 100%)',
    gradientFrom: '#020617',
    gradientTo: '#1e1b4b',
    accent: '#22d3ee',
    accentGlow: 'rgba(34, 211, 238, 0.4)',
    accentHex: '#22d3ee',
    fontColor: '#e0f2fe',
    cardBg: 'rgba(15, 23, 42, 0.7)',
    cardBorder: 'rgba(34, 211, 238, 0.2)',
    navBg: 'rgba(2, 6, 23, 0.97)',
    particleType: 'stars',
    sceneType: 'starfield',
    emoji: '🌙',
    greeting: 'Good night',
  },
  lateNight: {
    name: 'lateNight',
    label: 'Late Night',
    timeRange: [0, 4],
    gradient: 'linear-gradient(135deg, #0a0a0f 0%, #0f0a1a 50%, #1a0a1a 100%)',
    gradientFrom: '#0a0a0f',
    gradientTo: '#1a0a1a',
    accent: '#ef4444',
    accentGlow: 'rgba(239, 68, 68, 0.3)',
    accentHex: '#ef4444',
    fontColor: '#fef2f2',
    cardBg: 'rgba(10, 10, 15, 0.8)',
    cardBorder: 'rgba(239, 68, 68, 0.15)',
    navBg: 'rgba(5, 5, 10, 0.98)',
    particleType: 'embers',
    sceneType: 'nebula',
    emoji: '🌌',
    greeting: 'Still up?',
  },
}

export const MEAL_THEME_OVERRIDES = {
  breakfast: 'breakfast',
  lunch: 'lunch',
  dinner: 'dinner',
  snacks: 'night',
}

/**
 * Get the theme for the current time
 * @param {Date} date
 * @returns {object} theme object
 */
export function getThemeForTime(date = new Date()) {
  const hour = date.getHours()
  if (hour >= 0 && hour < 4) return THEMES.lateNight
  if (hour >= 4 && hour < 6) return THEMES.dawn
  if (hour >= 6 && hour < 10) return THEMES.breakfast
  if (hour >= 10 && hour < 12) return THEMES.morning
  if (hour >= 12 && hour < 15) return THEMES.lunch
  if (hour >= 15 && hour < 18) return THEMES.afternoon
  if (hour >= 18 && hour < 21) return THEMES.dinner
  return THEMES.night
}

/**
 * Get theme override for a meal type
 * @param {string} mealType
 * @returns {object} theme object
 */
export function getThemeForMeal(mealType) {
  const key = MEAL_THEME_OVERRIDES[mealType]
  return key ? THEMES[key] : null
}

/**
 * Get greeting message based on theme and user name
 */
export function getGreeting(theme, name = '') {
  const nameStr = name ? `, ${name}` : ''
  return `${theme.emoji} ${theme.greeting}${nameStr}`
}
