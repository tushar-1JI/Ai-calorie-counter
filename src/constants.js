// App-wide constants

export const APP_NAME = 'Cal AI'
export const MAX_WIDTH = '430px'

// Nutrition goals defaults
export const DEFAULT_GOALS = {
  calories: 2000,
  protein: 150,   // grams
  carbs: 200,     // grams
  fat: 65,        // grams
  water: 8,       // cups
  fiber: 25,      // grams
}

// Macro calorie multipliers
export const MACRO_CALORIES = {
  protein: 4,
  carbs: 4,
  fat: 9,
}

// localStorage keys
export const STORAGE_KEYS = {
  PROFILE: 'calai_profile',
  DIARY: 'calai_diary',
  GOALS: 'calai_goals',
  STREAK: 'calai_streak',
  AI_LOGS: 'calai_ai_logs',
  THEME_PREF: 'calai_theme_pref',
  ONBOARDED: 'calai_onboarded',
  WATER: 'calai_water',
}

// Meal types
export const MEAL_TYPES = {
  BREAKFAST: 'breakfast',
  LUNCH: 'lunch',
  DINNER: 'dinner',
  SNACKS: 'snacks',
}

// Meal display config
export const MEAL_CONFIG = {
  breakfast: {
    label: 'Breakfast',
    emoji: '🌅',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #7c2d12, #ea580c)',
    cardClass: 'from-orange-900/60 to-amber-800/60 border-amber-500/30',
    time: '7:00 AM',
  },
  lunch: {
    label: 'Lunch',
    emoji: '☀️',
    color: '#84cc16',
    gradient: 'linear-gradient(135deg, #064e3b, #059669)',
    cardClass: 'from-emerald-900/60 to-green-700/60 border-green-500/30',
    time: '12:30 PM',
  },
  dinner: {
    label: 'Dinner',
    emoji: '🌆',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #1e1b4b, #5b21b6)',
    cardClass: 'from-purple-900/60 to-violet-800/60 border-violet-500/30',
    time: '7:00 PM',
  },
  snacks: {
    label: 'Snacks',
    emoji: '🌙',
    color: '#22d3ee',
    gradient: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)',
    cardClass: 'from-sky-900/60 to-blue-800/60 border-cyan-500/30',
    time: 'Anytime',
  },
}

// Score thresholds
export const SCORE_THRESHOLDS = {
  poor: { max: 30, label: 'Needs Work', color: '#ef4444' },
  fair: { max: 60, label: 'Getting There', color: '#f97316' },
  good: { max: 80, label: 'Almost Perfect', color: '#eab308' },
  excellent: { max: 100, label: 'Perfect Day! 🌟', color: '#22c55e' },
}

// Open Food Facts API
export const OPEN_FOOD_FACTS_URL = 'https://world.openfoodfacts.org'
export const OPEN_FOOD_FACTS_SEARCH = `${OPEN_FOOD_FACTS_URL}/cgi/search.pl`

// Open-Meteo weather API
export const OPEN_METEO_URL = 'https://api.open-meteo.com/v1'

// AI API
export const OPENAI_API_URL = 'https://api.openai.com/v1'
export const CLAUDE_API_URL = 'https://api.anthropic.com/v1'

// Nav tabs
export const NAV_TABS = [
  { id: 'home', path: '/', label: 'Home', icon: 'home' },
  { id: 'log', path: '/log', label: 'Log', icon: 'plus' },
  { id: 'diary', path: '/diary', label: 'Diary', icon: 'book' },
  { id: 'history', path: '/history', label: 'History', icon: 'chart' },
  { id: 'profile', path: '/profile', label: 'Profile', icon: 'user' },
]

// Fitness goals
export const GOAL_OPTIONS = [
  { id: 'lose', label: 'Lose Weight', emoji: '🔥', tdee_multiplier: 0.8 },
  { id: 'maintain', label: 'Maintain Weight', emoji: '⚖️', tdee_multiplier: 1.0 },
  { id: 'gain', label: 'Build Muscle', emoji: '💪', tdee_multiplier: 1.15 },
]

// Activity levels for TDEE
export const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'Sedentary', description: 'Desk job, no exercise', multiplier: 1.2 },
  { id: 'light', label: 'Light', description: '1-3 days/week exercise', multiplier: 1.375 },
  { id: 'moderate', label: 'Moderate', description: '3-5 days/week exercise', multiplier: 1.55 },
  { id: 'active', label: 'Very Active', description: '6-7 days/week exercise', multiplier: 1.725 },
  { id: 'athlete', label: 'Athlete', description: 'Twice daily training', multiplier: 1.9 },
]

// Quick add foods (popular)
export const QUICK_ADD_FOODS = [
  { name: 'Apple', calories: 95, protein: 0.5, carbs: 25, fat: 0.3, emoji: '🍎' },
  { name: 'Banana', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, emoji: '🍌' },
  { name: 'Chicken Breast (100g)', calories: 165, protein: 31, carbs: 0, fat: 3.6, emoji: '🍗' },
  { name: 'Brown Rice (100g)', calories: 111, protein: 2.6, carbs: 23, fat: 0.9, emoji: '🍚' },
  { name: 'Egg', calories: 78, protein: 6, carbs: 0.6, fat: 5, emoji: '🥚' },
]
