import { useState } from 'react'
import { Link } from 'react-router-dom'
import Scanner from './Scanner'
import './Landing.css'

function Landing() {
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { name: 'Food & Dining', amount: '$420.50', pct: '65%', color: '#10b981' },
    { name: 'Housing & Utilities', amount: '$1,250.00', pct: '88%', color: '#6366f1' },
    { name: 'Subscriptions', amount: '$68.90', pct: '45%', color: '#ec4899' },
    { name: 'Travel & Commute', amount: '$180.20', pct: '30%', color: '#f59e0b' }
  ]

  const features = [
    {
      badge: 'Smart OCR',
      title: 'Snap & Attach Receipts',
      description: 'Drag-and-drop photos or PDFs. Our smart scanner extracts merchant, amount, tax, and date instantly.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      )
    },
    {
      badge: 'Live Analytics',
      title: 'Track Every Transaction',
      description: 'Sort spending across custom wallets, cards, and categories with real-time budget threshold warnings.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      )
    },
    {
      badge: 'Zero Delays',
      title: 'Never Miss a Due Date',
      description: 'Automated email alerts & reminders before subscriptions auto-renew or utility bills accrue late fees.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      )
    },
    {
      badge: 'Visual Trends',
      title: 'Visual Cashflow Insights',
      description: 'Interactive heatmaps, monthly reports, and actionable forecasts showing exactly where every dollar flows.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      )
    }
  ]

  const stats = [
    { label: 'Active Spenders', value: '45,000+' },
    { label: 'Tracked Expenses', value: '$32.4M+' },
    { label: 'Receipts Processed', value: '1.2M+' },
    { label: 'Avg Monthly Savings', value: '23%' }
  ]

  return (
    <div className="landing-page">
      {/* Dynamic Background Glows */}
      <div className="landing-ambient-glow glow-1" />
      <div className="landing-ambient-glow glow-2" />
      <div className="landing-ambient-glow glow-3" />

      {/* Navigation */}
      <header className="landing-nav">
        <Link to="/" className="landing-brand">
          <div className="landing-brand-mark">
            <svg viewBox="0 0 48 48" className="landing-logo">
              <path d="M8 30.5A16.5 16.5 0 0 1 31.8 15.7" className="landing-logo-ring" />
              <path d="M28.5 10.5h8v8" className="landing-logo-arrow" />
              <path d="M20 28.5 27 21.5l9.5-9.5" className="landing-logo-arrow" />
              <rect x="13" y="28" width="5.5" height="10" rx="1.2" className="landing-logo-bar" />
              <rect x="21.2" y="23" width="5.5" height="15" rx="1.2" className="landing-logo-bar" />
              <rect x="29.4" y="17.5" width="5.5" height="20.5" rx="1.2" className="landing-logo-bar" />
            </svg>
          </div>
          <span>Spend<b>Drive</b></span>
        </Link>

        <nav className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#preview">Live Demo</a>
          <a href="#stats">Impact</a>
        </nav>

        <div className="landing-nav-actions">
          <Link to="/login" className="landing-nav-login">Log in</Link>
          <Link to="/register" className="landing-nav-cta">
            <span>Get Started Free</span>
            <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="landing-hero">
        <div className="landing-hero-bg">
          <Scanner
            color1="#0a1912"
            color2="#10b981"
            color3="#38bdf8"
            speed={0.4}
            sweepSpeed={0.2}
            sweepWidth={1.6}
            sweepFalloff={6}
            scale={1.8}
            frequency={2}
            ripple={0.22}
            bandDensity={9}
            lineSharpness={4.5}
            glow={0.25}
            scanDirection="diagonal"
            colorSpread={0.7}
            brightness={1.05}
            contrast={1.2}
            softness={1.4}
            vignette={0.65}
            scanline={true}
            grain={true}
            grainIntensity={0.03}
            opacity={0.6}
            mouseInteraction={true}
            mouseRadius={0.5}
            mouseStrength={0.35}
          />
        </div>

        <div className="landing-hero-content">
          <div className="landing-badge-pulse">
            <span className="pulse-dot" />
            <span>AI-Powered Expense & Receipt Intelligence</span>
          </div>

          <h1 className="landing-title">
            Master every dollar.<br />
            Drive your <span className="gradient-text">financial freedom.</span>
          </h1>

          <p className="landing-subtitle">
            Log expenses in seconds, scan receipts seamlessly, and prevent overdue bills with smart triggers —
            all designed into an exhilarating, intuitive workspace.
          </p>

          <div className="landing-hero-actions">
            <Link to="/register" className="landing-primary-btn">
              <span>Start Tracking Free</span>
              <span className="btn-arrow">→</span>
            </Link>
            <Link to="/login" className="landing-secondary-btn">
              <span>Open Dashboard</span>
            </Link>
          </div>

          {/* Interactive Floating Dashboard Showcase */}
          <div className="landing-dashboard-mockup" id="preview">
            {/* Floating Live Badges */}
            <div className="floating-chip chip-receipt">
              <div className="chip-icon check">✓</div>
              <div className="chip-text">
                <span className="chip-label">Receipt Verified</span>
                <span className="chip-val">Starbucks Coffee • $5.40</span>
              </div>
            </div>

            <div className="floating-chip chip-bill">
              <div className="chip-icon bell">⚡</div>
              <div className="chip-text">
                <span className="chip-label">Upcoming Bill</span>
                <span className="chip-val">Electric Utility • Due in 2 days</span>
              </div>
            </div>

            <div className="floating-chip chip-savings">
              <div className="chip-icon target">🎯</div>
              <div className="chip-text">
                <span className="chip-label">Monthly Target</span>
                <span className="chip-val">84% Budget Retained</span>
              </div>
            </div>

            {/* Main Interactive Glass Card */}
            <div className="mockup-glass-card">
              <div className="mockup-topbar">
                <div className="mockup-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="mockup-balance">
                  <span className="balance-label">Total Monthly Spend</span>
                  <span className="balance-amount">$1,920.60</span>
                </div>
                <div className="mockup-growth-tag">↓ 14% vs last month</div>
              </div>

              <div className="mockup-body">
                {/* Visual Category Distribution */}
                <div className="mockup-section">
                  <div className="mockup-section-header">
                    <h4>Budget Allocation</h4>
                    <span>Active Cycle</span>
                  </div>
                  <div className="category-bars">
                    {categories.map((c) => (
                      <div className="category-row" key={c.name}>
                        <div className="category-row-meta">
                          <span>{c.name}</span>
                          <b>{c.amount}</b>
                        </div>
                        <div className="bar-track">
                          <div
                            className="bar-fill"
                            style={{ width: c.pct, backgroundColor: c.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Animated Scanner Receipt Preview */}
                <div className="mockup-receipt-preview">
                  <div className="receipt-laser-sweep" />
                  <div className="receipt-header">
                    <span className="receipt-tag">OCR LIVE SCAN</span>
                    <span className="receipt-date">Today, 10:42 AM</span>
                  </div>
                  <div className="receipt-merchant">Whole Foods Market</div>
                  <div className="receipt-amount">$64.20</div>
                  <div className="receipt-items">
                    <span>Groceries & Produce</span>
                    <span className="receipt-status-pill">Auto-Categorized</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Social Proof & Metrics Strip */}
      <section className="landing-stats" id="stats">
        <div className="landing-stats-grid">
          {stats.map((s, idx) => (
            <div className="stat-card" key={idx}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Bento-style Interactive Features */}
      <section className="landing-features" id="features">
        <div className="features-header">
          <span className="features-eyebrow">Powerful Capabilities</span>
          <h2 className="landing-features-title">Engineered to keep you ahead of your finances</h2>
          <p className="features-sub">Say goodbye to spreadsheet chaos. SpendDrive handles receipts, bills, and spending habits with effortless elegance.</p>
        </div>

        <div className="landing-features-grid">
          {features.map((feature, i) => (
            <div className="landing-feature-card" key={feature.title}>
              <div className="card-top">
                <div className="landing-feature-icon">{feature.icon}</div>
                <span className="feature-badge">{feature.badge}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="card-shine-effect" />
            </div>
          ))}
        </div>
      </section>

      {/* High-Impact CTA Banner */}
      <section className="landing-cta">
        <div className="cta-content">
          <div className="cta-sparkle">✨ Join thousands mastering their wealth</div>
          <h2>Ready to stop guessing where your money goes?</h2>
          <p>Get instant clarity, automate receipt archiving, and take full control today.</p>
          
          <div className="cta-actions">
            <Link to="/register" className="cta-primary-btn">
              Create Your Free Account →
            </Link>
            <span className="cta-guarantee">No credit card required • Instant setup</span>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="landing-footer">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="landing-brand-mark small">
              <svg viewBox="0 0 48 48" className="landing-logo">
                <path d="M8 30.5A16.5 16.5 0 0 1 31.8 15.7" className="landing-logo-ring" />
                <path d="M28.5 10.5h8v8" className="landing-logo-arrow" />
                <path d="M20 28.5 27 21.5l9.5-9.5" className="landing-logo-arrow" />
              </svg>
            </div>
            <span>Spend<b>Drive</b></span>
          </div>
          <p className="footer-tagline">
            Built to help you track, plan, and grow your money with complete confidence.
          </p>
          <div className="footer-copy">
            © {new Date().getFullYear()} SpendDrive. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing