import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { Collapse } from 'bootstrap'
import './Navbar.css'
import {
  FiGrid,
  FiCreditCard,
  FiPlusCircle,
  FiBarChart2,
  FiUser,
   FiBell 
} from 'react-icons/fi'

function Navbar() {
  const navigate = useNavigate()
  const navRef = useRef(null)

  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem('user') || '{}')
  )

  useEffect(() => {
    const updateUser = () => {
      setUser(JSON.parse(localStorage.getItem('user') || '{}'))
    }

    window.addEventListener('userUpdated', updateUser)
    return () => window.removeEventListener('userUpdated', updateUser)
  }, [])

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const collapseEl = document.getElementById('expenseNavbar')

      if (
        collapseEl?.classList.contains('show') &&
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        Collapse.getOrCreateInstance(collapseEl).hide()
      }
    }

    document.addEventListener('click', handleOutsideClick)
    return () => document.removeEventListener('click', handleOutsideClick)
  }, [])

  const closeMobileMenu = () => {
    const collapseEl = document.getElementById('expenseNavbar')

    if (collapseEl?.classList.contains('show')) {
      Collapse.getOrCreateInstance(collapseEl).hide()
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/expenses', label: 'Expenses', icon: FiCreditCard },
  { to: '/add-expense', label: 'Add Expense', icon: FiPlusCircle },
  { to: '/bills', label: 'Bills', icon: FiBell },        // ← add this
  { to: '/reports', label: 'Reports', icon: FiBarChart2 },
  { to: '/profile', label: 'Profile', icon: FiUser }
]

  return (
    <nav ref={navRef} className="spend-navbar">
      <div className="container">
        <div className="navbar navbar-expand-lg p-0">
          <Link to="/dashboard" className="navbar-brand spend-brand">
            <div className="nav-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 48 48" className="spend-drive-logo">
                <path d="M8 30.5A16.5 16.5 0 0 1 31.8 15.7" className="logo-ring" />
                <path d="M28.5 10.5h8v8" className="logo-arrow" />
                <path d="M20 28.5 27 21.5l9.5-9.5" className="logo-arrow" />
                <rect x="13" y="28" width="5.5" height="10" rx="1.2" className="logo-bar" />
                <rect x="21.2" y="23" width="5.5" height="15" rx="1.2" className="logo-bar" />
                <rect x="29.4" y="17.5" width="5.5" height="20.5" rx="1.2" className="logo-bar" />
              </svg>
            </div>

            <span>Spend <b>Drive</b></span>
          </Link>

          <button
            className="navbar-toggler spend-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#expenseNavbar"
            aria-controls="expenseNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="expenseNavbar">
           <ul className="navbar-nav nav-links mx-lg-auto">
  {navItems.map(({ to, label, icon: Icon }) => (
    <li className="nav-item" key={to}>
      <NavLink
        to={to}
        onClick={closeMobileMenu}
        className={({ isActive }) =>
          `nav-link spend-nav-link ${isActive ? 'active' : ''}`
        }
      >
        <Icon className="nav-icon" aria-hidden="true" />
        <span>{label}</span>
      </NavLink>
    </li>
  ))}
</ul>

            <div className="nav-user-area">
              <div className="user-avatar">
                {(user.name || 'U').charAt(0).toUpperCase()}
              </div>

              <span className="user-name">{user.name || 'User'}</span>

              <button className="logout-button" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar