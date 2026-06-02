import { create } from 'zustand'
import { STORAGE_KEYS, OPENAI_API_URL } from '../constants'

const loadLogs = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.AI_LOGS)
    return stored ? JSON.parse(stored) : []
  } catch { return [] }
}

const saveLogs = (logs) => {
  try {
    // Keep last 200 logs max
    const trimmed = logs.slice(-200)
    localStorage.setItem(STORAGE_KEYS.AI_LOGS, JSON.stringify(trimmed))
  } catch {}
}

const useAIStore = create((set, get) => ({
  logs: loadLogs(),
  isLoading: false,
  error: null,

  addLog(log) {
    const updated = [...get().logs, {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...log,
    }]
    saveLogs(updated)
    set({ logs: updated })
  },

  clearLogs() {
    localStorage.removeItem(STORAGE_KEYS.AI_LOGS)
    set({ logs: [] })
  },

  // Analyze food image with GPT-4o vision
  async analyzeFood(imageBase64) {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY
    set({ isLoading: true, error: null })

    const prompt = `Analyze this food image and return a JSON object with exactly this structure:
{
  "name": "Food name",
  "calories": number,
  "protein": number (grams),
  "carbs": number (grams),
  "fat": number (grams),
  "fiber": number (grams),
  "serving": "serving size description",
  "confidence": number (0-100),
  "items": ["list", "of", "detected", "food", "items"]
}
Be accurate. Estimate portion sizes from visual cues. Return ONLY the JSON, no explanation.`

    if (!apiKey || apiKey === 'your_openai_api_key_here') {
      // Mock mode
      const mockData = {
        name: 'Mixed Meal (Demo Mode)',
        calories: Math.round(300 + Math.random() * 400),
        protein: Math.round(15 + Math.random() * 30),
        carbs: Math.round(30 + Math.random() * 50),
        fat: Math.round(8 + Math.random() * 20),
        fiber: Math.round(3 + Math.random() * 8),
        serving: '1 plate (~350g)',
        confidence: 75,
        items: ['Main dish', 'Side item', 'Sauce'],
      }
      get().addLog({ type: 'vision', prompt: 'Food image analysis', response: mockData, tokens: 0, mode: 'mock' })
      set({ isLoading: false })
      return mockData
    }

    try {
      const response = await fetch(`${OPENAI_API_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          max_tokens: 500,
          messages: [{
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${imageBase64}`, detail: 'low' } }
            ]
          }]
        })
      })

      if (!response.ok) throw new Error(`API error: ${response.status}`)
      const data = await response.json()
      const text = data.choices[0].message.content
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      const result = JSON.parse(jsonMatch[0])

      get().addLog({
        type: 'vision',
        prompt: 'Food image analysis',
        response: result,
        tokens: data.usage?.total_tokens || 0,
        mode: 'live'
      })
      set({ isLoading: false })
      return result
    } catch (err) {
      set({ isLoading: false, error: err.message })
      throw err
    }
  },

  // Chat with AI about nutrition
  async chat(messages, todayData) {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY
    set({ isLoading: true, error: null })

    const systemPrompt = `You are Cal AI, a friendly and knowledgeable nutrition assistant. 
Today's food log: ${JSON.stringify(todayData)}.
Be concise, helpful, and motivating. Use emojis. 
Give specific meal suggestions based on remaining macros.`

    if (!apiKey || apiKey === 'your_openai_api_key_here') {
      const mockResponses = [
        "Great job tracking today! 💪 You're doing amazing with your nutrition goals.",
        "Based on your remaining macros, I'd suggest a chicken and veggie stir-fry for dinner! 🥗",
        "You're close to your protein goal! Try adding some Greek yogurt or a protein shake. 🥛",
        "Your calorie intake looks balanced today! Keep up the great work! ⭐",
      ]
      const mock = mockResponses[Math.floor(Math.random() * mockResponses.length)]
      await new Promise(r => setTimeout(r, 1000))
      get().addLog({ type: 'chat', prompt: messages.at(-1)?.content, response: mock, tokens: 0, mode: 'mock' })
      set({ isLoading: false })
      return mock
    }

    try {
      const response = await fetch(`${OPENAI_API_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          max_tokens: 300,
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages
          ]
        })
      })

      if (!response.ok) throw new Error(`API error: ${response.status}`)
      const data = await response.json()
      const text = data.choices[0].message.content

      get().addLog({
        type: 'chat',
        prompt: messages.at(-1)?.content,
        response: text,
        tokens: data.usage?.total_tokens || 0,
        mode: 'live'
      })
      set({ isLoading: false })
      return text
    } catch (err) {
      set({ isLoading: false, error: err.message })
      throw err
    }
  },

  // Parse voice text into food data
  async parseVoice(transcript, todayData) {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY
    set({ isLoading: true, error: null })

    if (!apiKey || apiKey === 'your_openai_api_key_here') {
      const mock = {
        name: transcript.split(' ').slice(0, 3).join(' '),
        calories: 250, protein: 12, carbs: 30, fat: 8, fiber: 3,
        serving: '1 serving',
      }
      await new Promise(r => setTimeout(r, 800))
      get().addLog({ type: 'voice', prompt: transcript, response: mock, tokens: 0, mode: 'mock' })
      set({ isLoading: false })
      return mock
    }

    try {
      const response = await fetch(`${OPENAI_API_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          max_tokens: 300,
          messages: [{
            role: 'user',
            content: `Parse this food entry and return JSON: "${transcript}". 
Return: { "name": string, "calories": number, "protein": number, "carbs": number, "fat": number, "fiber": number, "serving": string }
Return ONLY the JSON.`
          }]
        })
      })
      const data = await response.json()
      const text = data.choices[0].message.content
      const result = JSON.parse(text.match(/\{[\s\S]*\}/)[0])
      get().addLog({ type: 'voice', prompt: transcript, response: result, tokens: data.usage?.total_tokens || 0, mode: 'live' })
      set({ isLoading: false })
      return result
    } catch (err) {
      set({ isLoading: false, error: err.message })
      throw err
    }
  },

  // Analyze recipe ingredients
  async analyzeRecipe(ingredients, servings = 1) {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY
    set({ isLoading: true, error: null })

    if (!apiKey || apiKey === 'your_openai_api_key_here') {
      const mock = {
        name: 'Custom Recipe',
        calories: 450, protein: 25, carbs: 55, fat: 15, fiber: 8,
        serving: `1 of ${servings} servings`,
        totalCalories: 450 * servings,
      }
      await new Promise(r => setTimeout(r, 1000))
      set({ isLoading: false })
      return mock
    }

    try {
      const response = await fetch(`${OPENAI_API_URL}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: 'gpt-4o',
          max_tokens: 400,
          messages: [{
            role: 'user',
            content: `Calculate nutrition for this recipe (${servings} servings total):
${ingredients}
Return JSON per serving: { "name": string, "calories": number, "protein": number, "carbs": number, "fat": number, "fiber": number, "serving": string, "totalCalories": number }
Return ONLY the JSON.`
          }]
        })
      })
      const data = await response.json()
      const result = JSON.parse(data.choices[0].message.content.match(/\{[\s\S]*\}/)[0])
      set({ isLoading: false })
      return result
    } catch (err) {
      set({ isLoading: false, error: err.message })
      throw err
    }
  }
}))

export default useAIStore
