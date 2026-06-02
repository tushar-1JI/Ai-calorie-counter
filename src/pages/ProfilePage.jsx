import { useState } from 'react'
import toast from 'react-hot-toast'
import useGoalsStore from '../hooks/useGoals'
import useAIStore from '../hooks/useAI'
import { GOAL_OPTIONS, ACTIVITY_LEVELS, DEFAULT_GOALS } from '../constants'

// AI Chat Panel
function AIChat({ todayData }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '👋 Hi! I\'m Cal AI. Ask me anything about your nutrition, meal ideas, or how to hit your goals today!' }
  ])
  const [input, setInput] = useState('')
  const { chat, isLoading } = useAIStore()

  const send = async () => {
    if (!input.trim() || isLoading) return
    const userMsg = { role: 'user', content: input }
    const updated = [...messages, userMsg]
    setMessages(updated)
    setInput('')
    try {
      const reply = await chat(updated.slice(-10), todayData)
      setMessages(m => [...m, { role: 'assistant', content: reply }])
    } catch {
      setMessages(m => [...m, { role: 'assistant', content: '❌ Connection error. Please try again.' }])
    }
  }

  return (
    <div className="glass rounded-2xl overflow-hidden flex flex-col" style={{ maxHeight: 400 }}>
      <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--theme-card-border)' }}>
        <div className="font-semibold text-sm flex items-center gap-2">
          <span style={{ color: 'var(--theme-accent)' }}>✦</span> AI Nutrition Coach
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className="max-w-xs px-3 py-2 rounded-2xl text-sm leading-relaxed"
              style={{
                background: m.role === 'user' ? 'var(--theme-accent)' : 'rgba(255,255,255,0.08)',
                color: m.role === 'user' ? '#000' : 'inherit',
                borderRadius: m.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
              }}
            >
              {m.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="px-4 py-2 rounded-2xl text-sm" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <span className="animate-pulse">✦ thinking…</span>
            </div>
          </div>
        )}
      </div>
      <div className="p-3 border-t flex gap-2" style={{ borderColor: 'var(--theme-card-border)' }}>
        <input
          id="ai-chat-input"
          className="input-glass flex-1 px-3 py-2 text-sm"
          placeholder="Ask about nutrition…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
        />
        <button id="ai-chat-send" className="btn-accent px-4 py-2 text-sm font-bold rounded-xl" onClick={send} disabled={!input.trim() || isLoading}>
          →
        </button>
      </div>
    </div>
  )
}

// Goals editor
function GoalsEditor({ goals, onSave }) {
  const [edit, setEdit] = useState({ ...goals })
  const [open, setOpen] = useState(false)

  if (!open) return (
    <button id="edit-goals-btn" className="btn-ghost w-full py-3 text-sm font-semibold" onClick={() => setOpen(true)}>
      ✏️ Edit Nutrition Goals
    </button>
  )

  return (
    <div className="glass rounded-2xl p-4 space-y-3 animate-pop-in">
      <div className="font-semibold text-sm mb-1">Edit Goals</div>
      {[
        { key: 'calories', label: 'Calories (kcal)', unit: '' },
        { key: 'protein', label: 'Protein (g)', unit: 'g' },
        { key: 'carbs', label: 'Carbs (g)', unit: 'g' },
        { key: 'fat', label: 'Fat (g)', unit: 'g' },
        { key: 'fiber', label: 'Fiber (g)', unit: 'g' },
        { key: 'water', label: 'Water (cups)', unit: '' },
      ].map(({ key, label }) => (
        <div key={key} className="flex items-center gap-3">
          <label className="text-xs opacity-60 w-28 shrink-0">{label}</label>
          <input
            className="input-glass flex-1 px-3 py-2 text-sm text-right"
            type="number"
            value={edit[key] || ''}
            onChange={e => setEdit(f => ({ ...f, [key]: parseFloat(e.target.value) || 0 }))}
          />
        </div>
      ))}
      <div className="flex gap-2 pt-1">
        <button className="btn-ghost flex-1 py-2 text-sm" onClick={() => setOpen(false)}>Cancel</button>
        <button id="save-goals-btn" className="btn-accent flex-1 py-2 text-sm font-bold" onClick={() => { onSave(edit); setOpen(false); toast.success('Goals saved!') }}>Save</button>
      </div>
    </div>
  )
}

function ProfileCard({ profile, onEdit }) {
  const initials = profile?.name ? profile.name.slice(0, 2).toUpperCase() : '?'
  return (
    <div className="glass rounded-3xl p-6 flex items-center gap-4">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black font-display shrink-0"
        style={{ background: 'linear-gradient(135deg, var(--theme-gradient-from), var(--theme-gradient-to))', border: '2px solid var(--theme-accent)', boxShadow: '0 0 20px var(--theme-accent-glow)' }}
      >
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-bold text-lg font-display">{profile?.name || 'User'}</div>
        <div className="text-xs opacity-50 mt-0.5">
          {profile?.age ? `${profile.age} yrs` : ''}{profile?.weight ? ` · ${profile.weight}kg` : ''}{profile?.height ? ` · ${profile.height}cm` : ''}
        </div>
        {profile?.gender && <div className="text-xs opacity-40 mt-0.5 capitalize">{profile.gender}</div>}
      </div>
      <button id="edit-profile-btn" className="btn-ghost px-4 py-2 text-xs font-semibold" onClick={onEdit}>Edit</button>
    </div>
  )
}

function GoalsDisplay({ goals }) {
  const items = [
    { key: 'calories', label: 'Calories', unit: 'kcal', color: 'var(--theme-accent)' },
    { key: 'protein', label: 'Protein', unit: 'g', color: '#f472b6' },
    { key: 'carbs', label: 'Carbs', unit: 'g', color: '#fbbf24' },
    { key: 'fat', label: 'Fat', unit: 'g', color: '#34d399' },
    { key: 'fiber', label: 'Fiber', unit: 'g', color: '#a78bfa' },
    { key: 'water', label: 'Water', unit: 'cups', color: '#38bdf8' },
  ]
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-sm font-semibold opacity-70 mb-3">Daily Goals</div>
      <div className="grid grid-cols-2 gap-3">
        {items.map(({ key, label, unit, color }) => (
          <div key={key} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />
            <div className="flex-1 min-w-0">
              <div className="text-xs opacity-50">{label}</div>
              <div className="font-bold text-sm" style={{ color }}>{goals[key] || 0} <span className="font-normal opacity-50 text-xs">{unit}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function EditProfileModal({ profile, onSave, onClose }) {
  const [form, setForm] = useState({ ...profile })
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet glass-strong p-6 space-y-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <div className="font-bold text-lg">Edit Profile</div>
          <button className="opacity-50 text-xl" onClick={onClose}>✕</button>
        </div>
        {[
          { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
          { key: 'age', label: 'Age', type: 'number', placeholder: '25' },
          { key: 'weight', label: 'Weight (kg)', type: 'number', placeholder: '70' },
          { key: 'height', label: 'Height (cm)', type: 'number', placeholder: '170' },
        ].map(({ key, label, type, placeholder }) => (
          <div key={key}>
            <label className="text-xs opacity-60 block mb-1">{label}</label>
            <input
              id={`profile-${key}`}
              className="input-glass w-full px-4 py-3 text-sm"
              type={type}
              placeholder={placeholder}
              value={form[key] || ''}
              onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
            />
          </div>
        ))}
        <div>
          <label className="text-xs opacity-60 block mb-1">Gender</label>
          <div className="grid grid-cols-2 gap-3">
            {['male', 'female'].map(g => (
              <button
                key={g}
                className="py-3 rounded-2xl font-semibold text-sm capitalize transition-all"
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
        <button
          id="save-profile-btn"
          className="btn-accent w-full py-3 font-bold"
          onClick={() => { onSave(form); onClose(); toast.success('Profile saved!') }}
        >
          Save Profile
        </button>
      </div>
    </div>
  )
}

export default function ProfilePage() {
  const [editingProfile, setEditingProfile] = useState(false)
  const { profile, goals, setProfile, setGoals } = useGoalsStore()
  const { clearLogs } = useAIStore()
  const logs = useAIStore(s => s.logs)

  const handleClearData = () => {
    if (!confirm('Clear all your food diary data? This cannot be undone.')) return
    localStorage.clear()
    window.location.reload()
  }

  return (
    <div className="px-4 pt-4 pb-4 space-y-4 relative z-10">
      <div className="animate-slide-up">
        <h1 className="text-2xl font-bold font-display gradient-text mb-1">Profile</h1>
        <p className="text-xs opacity-50">Personalize your nutrition plan</p>
      </div>

      <div className="animate-slide-up">
        <ProfileCard profile={profile} onEdit={() => setEditingProfile(true)} />
      </div>

      <div className="animate-slide-up">
        <GoalsDisplay goals={goals} />
      </div>

      <div className="animate-slide-up">
        <GoalsEditor goals={goals} onSave={setGoals} />
      </div>

      {/* AI Chat */}
      <div className="animate-slide-up">
        <AIChat todayData={{ goals, profile }} />
      </div>

      {/* AI Log stats */}
      {logs.length > 0 && (
        <div className="glass rounded-2xl p-4 animate-slide-up">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold opacity-70">AI Usage</div>
            <button id="clear-ai-logs-btn" className="text-xs opacity-40 hover:opacity-70" onClick={() => { clearLogs(); toast.success('AI logs cleared') }}>Clear</button>
          </div>
          <div className="text-xs opacity-50">{logs.length} AI requests made</div>
          <div className="text-xs opacity-40 mt-1">
            {logs.filter(l => l.mode === 'mock').length} demo · {logs.filter(l => l.mode === 'live').length} live
          </div>
        </div>
      )}

      {/* App info & danger zone */}
      <div className="glass rounded-2xl p-4 space-y-3 animate-slide-up">
        <div className="text-sm font-semibold opacity-70">App</div>
        <div className="text-xs opacity-40">Cal AI v1.0.0 · All data stored locally on your device</div>
        <div className="text-xs opacity-40">Add your OpenAI API key in <code className="opacity-70">.env</code> to enable live AI features</div>
        <button
          id="clear-all-data-btn"
          className="w-full py-3 rounded-xl text-xs font-semibold text-red-400 border border-red-500/30"
          style={{ background: 'rgba(239,68,68,0.08)' }}
          onClick={handleClearData}
        >
          ⚠️ Clear All Data
        </button>
      </div>

      {editingProfile && (
        <EditProfileModal
          profile={profile || {}}
          onSave={setProfile}
          onClose={() => setEditingProfile(false)}
        />
      )}
    </div>
  )
}
