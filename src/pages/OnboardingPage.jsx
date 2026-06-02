import { useState } from 'react'
import useGoalsStore from '../hooks/useGoals'
import { GOAL_OPTIONS, ACTIVITY_LEVELS } from '../constants'

const STEPS = ['welcome', 'name', 'stats', 'goal', 'activity', 'done']

export default function OnboardingPage({ onComplete }) {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: '', gender: 'male', age: '', weight: '', height: '',
    goal: 'maintain', activity: 'moderate', unit: 'metric',
  })
  const { setProfile, setGoals, calculateTDEE, completeOnboarding } = useGoalsStore()

  const next = () => setStep(s => Math.min(s + 1, STEPS.length - 1))
  const prev = () => setStep(s => Math.max(s - 1, 0))

  const handleFinish = () => {
    const goalOpt = GOAL_OPTIONS.find(g => g.id === form.goal)
    const actOpt = ACTIVITY_LEVELS.find(a => a.id === form.activity)
    const goals = calculateTDEE({
      weight: parseFloat(form.weight) || 70,
      height: parseFloat(form.height) || 170,
      age: parseInt(form.age) || 25,
      gender: form.gender,
      activityMultiplier: actOpt?.multiplier || 1.55,
      goalMultiplier: goalOpt?.tdee_multiplier || 1.0,
    })
    setProfile({ name: form.name, gender: form.gender, age: form.age, weight: form.weight, height: form.height, unit: form.unit })
    setGoals(goals)
    completeOnboarding()
    onComplete()
  }

  const current = STEPS[step]

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 py-10 relative z-10">
      {/* Progress dots */}
      <div className="flex gap-2 mb-8">
        {STEPS.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === step ? 24 : 8,
              height: 8,
              borderRadius: 9999,
              background: i <= step ? 'var(--theme-accent)' : 'rgba(255,255,255,0.2)',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      <div className="glass rounded-3xl p-8 w-full max-w-sm animate-slide-up" style={{ maxWidth: 380 }}>
        {current === 'welcome' && (
          <div className="text-center">
            <div className="text-7xl mb-4 animate-float">🥗</div>
            <h1 className="text-3xl font-bold font-display gradient-text mb-3">Cal AI</h1>
            <p className="text-sm opacity-70 mb-6 leading-relaxed">
              Your intelligent nutrition companion — powered by AI vision, personalized for you.
            </p>
            <ul className="text-left space-y-3 mb-6">
              {['📸 AI food recognition', '🎯 Personalized calorie goals', '📊 Macro & micro tracking', '🔥 Streak system & rewards'].map(f => (
                <li key={f} className="flex items-center gap-3 text-sm opacity-80">
                  <span>{f.slice(0, 2)}</span>
                  <span>{f.slice(3)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {current === 'name' && (
          <div>
            <h2 className="text-2xl font-bold font-display mb-2">What's your name?</h2>
            <p className="text-sm opacity-60 mb-6">We'll personalize your experience</p>
            <input
              id="onboard-name"
              className="input-glass w-full px-4 py-3 text-lg mb-4"
              placeholder="Your first name"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              autoFocus
            />
            <div className="grid grid-cols-2 gap-3">
              {['male', 'female'].map(g => (
                <button
                  key={g}
                  id={`gender-${g}`}
                  className="py-3 rounded-2xl font-semibold text-sm transition-all"
                  style={{
                    background: form.gender === g ? 'var(--theme-accent)' : 'rgba(255,255,255,0.08)',
                    color: form.gender === g ? '#000' : 'inherit',
                    border: form.gender === g ? 'none' : '1px solid rgba(255,255,255,0.15)',
                  }}
                  onClick={() => setForm(f => ({ ...f, gender: g }))}
                >
                  {g === 'male' ? '♂️ Male' : '♀️ Female'}
                </button>
              ))}
            </div>
          </div>
        )}

        {current === 'stats' && (
          <div>
            <h2 className="text-2xl font-bold font-display mb-2">Your stats</h2>
            <p className="text-sm opacity-60 mb-6">Used to calculate your calorie goal</p>
            <div className="space-y-4">
              <div>
                <label className="text-xs opacity-60 mb-1 block">Age</label>
                <input id="onboard-age" className="input-glass w-full px-4 py-3" type="number" placeholder="25" value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs opacity-60 mb-1 block">Weight (kg)</label>
                  <input id="onboard-weight" className="input-glass w-full px-4 py-3" type="number" placeholder="70" value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))} />
                </div>
                <div>
                  <label className="text-xs opacity-60 mb-1 block">Height (cm)</label>
                  <input id="onboard-height" className="input-glass w-full px-4 py-3" type="number" placeholder="170" value={form.height} onChange={e => setForm(f => ({ ...f, height: e.target.value }))} />
                </div>
              </div>
            </div>
          </div>
        )}

        {current === 'goal' && (
          <div>
            <h2 className="text-2xl font-bold font-display mb-2">Your goal</h2>
            <p className="text-sm opacity-60 mb-6">What are you aiming for?</p>
            <div className="space-y-3">
              {GOAL_OPTIONS.map(g => (
                <button
                  key={g.id}
                  id={`goal-${g.id}`}
                  className="w-full p-4 rounded-2xl text-left transition-all"
                  style={{
                    background: form.goal === g.id ? 'var(--theme-accent)' : 'rgba(255,255,255,0.08)',
                    color: form.goal === g.id ? '#000' : 'inherit',
                    border: form.goal === g.id ? 'none' : '1px solid rgba(255,255,255,0.15)',
                  }}
                  onClick={() => setForm(f => ({ ...f, goal: g.id }))}
                >
                  <span className="text-2xl mr-3">{g.emoji}</span>
                  <span className="font-semibold">{g.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {current === 'activity' && (
          <div>
            <h2 className="text-2xl font-bold font-display mb-2">Activity level</h2>
            <p className="text-sm opacity-60 mb-6">How active are you?</p>
            <div className="space-y-2">
              {ACTIVITY_LEVELS.map(a => (
                <button
                  key={a.id}
                  id={`activity-${a.id}`}
                  className="w-full p-3 rounded-xl text-left transition-all"
                  style={{
                    background: form.activity === a.id ? 'var(--theme-accent)' : 'rgba(255,255,255,0.08)',
                    color: form.activity === a.id ? '#000' : 'inherit',
                    border: form.activity === a.id ? 'none' : '1px solid rgba(255,255,255,0.15)',
                  }}
                  onClick={() => setForm(f => ({ ...f, activity: a.id }))}
                >
                  <div className="font-semibold text-sm">{a.label}</div>
                  <div className="text-xs opacity-70">{a.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {current === 'done' && (
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce-y">🎉</div>
            <h2 className="text-2xl font-bold font-display mb-3 gradient-text">You're all set!</h2>
            <p className="text-sm opacity-70 mb-2">Welcome{form.name ? `, ${form.name}` : ''}!</p>
            <p className="text-xs opacity-50">Your personalized nutrition goals have been calculated. Start logging your first meal!</p>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3 mt-8">
          {step > 0 && current !== 'done' && (
            <button className="btn-ghost px-5 py-3 font-semibold text-sm" onClick={prev} id="onboard-back">
              Back
            </button>
          )}
          {current !== 'done' ? (
            <button
              className="btn-accent flex-1 py-3 text-sm font-semibold"
              onClick={next}
              id="onboard-next"
            >
              {step === 0 ? 'Get Started' : 'Continue'} →
            </button>
          ) : (
            <button
              className="btn-accent flex-1 py-3 text-sm font-semibold"
              onClick={handleFinish}
              id="onboard-finish"
            >
              Start Tracking! 🚀
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
