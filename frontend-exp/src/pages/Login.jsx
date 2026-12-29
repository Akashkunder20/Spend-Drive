import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'
import './Login.css'

const TOTAL = 24850.9
const BARS = [40, 65, 50, 80, 60, 100]

const TIPS = [
  'Attach receipts to any expense.',
  'Get bill due-date reminders.',
  'See spending by category and month.'
]

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Counts up quickly, then eases to a stop
function useCountUp(target, duration = 1600) {
  const [value, setValue] = useState(() => (reducedMotion() ? target : 0))

  useEffect(() => {
    if (reducedMotion()) return
    let frame
    let start
    const tick = (now) => {
      start ??= now
      const t = Math.min((now - start) / duration, 1)
      setValue(target * (1 - Math.pow(1 - t, 4)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return value
}

function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ identifier: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const total = useCountUp(TOTAL)
  const [capsOn, setCapsOn] = useState(false)
  const [success, setSuccess] = useState(false)
  const [tip, setTip] = useState(0)

  useEffect(() => {
    if (reducedMotion()) return
    const timer = setInterval(() => setTip((i) => (i + 1) % TIPS.length), 4000)
    return () => clearInterval(timer)
  }, [])

  const checkCaps = (e) => setCapsOn(e.getModifierState?.('CapsLock') ?? false)

  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // Tiles tilt toward the pointer
  const handleTilt = (e) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    e.currentTarget.style.setProperty('--rx', `${-y * 7}deg`)
    e.currentTarget.style.setProperty('--ry', `${x * 9}deg`)
  }

  const resetTilt = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await api.post('/auth/login', {
        identifier: formData.identifier,
        password: formData.password
      })
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
      // Short pause so the success animation can play
      setSuccess(true)
      await new Promise((done) => setTimeout(done, reducedMotion() ? 0 : 800))
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="sl-page" data-theme={theme}>
      <section className="sl-panel" onPointerMove={handleTilt} onPointerLeave={resetTilt}>
        <div className="sl-brand">Spend<b>Drive</b></div>
        <h2 className="sl-headline">Your money,<br />at a glance.</h2>
        <p className="sl-tip" key={tip}>{TIPS[tip]}</p>

        <div className="sl-tiles" aria-hidden="true">
          <div className="sl-tile sl-tile--total">
            <div className="sl-coins">
              <span className="sl-coin">₹</span>
              <span className="sl-coin">₹</span>
              <span className="sl-coin">₹</span>
            </div>
            <small>Total expenses</small>
            <strong>
              ₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </strong>
            <div className="sl-bars">
              {BARS.map((h, i) => (
                <span key={i} style={{ height: `${h}%`, animationDelay: `${0.4 + i * 0.09}s` }} />
              ))}
            </div>
          </div>
          <div className="sl-tile sl-tile--month"><small>This month</small><strong>₹8,420</strong></div>
          <div className="sl-tile sl-tile--category"><small>Top category</small><strong>Food</strong></div>
        </div>
      </section>

      <section className="sl-form-side">
        <button
          type="button"
          className="sl-theme"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span key={theme}>{theme === 'dark' ? '☀' : '☾'}</span>
        </button>

        <header className="sl-mobile-head">
          <div className="sl-brand">Spend<b>Drive</b></div>
          <span className="sl-mobile-coin" aria-hidden="true">₹</span>
        </header>

        <div className="sl-form-box">
          <h1>Welcome back</h1>
          <p className="sl-sub">Sign in to continue tracking.</p>

          {error && <div className="sl-alert" role="alert">{error}</div>}

          <form onSubmit={handleSubmit}>
            <label htmlFor="sl-identifier">Name or email</label>
            <input
              id="sl-identifier"
              className="sl-input"
              name="identifier"
              placeholder="Enter your name or email"
              value={formData.identifier}
              onChange={handleChange}
              required
            />

            <label htmlFor="sl-password">Password</label>
            <div className="sl-password">
              <input
                id="sl-password"
                className="sl-input"
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                onKeyDown={checkCaps}
                onKeyUp={checkCaps}
                onBlur={() => setCapsOn(false)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <svg key={String(showPassword)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                  <circle cx="12" cy="12" r="3" />
                  {showPassword && <path d="M3 3l18 18" />}
                </svg>
              </button>
            </div>
            {capsOn && <p className="sl-caps" role="status">Caps Lock is on</p>}

            <div className="sl-row">
              <label className="sl-remember"><input type="checkbox" /> Remember me</label>
              <a href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
            </div>

            <button type="submit" className={`sl-submit ${success ? 'is-success' : ''}`} disabled={loading}>
              {success ? <><span className="sl-flip">₹</span> ✓ Signed in</> : loading ? <><span className="sl-spinner" /> Signing in...</> : 'Sign in'}
            </button>
          </form>

          <p className="sl-footer">New here? <Link to="/register">Create account</Link></p>
        </div>
      </section>
    </main>
  )
}

export default Login