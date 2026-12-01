function Navbar({ brandName, onlineCount, totalCount, isDark, onToggleDark }) {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <span className="navbar-brand">{brandName}</span>

        <div className="navbar-actions">
          <span className="online-badge">
            {onlineCount} / {totalCount} online
          </span>

          <button type="button" className="btn" onClick={onToggleDark}>
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar