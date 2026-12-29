import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SwarmCursor from "../components/SwarmCursor";
import dashboardShot from "../assets/dashboard.png";
import expensesShot from "../assets/expenses.png";
import reportsShot from "../assets/reports.png";
import "./Landing.css";

// Sample data for the preview panel only
const expenses = [
  { name: "House rent", category: "Home", date: "1 Dec", amount: 12000 },
  { name: "Groceries", category: "Food", date: "6 Dec", amount: 2140 },
  { name: "Electricity bill", category: "Home", date: "9 Dec", amount: 1380 },
  { name: "Bus pass", category: "Travel", date: "11 Dec", amount: 900 },
  { name: "Dinner out", category: "Food", date: "14 Dec", amount: 760 },
  { name: "Train tickets", category: "Travel", date: "19 Dec", amount: 640 },
];
const filters = ["All", "Home", "Food", "Travel"];

// Remove any feature your app does not have yet
const features = [
  {
    title: "Log an expense in seconds",
    text: "Enter the amount, pick a category and save. Your totals update straight away.",
  },
  {
    title: "Keep receipts with the entry",
    text: "Attach a photo or PDF so the proof is there when you need it.",
  },
  {
    title: "See where the money goes",
    text: "Category totals and monthly reports show what is taking the biggest share.",
  },
  {
    title: "Get reminded before bills are due",
    text: "Reminders for subscriptions and utility bills help you avoid late fees.",
  },
];

const steps = [
  { title: "Create your account", text: "Sign up with your email." },
  {
    title: "Add your expenses",
    text: "Record them as you spend, or catch up at the end of the day.",
  },
  {
    title: "Check your month",
    text: "Review totals by category and adjust your plan.",
  },
];

const legal = {
  terms: {
    title: "Terms of Service",
    sections: [
      [
        "Use of SpendDrive",
        "SpendDrive is an expense-tracking platform designed to help users record, categorize, and understand their finances.",
      ],
      [
        "Account responsibility",
        "You are responsible for maintaining the confidentiality of your account credentials.",
      ],
      [
        "Financial disclaimer",
        "SpendDrive is a personal record-keeping utility and does not provide legal, tax, or investment advice.",
      ],
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      [
        "Information we collect",
        "We only retain information needed to authenticate your account and persist your expenses.",
      ],
      [
        "Password security",
        "Passwords are cryptographically hashed and never stored in plain text.",
      ],
      [
        "No data selling",
        "We respect your privacy and never sell personal information to third-party brokers.",
      ],
    ],
  },
};

const shots = [
  { name: "Dashboard", image: dashboardShot },
  { name: "Expenses", image: expensesShot },
  { name: "Reports", image: reportsShot },
];

const rupees = (n) => "₹" + n.toLocaleString("en-IN");

function Logo() {
  return (
    <span className="lp-brand">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#0f6b4c" />
        <path
          d="M9 22v-5M16 22v-9M23 22V9"
          stroke="#fff"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
      SpendDrive
    </span>
  );
}

function Landing() {
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const [shot, setShot] = useState(shots[0]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setModal(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const shown = expenses.filter(
    (e) => filter === "All" || e.category === filter,
  );
  const total = shown.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="lp">
      <header className="lp-nav">
        <div className="lp-wrap lp-nav-row">
          <Link to="/" className="lp-home">
            <Logo />
          </Link>
          <nav className="lp-links">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
          </nav>
          <div className="lp-nav-actions">
            <Link to="/login" className="lp-login">
              Log in
            </Link>
            <Link to="/register" className="lp-btn lp-btn-small">
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <SwarmCursor
        className="lp-swarm"
        style={{ height: "auto" }}
        color="#0f6b4c"
        accentColor="#e0a100"
        lightMode
        count={500}
        size={2.4}
        spread={80}
        idle="hide"
      >
        <main className="lp-wrap lp-hero">
          <div>
            <h1>Know where your money went.</h1>
            <p className="lp-lead">
              SpendDrive keeps your daily expenses, receipts and bills in one
              place, so month end holds no surprises.
            </p>
            <div className="lp-actions">
              <Link to="/register" className="lp-btn">
                Create free account
              </Link>
              <Link to="/login" className="lp-btn lp-btn-outline">
                Log in
              </Link>
            </div>
            <p className="lp-note">We never sell your personal information.</p>
          </div>

          <section className="lp-panel" aria-label="Sample expense summary">
            <div className="lp-panel-head">
              <div>
                <p>
                  {filter === "All"
                    ? "Spent in December"
                    : `${filter} in December`}
                </p>
                <strong aria-live="polite">{rupees(total)}</strong>
              </div>
              <span>Sample data</span>
            </div>
            <div
              className="lp-tabs"
              role="group"
              aria-label="Filter by category"
            >
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <ul className="lp-list">
              {shown.map((e) => (
                <li key={e.name}>
                  <div>
                    <b>{e.name}</b>
                    <small>
                      {e.category}, {e.date}
                    </small>
                  </div>
                  <span>{rupees(e.amount)}</span>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </SwarmCursor>

      <section className="lp-wrap lp-shots">
        <h2>A look inside SpendDrive</h2>
        <div className="lp-tabs" role="group" aria-label="Choose a screen">
          {shots.map((s) => (
            <button
              key={s.name}
              type="button"
              aria-pressed={shot.name === s.name}
              onClick={() => setShot(s)}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="lp-shot">
          <img
            src={shot.image}
            alt={`SpendDrive ${shot.name} screen with sample data`}
          />
        </div>
      </section>

      <section className="lp-band" id="features">
        <div className="lp-wrap lp-split">
          <h2>Everything you need to stay on top of spending</h2>
          <dl className="lp-features">
            {features.map((f) => (
              <div key={f.title}>
                <dt>{f.title}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="lp-wrap lp-how" id="how">
        <h2>How it works</h2>
        <ol>
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="lp-wrap">
        <div className="lp-cta">
          <h2>Start with today's expenses.</h2>
          <Link to="/register" className="lp-btn lp-btn-light">
            Create free account
          </Link>
        </div>
      </section>

      <footer className="lp-wrap lp-footer">
        <Logo />
        <div className="lp-legal">
          <button type="button" onClick={() => setModal("privacy")}>
            Privacy Policy
          </button>
          <button type="button" onClick={() => setModal("terms")}>
            Terms of Service
          </button>
        </div>
        <p>© {new Date().getFullYear()} SpendDrive</p>
      </footer>

      {modal && (
        <div className="lp-backdrop" onClick={() => setModal(null)}>
          <div
            className="lp-modal"
            role="dialog"
            aria-modal="true"
            aria-label={legal[modal].title}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{legal[modal].title}</h2>
            {legal[modal].sections.map(([heading, text]) => (
              <div key={heading}>
                <h3>{heading}</h3>
                <p>{text}</p>
              </div>
            ))}
            <button
              type="button"
              className="lp-btn lp-btn-small"
              onClick={() => setModal(null)}
              autoFocus
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Landing;
