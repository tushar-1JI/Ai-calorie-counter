import useFoodStore from '../hooks/useFood'
import useGoalsStore from '../hooks/useGoals'
import useStreakStore from '../hooks/useStreak'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, Cell
} from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(34,211,238,0.3)', borderRadius: 10, padding: '8px 12px', fontSize: 12 }}>
      <div style={{ opacity: 0.6, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {Math.round(p.value)}{p.name === 'Calories' ? ' kcal' : 'g'}</div>
      ))}
    </div>
  )
}

function WeekCalorieChart({ data, goal }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-sm font-semibold opacity-70 mb-4">7-Day Calories</div>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
          <defs>
            <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--theme-accent)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="var(--theme-accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          {/* Goal line */}
          <Area type="monotone" dataKey={() => goal} stroke="rgba(255,255,255,0.15)" fill="none" strokeDasharray="4 4" name="Goal" dot={false} />
          <Area
            type="monotone" dataKey="calories" stroke="var(--theme-accent)"
            fill="url(#calGrad)" strokeWidth={2} dot={{ fill: 'var(--theme-accent)', r: 3 }}
            name="Calories"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function MacroBreakdown({ data }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-sm font-semibold opacity-70 mb-4">Macro Trend (7 days)</div>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="protein" name="Protein" fill="#f472b6" radius={[3, 3, 0, 0]} maxBarSize={12} />
          <Bar dataKey="carbs" name="Carbs" fill="#fbbf24" radius={[3, 3, 0, 0]} maxBarSize={12} />
          <Bar dataKey="fat" name="Fat" fill="#34d399" radius={[3, 3, 0, 0]} maxBarSize={12} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

function StreakHeatmap({ data }) {
  const weeks = []
  for (let i = 0; i < data.length; i += 7) weeks.push(data.slice(i, i + 7))

  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-sm font-semibold opacity-70 mb-4">90-Day Activity</div>
      <div className="flex gap-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1 flex-1">
            {week.map((day, di) => (
              <div
                key={di}
                title={day.date}
                style={{
                  height: 10,
                  borderRadius: 2,
                  background: day.active ? 'var(--theme-accent)' : 'rgba(255,255,255,0.08)',
                  transition: 'background 0.2s',
                }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs opacity-40 mt-2">
        <span>90 days ago</span>
        <span>Today</span>
      </div>
    </div>
  )
}

function StatCard({ label, value, unit, color, emoji }) {
  return (
    <div className="glass rounded-2xl p-4 flex flex-col items-center gap-1 text-center">
      <div className="text-2xl">{emoji}</div>
      <div className="font-black text-2xl font-display" style={{ color }}>{value}</div>
      <div className="text-xs opacity-50 font-medium">{unit}</div>
      <div className="text-xs opacity-40">{label}</div>
    </div>
  )
}

export default function HistoryPage() {
  const { getLast7Days } = useFoodStore()
  const { goals } = useGoalsStore()
  const { getStreak, getHeatmapData } = useStreakStore()

  const days = getLast7Days()
  const streak = getStreak()
  const heatmap = getHeatmapData()

  const avgCals = days.length ? Math.round(days.reduce((s, d) => s + d.calories, 0) / days.filter(d => d.calories > 0).length || 0) : 0
  const daysLogged = heatmap.filter(d => d.active).length

  return (
    <div className="px-4 pt-4 pb-4 space-y-4 relative z-10">
      <div className="animate-slide-up">
        <h1 className="text-2xl font-bold font-display gradient-text mb-1">Progress</h1>
        <p className="text-xs opacity-50">Track your nutrition trends</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-3 animate-slide-up">
        <StatCard label="Current Streak" value={streak} unit="days" color="#f97316" emoji="🔥" />
        <StatCard label="Avg Calories" value={avgCals} unit="kcal/day" color="var(--theme-accent)" emoji="📊" />
        <StatCard label="Days Logged" value={daysLogged} unit="of 90" color="#a78bfa" emoji="📅" />
      </div>

      {/* Charts */}
      <div className="animate-slide-up">
        <WeekCalorieChart data={days} goal={goals.calories} />
      </div>
      <div className="animate-slide-up">
        <MacroBreakdown data={days} />
      </div>
      <div className="animate-slide-up">
        <StreakHeatmap data={heatmap} />
      </div>

      {/* Weekly summary */}
      <div className="glass rounded-2xl p-4 animate-slide-up">
        <div className="text-sm font-semibold opacity-70 mb-3">This Week</div>
        <div className="space-y-2">
          {days.slice(-7).map(d => {
            const pct = Math.min(100, (d.calories / Math.max(1, goals.calories)) * 100)
            const over = d.calories > goals.calories
            return (
              <div key={d.date} className="flex items-center gap-3">
                <div className="text-xs opacity-50 w-8">{d.label}</div>
                <div className="flex-1 macro-bar-track">
                  <div
                    className="macro-bar-fill"
                    style={{ width: `${pct}%`, background: over ? '#ef4444' : 'var(--theme-accent)' }}
                  />
                </div>
                <div className="text-xs font-semibold w-16 text-right" style={{ color: over ? '#ef4444' : 'var(--theme-accent)' }}>
                  {d.calories > 0 ? `${d.calories.toLocaleString()} kcal` : '—'}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
