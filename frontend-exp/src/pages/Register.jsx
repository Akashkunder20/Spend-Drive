import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'
import './Register.css'

function Register() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [activeModal, setActiveModal] = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const response = await api.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password
      })

      setSuccess(response.data.message || 'Account created successfully!')
      setTimeout(() => navigate('/'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="spend-auth-wrapper">
      {/* Soft Ambient Background Auras */}
      <div className="ambient-glow glow-top" />
      <div className="ambient-glow glow-bottom" />

      {/* LEFT SHOWCASE: Animated Circulating Currency Orbit & Hero */}
      <section className="showcase-side">
        <header className="showcase-brand">
          <div className="brand-badge-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" className="brand-svg">
              <path d="M8 30.5A16.5 16.5 0 0 1 31.8 15.7" className="svg-ring" />
              <path d="M28.5 10.5h8v8" className="svg-arrow" />
              <path d="M20 28.5 27 21.5l9.5-9.5" className="svg-arrow" />
              <rect x="13" y="28" width="5.5" height="10" rx="1.2" className="svg-bar" />
              <rect x="21.2" y="23" width="5.5" height="15" rx="1.2" className="svg-bar" />
              <rect x="29.4" y="17.5" width="5.5" height="20.5" rx="1.2" className="svg-bar" />
            </svg>
          </div>
          <span className="brand-title">Spend<b>Drive</b></span>
        </header>

        {/* HERO STAGE: Dynamic Circular Animation Stage */}
        <div className="hero-money-stage">
          {/* Radial Aura Behind Card */}
          <div className="radial-core-glow" />

          {/* Secondary Subtle Orbit Ring */}
          <div className="orbital-ring ring-inner" />

          {/* ACTIVE CIRCULATING TRACK: Dollars, Rupees, Euros, Pounds, etc. */}
          <div className="orbit-track">
            {/* Dollar ($) */}
            <div className="coin-slot slot-1">
              <div className="orbiting-coin coin-dollar" title="US Dollar">
                <span className="coin-face">$</span>
              </div>
            </div>

            {/* Indian Rupee (₹) */}
            <div className="coin-slot slot-2">
              <div className="orbiting-coin coin-rupee" title="Indian Rupee">
                <span className="coin-face">₹</span>
              </div>
            </div>

            {/* Euro (€) */}
            <div className="coin-slot slot-3">
              <div className="orbiting-coin coin-euro" title="Euro">
                <span className="coin-face">€</span>
              </div>
            </div>

            {/* British Pound (£) */}
            <div className="coin-slot slot-4">
              <div className="orbiting-coin coin-pound" title="British Pound">
                <span className="coin-face">£</span>
              </div>
            </div>

            {/* Japanese Yen (¥) */}
            <div className="coin-slot slot-5">
              <div className="orbiting-coin coin-yen" title="Japanese Yen">
                <span className="coin-face">¥</span>
              </div>
            </div>

            {/* Bitcoin (₿) */}
            <div className="coin-slot slot-6">
              <div className="orbiting-coin coin-bitcoin" title="Bitcoin">
                <span className="coin-face">₿</span>
              </div>
            </div>
          </div>

          {/* Central Elevated Spend Card */}
          <div className="central-virtual-card">
            <div className="card-top-row">
              <span className="chip-symbol">✦ SpendDrive Elite</span>
              <span className="card-live-pulse">
                <span className="pulse-dot" /> LIVE
              </span>
            </div>
            <div className="card-middle-balance">
              <small>Total Balance Tracked</small>
              <h3>$24,850<span className="decimal">.90</span></h3>
            </div>
            <div className="card-bottom-row">
              <span>•••• 8492</span>
              <span className="card-growth-tag">▲ +18.4% this month</span>
            </div>
          </div>

          {/* Floating Live Transaction Badges */}
          <div className="floating-chip chip-salary float-slow">
            <div className="chip-icon bg-green">💵</div>
            <div className="chip-text">
              <span className="chip-label">Income Added</span>
              <strong className="chip-value text-green">+$4,250.00</strong>
            </div>
          </div>

          <div className="floating-chip chip-coin float-reverse">
            <div className="chip-icon bg-gold">🪙</div>
            <div className="chip-text">
              <span className="chip-label">Auto-Saved</span>
              <strong className="chip-value">+$340.00</strong>
            </div>
          </div>

          <div className="floating-chip chip-coffee float-fast">
            <div className="chip-icon bg-blue">☕</div>
            <div className="chip-text">
              <span className="chip-label">Daily Dining</span>
              <strong className="chip-value text-muted">-$14.50</strong>
            </div>
          </div>

          <div className="floating-chip chip-target float-medium">
            <div className="chip-icon bg-purple">🎯</div>
            <div className="chip-text">
              <span className="chip-label">Monthly Target</span>
              <strong className="chip-value">92% Reached</strong>
            </div>
          </div>
        </div>

        {/* Hero Narrative Info */}
        <div className="showcase-footer-info">
          <div className="status-pill">
            <span className="status-indicator" />
            Spend Drive 2.0 • Real-Time Financial Telemetry
          </div>
          <h1>Track your cashflow.<br />Command your future.</h1>
          <p>
            Autonomous spending analytics, multi-currency clarity, and predictive budget
            intelligence designed for everyday life.
          </p>
        </div>
      </section>

      {/* RIGHT CONTAINER: Elevated Floating Register Form */}
      <section className="form-side">
        <div className="registration-card">
          {/* Mobile Header */}
          <div className="mobile-brand-row">
            <div className="brand-badge-icon">
              <svg viewBox="0 0 48 48" className="brand-svg">
                <path d="M8 30.5A16.5 16.5 0 0 1 31.8 15.7" className="svg-ring" />
                <path d="M28.5 10.5h8v8" className="svg-arrow" />
                <path d="M20 28.5 27 21.5l9.5-9.5" className="svg-arrow" />
                <rect x="13" y="28" width="5.5" height="10" rx="1.2" className="svg-bar" />
                <rect x="21.2" y="23" width="5.5" height="15" rx="1.2" className="svg-bar" />
                <rect x="29.4" y="17.5" width="5.5" height="20.5" rx="1.2" className="svg-bar" />
              </svg>
            </div>
            <span>Spend<b>Drive</b></span>
          </div>

          <div className="card-header">
            <div className="card-pretitle">JOIN IN SECONDS</div>
            <h2>Create account</h2>
            <p>Start making smarter financial decisions today.</p>
          </div>

          {error && <div className="feedback-banner banner-error">{error}</div>}
          {success && <div className="feedback-banner banner-success">{success}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-field">
              <label htmlFor="name">Full name</label>
              <div className="input-wrap">
                <span className="field-icon">👤</span>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="e.g. Alex Morgan"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <div className="input-wrap">
                <span className="field-icon">✉️</span>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="alex@domain.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="password">Password</label>
              <div className="input-wrap">
                <span className="field-icon">🔒</span>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="At least 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  minLength="6"
                  required
                />
                <button
                  type="button"
                  className="visibility-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="confirmPassword">Confirm password</label>
              <div className="input-wrap">
                <span className="field-icon">🛡️</span>
                <input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Repeat your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label className="terms-checkbox-wrap">
              <input type="checkbox" required />
              <span>
                I agree to the{' '}
                <button
                  type="button"
                  className="legal-trigger"
                  onClick={() => setActiveModal('terms')}
                >
                  Terms of Service
                </button>{' '}
                and acknowledge the{' '}
                <button
                  type="button"
                  className="legal-trigger"
                  onClick={() => setActiveModal('privacy')}
                >
                  Privacy Policy
                </button>
                .
              </span>
            </label>

            <button type="submit" className="submit-action-btn" disabled={loading}>
              {loading ? (
                <span className="btn-loader">
                  <span className="spinner" /> Creating account...
                </span>
              ) : (
                <>
                  <span>Create Account</span>
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </form>

          <footer className="card-footer">
            Already have an account?{' '}
            <Link to="/" className="signin-link">
              Sign in
            </Link>
          </footer>
        </div>

        {/* Interactive Legal Modals */}
        {activeModal && (
          <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
            <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveModal(null)}
                aria-label="Close"
              >
                ✕
              </button>

              <div className="modal-header">
                <span className="modal-kicker">SPEND DRIVE</span>
                <h2>{activeModal === 'terms' ? 'Terms of Service' : 'Privacy Policy'}</h2>
                <p>Last updated: August 2026</p>
              </div>

              <div className="modal-body">
                {activeModal === 'terms' ? (
                  <>
                    <h3>1. Use of Spend Drive</h3>
                    <p>
                      Spend Drive is an expense-tracking platform designed to help users record,
                      categorize, and understand their finances.
                    </p>
                    <h3>2. Account Responsibility</h3>
                    <p>
                      You are responsible for maintaining the confidentiality of your account credentials.
                    </p>
                    <h3>3. Financial Disclaimer</h3>
                    <p>
                      Spend Drive is a personal record-keeping utility and does not provide legal, tax, or investment advice.
                    </p>
                  </>
                ) : (
                  <>
                    <h3>1. Information We Collect</h3>
                    <p>
                      We only retain information needed to authenticate your account and persist your expenses.
                    </p>
                    <h3>2. Password Security</h3>
                    <p>
                      Passwords are cryptographically hashed and never stored or transmitted in plain text.
                    </p>
                    <h3>3. No Data Selling</h3>
                    <p>
                      We respect your privacy and never sell personal information to third-party brokers.
                    </p>
                  </>
                )}
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setActiveModal(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export default Register