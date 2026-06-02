import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import useFoodStore from '../hooks/useFood'
import useGoalsStore from '../hooks/useGoals'
import useStreakStore from '../hooks/useStreak'
import useThemeStore from '../hooks/useTheme'
import { getGreeting } from '../themes/timeThemes'
import { SCORE_THRESHOLDS } from '../constants'

function CalorieRing({ consumed, goal, size = 200 }) {
  const pct = Math.min(1, consumed / Math.max(1, goal))
  const radius = (size - 24) / 2
  const circ = 2 * Math.PI * radius
  const strokeDash = circ * pct
  const remaining = Math.max(0, goal - consumed)
  const over = consumed > goal

  return (
    <div className="calorie-ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ position: 'absolute', inset: 0 }}>
        {/* Track */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={12}
        />
        {/* Progress */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none"
          stroke={over ? '#ef4444' : 'var(--theme-accent)'}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={`${strokeDash} ${circ}`}
          style={{
            filter: `drop-shadow(0 0 8px ${over ? '#ef4444' : 'var(--theme-accent)'})`,
            transform: 'rotate(-90deg)',
            transformOrigin: '50% 50%',
            transition: 'stroke-dasharray 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
      </svg>
      {/* Center text */}
      <div className="flex flex-col items-center justify-center z-10" style={{ width: size - 40, textAlign: 'center' }}>
        <div className="font-display font-black" style={{ fontSize: size * 0.14, lineHeight: 1.1, color: over ? '#ef4444' : 'var(--theme-accent)' }}>
          {consumed.toLocaleString()}
        </div>
        <div style={{ fontSize: size * 0.065, opacity: 0.5, lineHeight: 1.2 }}>kcal</div>
        <div style={{ fontSize: size * 0.065, opacity: 0.7, lineHeight: 1.4 }}>
          {over ? `${(consumed - goal).toLocaleString()} over` : `${remaining.toLocaleString()} left`}
        </div>
      </div>
    </div>
  )
}

function MacroBar({ label, value, goal, color, unit = 'g' }) {
  const pct = Math.min(100, (value / Math.max(1, goal)) * 100)
  return (
    <div className="flex-1 min-w-0">
      <div className="flex justify-between items-baseline mb-1">
        <span className="text-xs font-medium opacity-70">{label}</span>
        <span className="text-xs font-bold" style={{ color }}>{Math.round(value)}<span className="opacity-50 font-normal">/{goal}{unit}</span></span>
      </div>
      <div className="macro-bar-track">
        <div className="macro-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  )
}

function ScoreBadge({ score }) {
  const entry = Object.values(SCORE_THRESHOLDS).find(t => score <= t.max) || SCORE_THRESHOLDS.excellent
  return (
    <div
      className="px-3 py-1 rounded-full text-xs font-bold"
      style={{ background: `${entry.color}22`, color: entry.color, border: `1px solid ${entry.color}44` }}
    >
      {entry.label}
    </div>
  )
}

function WaterTracker({ today, goal }) {
  const { addWater } = useFoodStore()
  const cups = Array.from({ length: goal }, (_, i) => i < today)
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="font-semibold text-sm">💧 Hydration</div>
          <div className="text-xs opacity-50">{today} / {goal} cups</div>
        </div>
        <button id="add-water-btn" className="btn-accent px-4 py-2 text-xs font-bold rounded-xl" onClick={() => addWater(1)}>
          + Cup
        </button>
      </div>
      <div className="flex gap-1 flex-wrap">
        {cups.map((filled, i) => (
          <span key={i} style={{ fontSize: 20, filter: filled ? 'none' : 'grayscale(1) opacity(0.3)', transition: 'filter 0.3s' }}>
            💧
          </span>
        ))}
      </div>
    </div>
  )
}

export default function HomePage() {
  const navigate = useNavigate()
  const { getTodayTotals, getTodayWater, calculateScore } = useFoodStore()
  const { goals, profile } = useGoalsStore()
  const { getStreak, getFireMode } = useStreakStore()
  const { activeTheme } = useThemeStore()

  const totals = getTodayTotals()
  const water = getTodayWater()
  const streak = getStreak()
  const fireMode = getFireMode()
  const score = calculateScore(totals, goals)
  const greeting = getGreeting(activeTheme, profile?.name || '')

  const fireColor = fireMode === 'rainbow' ? 'var(--theme-accent)' : fireMode === 'blue' ? '#3b82f6' : '#f97316'

  return (
    <div className="px-4 pt-4 pb-4 space-y-4 relative z-10">
      {/* Header */}
      <div className="flex items-center justify-between animate-slide-up">
        <div>
          <div className="text-xl font-bold font-display gradient-text">{greeting}</div>
          <div className="text-xs opacity-50 mt-0.5">{new Date().toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
        </div>
        <div className="flex items-center gap-3">
          {streak > 0 && (
            <div
              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold"
              style={{ background: `${fireColor}22`, border: `1px solid ${fireColor}44`, color: fireColor }}
            >
              <span className="flame-icon">🔥</span>
              {streak}d
            </div>
          )}
          <button
            id="home-ai-chat-btn"
            onClick={() => navigate('/log')}
            className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
            style={{ background: 'var(--theme-accent)', color: '#000', boxShadow: '0 0 16px var(--theme-accent-glow)' }}
          >
            ✦
          </button>
        </div>
      </div>

      {/* Calorie Ring + Score */}
      <div className="glass rounded-3xl p-6 flex flex-col items-center animate-slide-up">
        <CalorieRing consumed={totals.calories} goal={goals.calories} size={190} />
        <div className="mt-4 flex items-center gap-3">
          <ScoreBadge score={score} />
          <span className="text-xs opacity-40">Nutrition Score: <strong style={{ color: 'var(--theme-accent)' }}>{score}/100</strong></span>
        </div>
        <div className="text-xs opacity-40 mt-1">Goal: {goals.calories.toLocaleString()} kcal</div>
      </div>

      {/* Macros */}
      <div className="glass rounded-2xl p-4 space-y-3 animate-slide-up">
        <div className="text-sm font-semibold opacity-70 mb-1">Macros</div>
        <div className="flex gap-4">
          <MacroBar label="Protein" value={totals.protein} goal={goals.protein} color="#f472b6" />
          <MacroBar label="Carbs" value={totals.carbs} goal={goals.carbs} color="#fbbf24" />
          <MacroBar label="Fat" value={totals.fat} goal={goals.fat} color="#34d399" />
        </div>
        {goals.fiber > 0 && (
          <MacroBar label="Fiber" value={totals.fiber} goal={goals.fiber} color="#a78bfa" />
        )}
      </div>

      {/* Water Tracker */}
      <div className="animate-slide-up">
        <WaterTracker today={water} goal={goals.water || 8} />
      </div>

      {/* Quick Action */}
      <button
        id="home-log-meal-btn"
        className="btn-accent w-full py-4 text-base font-bold rounded-2xl flex items-center justify-center gap-2 animate-slide-up"
        onClick={() => navigate('/log')}
      >
        <span>📸</span> Log a Meal
      </button>

      {/* Mini diary preview */}
      <TodayMealPreview />
    </div>
  )
}

function TodayMealPreview() {
  const navigate = useNavigate()
  const { getTodayMeals } = useFoodStore()
  const meals = getTodayMeals()
  const MEAL_EMOJIS = { breakfast: '🌅', lunch: '☀️', dinner: '🌆', snacks: '🌙' }

  const hasAny = Object.values(meals).some(m => m.length > 0)
  if (!hasAny) return null

  return (
    <div className="glass rounded-2xl p-4 animate-slide-up">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-semibold opacity-70">Today's Meals</div>
        <button id="home-see-diary-btn" className="text-xs font-semibold" style={{ color: 'var(--theme-accent)' }} onClick={() => navigate('/diary')}>See all →</button>
      </div>
      <div className="space-y-2">
        {Object.entries(meals).map(([type, entries]) => {
          if (!entries.length) return null
          const total = entries.reduce((s, e) => s + (e.calories || 0), 0)
          return (
            <div key={type} className="flex items-center justify-between text-sm">
              <span>{MEAL_EMOJIS[type]} {type.charAt(0).toUpperCase() + type.slice(1)}</span>
              <span className="font-semibold" style={{ color: 'var(--theme-accent)' }}>{Math.round(total)} kcal</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
