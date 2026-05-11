import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

const sidebarItems = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    label: "Tổng quan", path: "/admin"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 6h16M4 10h16M4 14h8M4 18h8" /><circle cx="18" cy="16" r="3" /><path d="m21 19-1.5-1.5" />
      </svg>
    ),
    label: "Danh mục sản phẩm", path: "/admin/categories"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
    label: "Danh sách sản phẩm", path: "/admin/products"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    label: "Nhóm quyền", path: "/admin/roles"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    label: "Phân quyền", path: "/admin/permissions"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
      </svg>
    ),
    label: "Danh sách tài khoản", path: "/admin/accounts"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 12h6M9 16h4" />
      </svg>
    ),
    label: "Quản lý đơn hàng", path: "/admin/orders"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    ),
    label: "Chấm công", path: "/admin/attendance"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <path d="M12 15h.01" strokeLinecap="round" strokeWidth="2.5" />
        <path d="M8 15h.01" strokeLinecap="round" strokeWidth="2.5" />
        <path d="M16 15h.01" strokeLinecap="round" strokeWidth="2.5" />
      </svg>
    ),
    label: "Tiền lương", path: "/admin/salary"
  },
];

const bottomItems = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
    label: "Cài đặt chung", path: "/admin/settings"
  },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/admin") return location.pathname === "/admin";
    return location.pathname.startsWith(path);
  };

  return (
    <aside className={`sd-sidebar ${collapsed ? "sd-collapsed" : ""}`}>
      {/* Logo */}
      <div className="sd-logo" onClick={() => navigate("/admin")}>
        <div className="sd-logo-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L4 6v6c0 5.25 3.4 10.16 8 11.36C16.6 22.16 20 17.25 20 12V6l-8-4z" fill="#F97316" />
            <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {!collapsed && (
          <div className="sd-logo-text">
            <span className="sd-logo-title">ADMIN</span>
            <span className="sd-logo-sub">SAFFRON HARVEST</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="sd-nav">
        {sidebarItems.map((item) => (
          <button
            key={item.path}
            className={`sd-nav-item ${isActive(item.path) ? "active" : ""}`}
            onClick={() => navigate(item.path)}
            title={collapsed ? item.label : ""}
          >
            <span className="sd-nav-icon">{item.icon}</span>
            {!collapsed && <span className="sd-nav-label">{item.label}</span>}
            {isActive(item.path) && <span className="sd-active-bar" />}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="sd-bottom">
        {bottomItems.map((item) => (
          <button
            key={item.path}
            className={`sd-nav-item ${isActive(item.path) ? "active" : ""}`}
            onClick={() => navigate(item.path)}
            title={collapsed ? item.label : ""}
          >
            <span className="sd-nav-icon">{item.icon}</span>
            {!collapsed && <span className="sd-nav-label">{item.label}</span>}
          </button>
        ))}

        <div className="sd-divider" />

        {/* User */}
        <div className="sd-user">
          <div className="sd-user-avatar">QT</div>
          {!collapsed && (
            <div className="sd-user-info">
              <span className="sd-user-name">Quản trị viên</span>
              <span className="sd-user-email">admin@saffron.vn</span>
            </div>
          )}
        </div>

        {/* Collapse btn */}
        <button className="sd-collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          <svg
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            style={{ transform: collapsed ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }}
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      </div>
    </aside>
  );
}