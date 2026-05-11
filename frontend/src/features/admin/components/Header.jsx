export default function Header() {
  return (
    <header className="sd-header">

      {/* Search */}
      <div className="sd-search-wrapper">
        <span className="sd-search-icon">🔍</span>
        <input
          className="sd-search-input"
          placeholder="Tìm kiếm..."
        />
      </div>

      {/* Right */}
      <div className="sd-header-right">

        {/* Notification */}
        <button className="sd-icon-btn">
          🔔
          <span className="sd-badge">3</span>
        </button>

        {/* Mail */}
        <button className="sd-icon-btn">
          📩
          <span className="sd-badge">5</span>
        </button>

        {/* User */}
        <div className="sd-user-profile">
          <div className="sd-avatar">AD</div>
          <div>
            <div className="sd-user-name">Admin</div>
            <div className="sd-user-role">Quản trị viên</div>
          </div>
          <span className="sd-chevron">▾</span>
        </div>

      </div>
    </header>
  );
}