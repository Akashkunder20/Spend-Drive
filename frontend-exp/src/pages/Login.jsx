import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'
import './Login.css'

function Login() {

  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    identifier: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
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

      // Store JWT token
      localStorage.setItem(
        'token',
        response.data.token
      )

      // Store user information
      localStorage.setItem(
        'user',
        JSON.stringify(response.data.user)
      )

      // Go to dashboard
      navigate('/dashboard')

    } catch (error) {

      setError(
        error.response?.data?.message ||
        'Login failed'
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page" data-theme={theme}>

      {/* Background coin shapes */}
      <div className="login-coin login-coin--1"></div>
      <div className="login-coin login-coin--2"></div>
      <div className="login-coin login-coin--3"></div>

      {/* Theme toggle */}
      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <span className={`theme-toggle-icon ${theme === 'dark' ? 'is-hidden' : ''}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
          </svg>
        </span>
        <span className={`theme-toggle-icon ${theme === 'light' ? 'is-hidden' : ''}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
          </svg>
        </span>
      </button>

      <div className="login-card">
<div className="login-icon-wrap">
  <svg viewBox="0 0 48 48" className="login-brand-logo">
    <path d="M8 30.5A16.5 16.5 0 0 1 31.8 15.7" className="login-logo-ring" />
    <path d="M28.5 10.5h8v8" className="login-logo-arrow" />
    <path d="M20 28.5 27 21.5l9.5-9.5" className="login-logo-arrow" />
    <rect x="13" y="28" width="5.5" height="10" rx="1.2" className="login-logo-bar" />
    <rect x="21.2" y="23" width="5.5" height="15" rx="1.2" className="login-logo-bar" />
    <rect x="29.4" y="17.5" width="5.5" height="20.5" rx="1.2" className="login-logo-bar" />
  </svg>
</div>

        <h1 className="login-title">Welcome back</h1>
        <p className="login-subtitle">Sign in to manage your expenses</p>

        {/* Error */}
        {error && (
          <div className="login-alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Name / Email */}
          <div className="login-field">
            <label>Name or email</label>
            <div className="login-input-wrap">
              <svg className="login-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
              <input
                type="text"
                name="identifier"
                placeholder="Enter your name or email"
                value={formData.identifier}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="login-field">
            <label>Password</label>
            <div className="login-input-wrap">
              <svg className="login-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="10" width="16" height="10" rx="2" />
                <path d="M7 10V7a5 5 0 0 1 10 0v3" />
              </svg>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="login-toggle-eye"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a20.3 20.3 0 0 1 5.06-5.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a20.3 20.3 0 0 1-3.22 4.32M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Remember / Forgot */}
          <div className="login-row">
            <label className="login-remember">
              <input type="checkbox" id="rememberMe" />
              Remember me
            </label>
            <a
              href="#"
              className="login-forgot"
              onClick={(e) => e.preventDefault()}
            >
              Forgot password?
            </a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>

        </form>

        {/* Register */}
        <p className="login-footer">
          Don't have an account?{' '}
          <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  )
}

export default Login