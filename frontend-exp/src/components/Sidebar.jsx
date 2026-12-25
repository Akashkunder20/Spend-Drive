import { Link } from 'react-router-dom'

function Sidebar() {
  const menuItems = (
    <>
      <li className="nav-item">
        <Link to="/dashboard" className="nav-link text-white">
          📊 Dashboard
        </Link>
      </li>

      <li className="nav-item">
        <Link to="/expenses" className="nav-link text-white">
          💳 Expenses
        </Link>
      </li>

      <li className="nav-item">
        <Link to="/add-expense" className="nav-link text-white">
          ➕ Add Expense
        </Link>
      </li>

      <li className="nav-item">
        <Link to="/reports" className="nav-link text-white">
          📈 Reports
        </Link>
      </li>

      <li className="nav-item">
        <Link to="/profile" className="nav-link text-white">
          👤 Profile
        </Link>
      </li>
    </>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div
        className="d-none d-md-block bg-dark text-white p-3"
        style={{ minHeight: 'calc(100vh - 56px)' }}
      >
        <h5 className="mb-4">Menu</h5>

        <ul className="nav nav-pills flex-column gap-2">
          {menuItems}
        </ul>
      </div>

      {/* Mobile Sidebar */}
      <div
        className="offcanvas offcanvas-start bg-dark text-white"
        tabIndex="-1"
        id="mobileSidebar"
        aria-labelledby="mobileSidebarLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="mobileSidebarLabel">
            Menu
          </h5>

          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body">
          <ul className="nav nav-pills flex-column gap-2">
            {menuItems}
          </ul>
        </div>
      </div>
    </>
  )
}

export default Sidebar