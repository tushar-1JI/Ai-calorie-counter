import { useState, useEffect, Component } from 'react'
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import useThemeStore from './hooks/useTheme'
import useGoalsStore from './hooks/useGoals'
import HomePage from './pages/HomePage'
import LogPage from './pages/LogPage'
import DiaryPage from './pages/DiaryPage'
import HistoryPage from './pages/HistoryPage'
import ProfilePage from './pages/ProfilePage'
import OnboardingPage from './pages/OnboardingPage'
import NavBar from './components/NavBar'
import ParticleCanvas from './components/ParticleCanvas'

// ─── Error Boundary ───────────────────────────────────────────
class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error, info) { console.error('Cal AI Error:', error, info) }
  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 32, color: '#f87171', fontFamily: 'monospace', background: '#0f172a', minHeight: '100dvh' }}>
          <h2 style={{ color: '#fb923c', marginBottom: 12 }}>⚠️ Something went wrong</h2>
          <pre style={{ fontSize: 12, whiteSpace: 'pre-wrap', opacity: 0.8 }}>
            {this.state.error?.message}
            {this.state.error?.stack}
          </pre>
          <button
            onClick={() => { localStorage.clear(); window.location.reload() }}
            style={{ marginTop: 24, padding: '10px 20px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' }}
          >
            Reset App & Reload
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

function AppInner() {
  const location = useLocation()
  const navigate = useNavigate()
  const { activeTheme, applyTheme } = useThemeStore()
  const { isOnboarded } = useGoalsStore()
  const [onboarded, setOnboarded] = useState(() => isOnboarded())

  useEffect(() => {
    applyTheme(activeTheme)
  }, [activeTheme, applyTheme])

  const noNav = location.pathname === '/onboard'

  const handleOnboardComplete = () => {
    setOnboarded(true)
    navigate('/')
  }

  if (!onboarded) {
    return (
      <div className="app-container">
        <div className="app-bg" />
        <ParticleCanvas theme={activeTheme} />
        <div className="page-content" style={{ position: 'relative', zIndex: 1 }}>
          <OnboardingPage onComplete={handleOnboardComplete} />
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <div className="app-bg" />
      <ParticleCanvas theme={activeTheme} />
      <div className="page-content" style={{ position: 'relative', zIndex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/log" element={<LogPage />} />
          <Route path="/diary" element={<DiaryPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
      {!noNav && <NavBar />}
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ErrorBoundary>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: 'rgba(15,23,42,0.95)',
              color: '#f0f9ff',
              border: '1px solid rgba(34,211,238,0.3)',
              borderRadius: '14px',
              backdropFilter: 'blur(12px)',
              fontSize: '14px',
            }
          }}
        />
        <AppInner />
      </ErrorBoundary>
    </HashRouter>
  )
}
