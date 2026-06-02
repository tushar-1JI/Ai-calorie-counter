import { useState } from 'react'
import toast from 'react-hot-toast'
import useFoodStore from '../hooks/useFood'
import useGoalsStore from '../hooks/useGoals'
import { MEAL_CONFIG } from '../constants'

function MacroChip({ label, value, color }) {
  return (
    <span
      className="px-2 py-0.5 rounded-full text-xs font-semibold"
      style={{ background: `${color}20`, color, border: `1px solid ${color}30` }}
    >
      {label}: {Math.round(value)}g
    </span>
  )
}

function FoodItem({ entry, mealType, onRemove }) {
  const [removing, setRemoving] = useState(false)
  const handleRemove = () => {
    setRemoving(true)
    setTimeout(() => { onRemove(mealType, entry.id); setRemoving(false) }, 300)
  }
  return (
    <div
      className="food-entry-card"
      style={{ opacity: removing ? 0 : 1, transform: removing ? 'translateX(20px)' : 'none', transition: 'all 0.3s ease' }}
    >
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-sm truncate">{entry.name}</div>
        <div className="flex gap-1.5 mt-1 flex-wrap">
          <MacroChip label="P" value={entry.protein || 0} color="#f472b6" />
          <MacroChip label="C" value={entry.carbs || 0} color="#fbbf24" />
          <MacroChip label="F" value={entry.fat || 0} color="#34d399" />
        </div>
        {entry.serving && <div className="text-xs opacity-40 mt-1">{entry.serving}</div>}
      </div>
      <div className="flex flex-col items-end gap-2 shrink-0">
        <div className="font-bold text-sm" style={{ color: 'var(--theme-accent)' }}>{entry.calories} kcal</div>
        <button
          className="text-xs opacity-40 hover:opacity-80 hover:text-red-400 transition-colors"
          onClick={handleRemove}
        >
          ✕
        </button>
      </div>
    </div>
  )
}

function MealSection({ mealKey, entries, onRemove }) {
  const cfg = MEAL_CONFIG[mealKey]
  const total = entries.reduce((s, e) => s + (e.calories || 0), 0)
  const [open, setOpen] = useState(true)

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {/* Header */}
      <button
        id={`meal-section-${mealKey}`}
        className="w-full flex items-center justify-between px-4 py-3"
        style={{ background: cfg.gradient }}
        onClick={() => setOpen(o => !o)}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">{cfg.emoji}</span>
          <div className="text-left">
            <div className="font-semibold text-sm">{cfg.label}</div>
            <div className="text-xs opacity-70">{entries.length} item{entries.length !== 1 ? 's' : ''}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm">{Math.round(total)} kcal</span>
          <span className="text-xs opacity-70">{open ? '▲' : '▼'}</span>
        </div>
      </button>
      {/* Entries */}
      {open && (
        <div className="p-3 space-y-2">
          {entries.length === 0 ? (
            <div className="text-xs opacity-40 text-center py-4">No items logged yet</div>
          ) : (
            entries.map(e => <FoodItem key={e.id} entry={e} mealType={mealKey} onRemove={onRemove} />)
          )}
        </div>
      )}
    </div>
  )
}

function DateNav({ date, onChange }) {
  const today = new Date().toISOString().slice(0, 10)
  const isToday = date === today

  const shift = (delta) => {
    const d = new Date(date)
    d.setDate(d.getDate() + delta)
    onChange(d.toISOString().slice(0, 10))
  }

  const formatted = new Date(date + 'T12:00:00').toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })

  return (
    <div className="flex items-center justify-between glass rounded-2xl px-4 py-3">
      <button id="diary-prev-day" className="btn-ghost px-3 py-1.5 text-sm" onClick={() => shift(-1)}>←</button>
      <div className="text-center">
        <div className="font-semibold text-sm">{isToday ? 'Today' : formatted}</div>
        {!isToday && <div className="text-xs opacity-40">{formatted}</div>}
      </div>
      <button
        id="diary-next-day"
        className="btn-ghost px-3 py-1.5 text-sm"
        onClick={() => shift(1)}
        disabled={isToday}
        style={{ opacity: isToday ? 0.3 : 1 }}
      >→</button>
    </div>
  )
}

function DayTotals({ totals, goals }) {
  const pct = Math.min(100, (totals.calories / Math.max(1, goals.calories)) * 100)
  const over = totals.calories > goals.calories
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-sm font-semibold">Total Calories</span>
        <span className="font-black text-lg font-display" style={{ color: over ? '#ef4444' : 'var(--theme-accent)' }}>
          {totals.calories.toLocaleString()} / {goals.calories.toLocaleString()}
        </span>
      </div>
      <div className="macro-bar-track mb-3">
        <div className="macro-bar-fill" style={{ width: `${pct}%`, background: over ? '#ef4444' : 'var(--theme-accent)' }} />
      </div>
      <div className="grid grid-cols-3 gap-3 text-center text-xs">
        <div>
          <div className="font-bold" style={{ color: '#f472b6' }}>{totals.protein}g</div>
          <div className="opacity-50">Protein</div>
        </div>
        <div>
          <div className="font-bold" style={{ color: '#fbbf24' }}>{totals.carbs}g</div>
          <div className="opacity-50">Carbs</div>
        </div>
        <div>
          <div className="font-bold" style={{ color: '#34d399' }}>{totals.fat}g</div>
          <div className="opacity-50">Fat</div>
        </div>
      </div>
    </div>
  )
}

export default function DiaryPage() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const { getDayMeals, getDayTotals, removeFoodEntry } = useFoodStore()
  const { goals } = useGoalsStore()

  const meals = getDayMeals(date)
  const totals = getDayTotals(date)

  const handleRemove = (mealType, entryId) => {
    removeFoodEntry(mealType, entryId)
    toast.success('Entry removed')
  }

  return (
    <div className="px-4 pt-4 pb-4 space-y-4 relative z-10">
      <div className="animate-slide-up">
        <h1 className="text-2xl font-bold font-display gradient-text mb-1">Food Diary</h1>
        <p className="text-xs opacity-50">Review and manage your meals</p>
      </div>

      <div className="animate-slide-up">
        <DateNav date={date} onChange={setDate} />
      </div>

      <div className="animate-slide-up">
        <DayTotals totals={totals} goals={goals} />
      </div>

      <div className="space-y-3 animate-slide-up">
        {Object.keys(MEAL_CONFIG).map(key => (
          <MealSection
            key={key}
            mealKey={key}
            entries={meals[key] || []}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  )
}
