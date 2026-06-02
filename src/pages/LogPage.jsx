import { useState, useRef, useCallback } from 'react'
import toast from 'react-hot-toast'
import useFoodStore from '../hooks/useFood'
import useAIStore from '../hooks/useAI'
import useStreakStore from '../hooks/useStreak'
import { MEAL_TYPES, MEAL_CONFIG, QUICK_ADD_FOODS } from '../constants'

const TABS = ['camera', 'voice', 'search', 'quick', 'recipe']

function TabBar({ active, onChange }) {
  const tabs = [
    { id: 'camera', label: '📸 AI Scan' },
    { id: 'voice', label: '🎙️ Voice' },
    { id: 'search', label: '🔍 Search' },
    { id: 'quick', label: '⚡ Quick' },
    { id: 'recipe', label: '👨‍🍳 Recipe' },
  ]
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
      {tabs.map(t => (
        <button
          key={t.id}
          id={`log-tab-${t.id}`}
          className="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all"
          style={{
            background: active === t.id ? 'var(--theme-accent)' : 'rgba(255,255,255,0.08)',
            color: active === t.id ? '#000' : 'inherit',
            border: active === t.id ? 'none' : '1px solid rgba(255,255,255,0.15)',
          }}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

function MealSelector({ selected, onChange }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {Object.entries(MEAL_CONFIG).map(([key, cfg]) => (
        <button
          key={key}
          id={`meal-select-${key}`}
          className="flex flex-col items-center gap-1 py-3 rounded-2xl text-xs font-semibold transition-all"
          style={{
            background: selected === key ? 'var(--theme-accent)' : 'rgba(255,255,255,0.08)',
            color: selected === key ? '#000' : 'inherit',
            border: selected === key ? 'none' : '1px solid rgba(255,255,255,0.15)',
          }}
          onClick={() => onChange(key)}
        >
          <span className="text-xl">{cfg.emoji}</span>
          {cfg.label}
        </button>
      ))}
    </div>
  )
}

function FoodResult({ data, mealType, onAdd, onCancel }) {
  if (!data) return null
  return (
    <div className="glass rounded-2xl p-5 animate-pop-in">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="font-bold text-base">{data.name}</div>
          <div className="text-xs opacity-50 mt-0.5">{data.serving || '1 serving'}</div>
          {data.confidence && (
            <div className="text-xs mt-1" style={{ color: 'var(--theme-accent)' }}>
              {data.confidence}% confidence {data.items ? `· ${data.items.slice(0, 2).join(', ')}` : ''}
            </div>
          )}
        </div>
        <div className="text-3xl font-black font-display" style={{ color: 'var(--theme-accent)' }}>
          {data.calories}
          <span className="text-sm font-normal opacity-50 ml-1">kcal</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'Protein', val: data.protein, color: '#f472b6' },
          { label: 'Carbs', val: data.carbs, color: '#fbbf24' },
          { label: 'Fat', val: data.fat, color: '#34d399' },
        ].map(m => (
          <div key={m.label} className="text-center py-2 rounded-xl" style={{ background: `${m.color}18`, border: `1px solid ${m.color}33` }}>
            <div className="font-bold text-sm" style={{ color: m.color }}>{Math.round(m.val)}g</div>
            <div className="text-xs opacity-50">{m.label}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        <button id="result-cancel-btn" className="btn-ghost flex-1 py-3 text-sm font-semibold" onClick={onCancel}>Retry</button>
        <button
          id="result-add-btn"
          className="btn-accent flex-1 py-3 text-sm font-bold"
          onClick={() => onAdd(data, mealType)}
        >
          Add to {MEAL_CONFIG[mealType]?.label}
        </button>
      </div>
    </div>
  )
}

// === CAMERA TAB ===
function CameraTab({ onResult }) {
  const fileRef = useRef(null)
  const { analyzeFood, isLoading } = useAIStore()

  const handleFile = async (file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = async (e) => {
      const base64 = e.target.result.split(',')[1]
      try {
        const result = await analyzeFood(base64)
        onResult(result)
      } catch {
        toast.error('Failed to analyze image. Try again.')
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-4">
      <div
        id="camera-drop-zone"
        className="border-2 border-dashed rounded-2xl p-8 flex flex-col items-center gap-4 cursor-pointer transition-all"
        style={{ borderColor: 'var(--theme-accent)', background: 'rgba(255,255,255,0.03)' }}
        onClick={() => fileRef.current?.click()}
        onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]) }}
        onDragOver={e => e.preventDefault()}
      >
        <div className="text-5xl animate-float">📸</div>
        <div className="text-center">
          <div className="font-semibold mb-1">Take or upload a photo</div>
          <div className="text-xs opacity-50">AI will analyze your food & estimate calories</div>
        </div>
        <button className="btn-accent px-6 py-3 text-sm font-bold rounded-xl">
          {isLoading ? 'Analyzing…' : 'Open Camera / Gallery'}
        </button>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={e => handleFile(e.target.files[0])}
      />
      {isLoading && (
        <div className="glass rounded-2xl p-6 flex flex-col items-center gap-3">
          <div className="text-3xl animate-spin-slow">✦</div>
          <div className="text-sm font-semibold gradient-text">AI is analyzing your food…</div>
          <div className="text-xs opacity-50">This takes a few seconds</div>
        </div>
      )}
    </div>
  )
}

// === VOICE TAB ===
function VoiceTab({ onResult }) {
  const [transcript, setTranscript] = useState('')
  const [listening, setListening] = useState(false)
  const { parseVoice, isLoading } = useAIStore()
  const recogRef = useRef(null)

  const startListen = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { toast.error('Speech recognition not supported in this browser'); return }
    const r = new SR()
    r.lang = 'en-US'
    r.continuous = false
    r.interimResults = true
    r.onresult = e => {
      const t = Array.from(e.results).map(r => r[0].transcript).join('')
      setTranscript(t)
    }
    r.onend = () => setListening(false)
    r.start()
    recogRef.current = r
    setListening(true)
  }

  const stopListen = () => {
    recogRef.current?.stop()
    setListening(false)
  }

  const handleParse = async () => {
    if (!transcript.trim()) return
    try {
      const result = await parseVoice(transcript)
      onResult(result)
    } catch {
      toast.error('Could not parse food entry')
    }
  }

  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-6 flex flex-col items-center gap-4">
        <button
          id="voice-btn"
          className="w-24 h-24 rounded-full flex items-center justify-center text-4xl transition-all"
          style={{
            background: listening ? '#ef4444' : 'var(--theme-accent)',
            boxShadow: listening ? '0 0 0 0 rgba(239,68,68,0.5)' : '0 0 20px var(--theme-accent-glow)',
            animation: listening ? 'pulseRing 1s ease-out infinite' : 'none',
            color: '#000',
          }}
          onClick={listening ? stopListen : startListen}
        >
          🎙️
        </button>
        <div className="text-sm font-semibold">{listening ? 'Listening…' : 'Tap to speak'}</div>
        <div className="text-xs opacity-50 text-center">Say something like: "I had 2 eggs and a banana for breakfast"</div>
      </div>
      {transcript && (
        <div className="glass rounded-xl p-4">
          <div className="text-xs opacity-50 mb-1">Transcript</div>
          <div className="text-sm font-medium italic">"{transcript}"</div>
        </div>
      )}
      <textarea
        id="voice-text-input"
        className="input-glass w-full px-4 py-3 text-sm resize-none"
        rows={2}
        placeholder="Or type your meal here…"
        value={transcript}
        onChange={e => setTranscript(e.target.value)}
      />
      <button
        id="voice-parse-btn"
        className="btn-accent w-full py-3 text-sm font-bold"
        disabled={!transcript.trim() || isLoading}
        onClick={handleParse}
      >
        {isLoading ? 'Parsing…' : 'Analyze with AI →'}
      </button>
    </div>
  )
}

// === SEARCH TAB ===
function SearchTab({ onResult }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)

  const search = async () => {
    if (!query.trim()) return
    setSearching(true)
    try {
      const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=10&fields=product_name,nutriments,serving_size`
      const res = await fetch(url)
      const data = await res.json()
      const items = (data.products || []).filter(p => p.product_name && p.nutriments?.['energy-kcal_100g']).map(p => ({
        name: p.product_name,
        calories: Math.round(p.nutriments['energy-kcal_100g'] || 0),
        protein: Math.round(p.nutriments.proteins_100g || 0),
        carbs: Math.round(p.nutriments.carbohydrates_100g || 0),
        fat: Math.round(p.nutriments.fat_100g || 0),
        fiber: Math.round(p.nutriments.fiber_100g || 0),
        serving: p.serving_size || '100g',
      }))
      setResults(items)
    } catch {
      toast.error('Search failed. Check your connection.')
    }
    setSearching(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          id="food-search-input"
          className="input-glass flex-1 px-4 py-3 text-sm"
          placeholder="Search food database…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && search()}
        />
        <button id="food-search-btn" className="btn-accent px-5 py-3 rounded-xl text-sm font-bold" onClick={search}>
          {searching ? '…' : '🔍'}
        </button>
      </div>
      <div className="space-y-2">
        {results.map((r, i) => (
          <button
            key={i}
            className="food-entry-card w-full text-left"
            onClick={() => onResult(r)}
          >
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate">{r.name}</div>
              <div className="text-xs opacity-50">{r.serving} · P:{r.protein}g C:{r.carbs}g F:{r.fat}g</div>
            </div>
            <div className="font-bold text-sm shrink-0" style={{ color: 'var(--theme-accent)' }}>{r.calories} kcal</div>
          </button>
        ))}
        {results.length === 0 && !searching && query && (
          <div className="text-center py-6 opacity-40 text-sm">No results found</div>
        )}
      </div>
    </div>
  )
}

// === QUICK ADD TAB ===
function QuickTab({ onResult }) {
  return (
    <div className="space-y-3">
      <div className="text-xs opacity-50 font-medium">Popular Foods</div>
      <div className="grid grid-cols-1 gap-2">
        {QUICK_ADD_FOODS.map((food, i) => (
          <button
            key={i}
            id={`quick-food-${i}`}
            className="food-entry-card w-full text-left"
            onClick={() => onResult(food)}
          >
            <span className="text-2xl">{food.emoji}</span>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm">{food.name}</div>
              <div className="text-xs opacity-50">P:{food.protein}g C:{food.carbs}g F:{food.fat}g</div>
            </div>
            <div className="font-bold text-sm shrink-0" style={{ color: 'var(--theme-accent)' }}>{food.calories} kcal</div>
          </button>
        ))}
      </div>
      {/* Manual entry */}
      <ManualEntry onResult={onResult} />
    </div>
  )
}

function ManualEntry({ onResult }) {
  const [show, setShow] = useState(false)
  const [form, setForm] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '', fiber: '' })
  if (!show) return (
    <button id="manual-entry-btn" className="btn-ghost w-full py-3 text-sm font-semibold" onClick={() => setShow(true)}>
      + Manual entry
    </button>
  )
  return (
    <div className="glass rounded-2xl p-4 space-y-3 animate-pop-in">
      <div className="text-sm font-semibold">Manual Entry</div>
      <input className="input-glass w-full px-3 py-2 text-sm" placeholder="Food name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
      <div className="grid grid-cols-2 gap-2">
        {['calories', 'protein', 'carbs', 'fat'].map(key => (
          <input key={key} className="input-glass w-full px-3 py-2 text-sm" type="number" placeholder={key.charAt(0).toUpperCase() + key.slice(1)} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
        ))}
      </div>
      <button
        id="manual-add-btn"
        className="btn-accent w-full py-3 text-sm font-bold"
        disabled={!form.name || !form.calories}
        onClick={() => {
          onResult({ name: form.name, calories: +form.calories, protein: +form.protein || 0, carbs: +form.carbs || 0, fat: +form.fat || 0, fiber: +form.fiber || 0, serving: '1 serving' })
          setShow(false)
          setForm({ name: '', calories: '', protein: '', carbs: '', fat: '', fiber: '' })
        }}
      >
        Add
      </button>
    </div>
  )
}

// === RECIPE TAB ===
function RecipeTab({ onResult }) {
  const [ingredients, setIngredients] = useState('')
  const [servings, setServings] = useState('4')
  const { analyzeRecipe, isLoading } = useAIStore()

  const analyze = async () => {
    if (!ingredients.trim()) return
    try {
      const result = await analyzeRecipe(ingredients, parseInt(servings) || 1)
      onResult(result)
    } catch {
      toast.error('Could not analyze recipe')
    }
  }

  return (
    <div className="space-y-4">
      <div className="text-xs opacity-50">List your ingredients and AI will estimate nutrition per serving</div>
      <textarea
        id="recipe-ingredients"
        className="input-glass w-full px-4 py-3 text-sm resize-none"
        rows={5}
        placeholder={'200g chicken breast\n1 cup rice\n2 tbsp olive oil\n1 cup broccoli'}
        value={ingredients}
        onChange={e => setIngredients(e.target.value)}
      />
      <div className="flex gap-3 items-center">
        <label className="text-sm opacity-70 shrink-0">Servings:</label>
        <input
          id="recipe-servings"
          type="number"
          className="input-glass w-20 px-3 py-2 text-sm text-center"
          min="1" max="20"
          value={servings}
          onChange={e => setServings(e.target.value)}
        />
      </div>
      <button
        id="recipe-analyze-btn"
        className="btn-accent w-full py-3 text-sm font-bold"
        disabled={!ingredients.trim() || isLoading}
        onClick={analyze}
      >
        {isLoading ? 'Analyzing…' : '✦ Analyze Recipe'}
      </button>
    </div>
  )
}

// === MAIN LOG PAGE ===
export default function LogPage() {
  const [tab, setTab] = useState('camera')
  const [mealType, setMealType] = useState(MEAL_TYPES.LUNCH)
  const [result, setResult] = useState(null)
  const { addFoodEntry } = useFoodStore()
  const { checkIn } = useStreakStore()

  const handleResult = (data) => {
    setResult(data)
  }

  const handleAdd = (data, meal) => {
    addFoodEntry(meal, data)
    checkIn()
    setResult(null)
    toast.success(`✅ Added to ${MEAL_CONFIG[meal]?.label}!`, { icon: '🥗' })
  }

  return (
    <div className="px-4 pt-4 pb-4 space-y-4 relative z-10">
      <div className="animate-slide-up">
        <h1 className="text-2xl font-bold font-display gradient-text mb-1">Log Food</h1>
        <p className="text-xs opacity-50">Choose a method to log your meal</p>
      </div>

      {/* Meal selector */}
      <div className="glass rounded-2xl p-4 animate-slide-up">
        <div className="text-xs opacity-50 font-medium mb-2">Log to:</div>
        <MealSelector selected={mealType} onChange={setMealType} />
      </div>

      {/* Tab selector */}
      <div className="animate-slide-up">
        <TabBar active={tab} onChange={setTab} />
      </div>

      {/* Content */}
      <div className="animate-slide-up">
        {result ? (
          <FoodResult data={result} mealType={mealType} onAdd={handleAdd} onCancel={() => setResult(null)} />
        ) : (
          <>
            {tab === 'camera' && <CameraTab onResult={handleResult} />}
            {tab === 'voice' && <VoiceTab onResult={handleResult} />}
            {tab === 'search' && <SearchTab onResult={handleResult} />}
            {tab === 'quick' && <QuickTab onResult={handleResult} />}
            {tab === 'recipe' && <RecipeTab onResult={handleResult} />}
          </>
        )}
      </div>
    </div>
  )
}
